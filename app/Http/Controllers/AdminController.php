<?php

namespace App\Http\Controllers;

use App\Models\Membership;
use App\Models\Payment;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class AdminController extends Controller
{
    /**
     * Present the staff console over the whole club roster.
     */
    public function __invoke(): Response
    {
        abort_unless(request()->user()->isStaff(), 403);

        return Inertia::render('admin', [
            'kpis' => $this->kpis(),
            'members' => $this->members(),
            'revenue' => $this->revenue(),
            'attentionItems' => $this->attentionItems(),
            'plans' => Plan::query()->where('is_active', true)->orderBy('sort_order')->get(['id', 'name', 'slug', 'price', 'currency']),
        ]);
    }

    /**
     * Enrol a new member and create their subscription.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'plan' => ['required', 'string', 'exists:plans,slug'],
            'status' => ['required', 'string', 'in:active,trial,expired'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => bcrypt('password'),
            'role' => 'member',
            'email_verified_at' => now(),
        ]);

        $plan = Plan::query()->where('slug', $validated['plan'])->first();

        $startsOn = Carbon::now();
        $isExpired = $validated['status'] === 'expired';

        Membership::create([
            'user_id' => $user->id,
            'plan_id' => $plan->id,
            'status' => $validated['status'],
            'price' => $plan->price,
            'currency' => $plan->currency,
            'starts_on' => $startsOn,
            'renews_on' => $isExpired ? null : $startsOn->copy()->addDays(7),
            'ends_on' => $isExpired ? $startsOn->copy()->subDays(34) : null,
            'auto_renew' => ! $isExpired,
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Member added successfully.',
        ]);

        return to_route('admin');
    }

    /**
     * @return array<int, array{id: string, label: string, value: string, delta: string, icon: string}>
     */
    private function kpis(): array
    {
        $total = User::query()->where('role', 'member')->count();
        $active = Membership::query()->where('status', 'active')->count();
        $new = Membership::query()
            ->whereBetween('created_at', [Carbon::now()->startOfMonth(), Carbon::now()])
            ->count();
        $expired = Membership::query()->where('status', 'expired')->count();
        $churn = $total > 0 ? round(($expired / $total) * 100, 1) : 0.0;

        return [
            [
                'id' => 'total-members',
                'label' => 'Total members',
                'value' => number_format($total),
                'delta' => '+'.$new.' new',
                'icon' => 'members',
            ],
            [
                'id' => 'active-now',
                'label' => 'Active now',
                'value' => number_format($active),
                'delta' => ($total > 0 ? round(($active / $total) * 100, 1) : 0).'%',
                'icon' => 'pulse',
            ],
            [
                'id' => 'new-this-month',
                'label' => 'New this month',
                'value' => number_format($new),
                'delta' => 'this month',
                'icon' => 'new',
            ],
            [
                'id' => 'churn',
                'label' => 'Churn',
                'value' => $churn.'%',
                'delta' => number_format($expired).' lapsed',
                'icon' => 'churn',
            ],
        ];
    }

    /**
     * @return array<int, array{id: string, name: string, email: string, plan: string, status: string, joined: string, lastVisit: string}>
     */
    private function members(): array
    {
        return User::query()
            ->where('role', 'member')
            ->with('currentMembership.plan')
            ->withMax('checkIns', 'checked_in_at', 'last_visit_at')
            ->latest('created_at')
            ->limit(10)
            ->get()
            ->map(fn (User $user) => [
                'id' => (string) $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'plan' => $user->currentMembership?->plan->name ?? '—',
                'status' => $user->currentMembership?->status ?? 'expired',
                'joined' => $user->created_at->format('M Y'),
                'lastVisit' => $this->relativeVisit($user->last_visit_at),
            ])
            ->all();
    }

    private function relativeVisit(?string $checkedInAt): string
    {
        if ($checkedInAt === null) {
            return 'Never';
        }

        $days = Carbon::parse($checkedInAt)->startOfDay()->diffInDays(Carbon::today(), false);

        return match (true) {
            $days <= 0 => 'Today',
            $days === 1 => 'Yesterday',
            default => $days.' days ago',
        };
    }

    /**
     * Monthly collected revenue for the last seven months, normalised to bars.
     *
     * @return array{total: string, change: string, bars: array<int, int>}
     */
    private function revenue(): array
    {
        $months = collect(range(6, 0))
            ->map(fn (int $back) => Carbon::now()->startOfMonth()->subMonths($back));

        $totals = $months->map(fn (Carbon $month) => (float) Payment::query()
            ->where('status', 'paid')
            ->whereBetween('paid_at', [$month->copy()->startOfMonth(), $month->copy()->endOfMonth()])
            ->sum('amount'));

        $peak = max($totals->max(), 1);

        $thisMonth = $totals->last();
        $lastMonth = $totals->count() > 1 ? $totals[$totals->count() - 2] : 0.0;
        $change = $lastMonth > 0
            ? round((($thisMonth - $lastMonth) / $lastMonth) * 100)
            : 0;

        return [
            'total' => '$'.number_format($totals->sum()),
            'change' => ($change >= 0 ? '+' : '').$change.'%',
            'bars' => $totals->map(fn (float $value) => (int) round(($value / $peak) * 100))->all(),
        ];
    }

    /**
     * @return array<int, array{id: string, label: string, icon: string}>
     */
    private function attentionItems(): array
    {
        $trials = Membership::query()
            ->where('status', 'trial')
            ->whereBetween('renews_on', [Carbon::today(), Carbon::now()->endOfWeek()])
            ->count();

        $lapsed = Membership::query()->where('status', 'expired')->count();

        $items = [];

        if ($trials > 0) {
            $items[] = [
                'id' => 'trials',
                'label' => $trials.' trial'.($trials > 1 ? 's' : '').' expiring this week',
                'icon' => 'clock',
            ];
        }

        if ($lapsed > 0) {
            $items[] = [
                'id' => 'lapsed',
                'label' => $lapsed.' membership'.($lapsed > 1 ? 's' : '').' lapsed',
                'icon' => 'upgrade',
            ];
        }

        return $items;
    }
}
