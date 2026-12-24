<?php

namespace App\Http\Controllers;

use App\Models\ClassSession;
use App\Models\Goal;
use App\Models\User;
use App\Models\Workout;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * The short weekday letters used by the weekly activity chart, Monday first.
     *
     * @var array<int, string>
     */
    private const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    /**
     * Present the member dashboard from their own training and billing data.
     */
    public function __invoke(): Response
    {
        $user = request()->user();
        $weekStart = Carbon::now()->startOfWeek();
        $weekEnd = $weekStart->copy()->addDays(6)->endOfDay();

        $weekWorkouts = $user->workouts()
            ->whereBetween('performed_at', [$weekStart, $weekEnd])
            ->get();

        $activity = $this->activity($user, $weekStart);

        return Inertia::render('dashboard', [
            'kpis' => $this->kpis($user, $weekWorkouts),
            'activity' => $activity,
            'peakMinutes' => $activity->max('minutes') ?? 0,
            'nextSession' => $this->nextSession($user),
            'workouts' => $this->recentWorkouts($user),
            'membership' => $this->membership($user),
            'goals' => $this->goals($user),
        ]);
    }

    /**
     * @param  Collection<int, Workout>  $weekWorkouts
     * @return array<int, array{id: string, label: string, value: string, note: string, icon: string}>
     */
    private function kpis(User $user, Collection $weekWorkouts): array
    {
        $minutes = (int) $weekWorkouts->sum('duration_minutes');
        $calories = (int) $weekWorkouts->sum('calories_burned');

        return [
            [
                'id' => 'workouts',
                'label' => 'Workouts',
                'value' => (string) $weekWorkouts->count(),
                'note' => 'this week',
                'icon' => 'dumbbell',
            ],
            [
                'id' => 'streak',
                'label' => 'Streak',
                'value' => (string) $user->currentStreak(),
                'note' => 'days',
                'icon' => 'flame',
            ],
            [
                'id' => 'active-min',
                'label' => 'Active min',
                'value' => (string) $minutes,
                'note' => 'this week',
                'icon' => 'clock',
            ],
            [
                'id' => 'calories',
                'label' => 'Calories',
                'value' => $this->compact($calories),
                'note' => 'burned',
                'icon' => 'pulse',
            ],
        ];
    }

    /**
     * Sum the minutes trained on each day of the current week.
     *
     * @return Collection<int, array{label: string, minutes: int}>
     */
    private function activity(User $user, Carbon $weekStart): Collection
    {
        return collect(range(0, 6))->map(function (int $offset) use ($user, $weekStart) {
            $day = $weekStart->copy()->addDays($offset);

            $minutes = (int) $user->workouts()
                ->whereDate('performed_at', $day)
                ->sum('duration_minutes');

            return ['label' => self::DAY_LABELS[$offset], 'minutes' => $minutes];
        });
    }

    /**
     * @return array{eyebrow: string, title: string, detail: string}|null
     */
    private function nextSession(User $user): ?array
    {
        $session = ClassSession::query()
            ->with(['gymClass', 'coach'])
            ->where('starts_at', '>=', Carbon::now())
            ->whereIn('id', function ($query) use ($user) {
                $query->select('class_session_id')
                    ->from('class_bookings')
                    ->where('user_id', $user->id)
                    ->whereIn('status', ['booked', 'attended']);
            })
            ->orderBy('starts_at')
            ->first();

        if ($session === null || $session->gymClass === null) {
            return null;
        }

        $class = $session->gymClass;

        return [
            'eyebrow' => 'Next session · '.$session->starts_at->format('D H:i'),
            'title' => $class->name,
            'detail' => sprintf(
                'with %s · %d min · %s',
                $session->coach?->name ?? 'TBD',
                $class->duration_minutes,
                str_replace('_', ' ', ucwords($class->level, '_')),
            ),
        ];
    }

    /**
     * @return array<int, array{id: string, title: string, dayLabel: string, durationMinutes: int, metric: string}>
     */
    private function recentWorkouts(User $user): array
    {
        return $user->workouts()
            ->latest('performed_at')
            ->limit(3)
            ->get()
            ->map(fn (Workout $workout) => [
                'id' => (string) $workout->id,
                'title' => $workout->title,
                'dayLabel' => $workout->performed_at->format('D · M j'),
                'durationMinutes' => $workout->duration_minutes,
                'metric' => $this->metric($workout),
            ])
            ->all();
    }

    /**
     * Choose the headline number for a workout: volume, energy or a lift PR.
     */
    private function metric(Workout $workout): string
    {
        if ($workout->volume_kg !== null) {
            return number_format((float) $workout->volume_kg).' kg';
        }

        if ($workout->calories_burned !== null) {
            return $workout->calories_burned.' kcal';
        }

        if ($workout->max_weight_kg !== null) {
            return number_format((float) $workout->max_weight_kg).' kg';
        }

        return '';
    }

    /**
     * @return array{plan: string, renews: string, detail: string}|null
     */
    private function membership(User $user): ?array
    {
        $membership = $user->currentMembership()->with('plan')->first();

        if ($membership === null) {
            return null;
        }

        return [
            'plan' => $membership->plan->name,
            'renews' => $membership->renews_on
                ? 'Renews '.$membership->renews_on->format('M j')
                : 'No renewal set',
            'detail' => sprintf(
                '$%s / month · Auto-renew %s',
                number_format((float) $membership->price),
                $membership->auto_renew ? 'on' : 'off',
            ),
        ];
    }

    /**
     * @return array<int, array{id: string, label: string, percent: int}>
     */
    private function goals(User $user): array
    {
        return $user->goals()
            ->where('is_active', true)
            ->get()
            ->map(fn (Goal $goal) => [
                'id' => $goal->title,
                'label' => $goal->title,
                'percent' => $goal->percent(),
            ])
            ->all();
    }

    private function compact(int $number): string
    {
        if ($number >= 1000) {
            return rtrim(rtrim(number_format($number / 1000, 1), '0'), '.').'k';
        }

        return (string) $number;
    }
}
