<?php

namespace Database\Seeders;

use App\Models\CheckIn;
use App\Models\ClassBooking;
use App\Models\ClassSession;
use App\Models\Goal;
use App\Models\Membership;
use App\Models\Payment;
use App\Models\Plan;
use App\Models\User;
use App\Models\Workout;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;

class MemberSeeder extends Seeder
{
    /**
     * The members listed on the admin console, with their plan and history.
     *
     * @var array<int, array<string, mixed>>
     */
    private array $roster = [
        [
            'name' => 'Hesham Fawzy',
            'email' => 'hesham@ironhaus.fit',
            'plan' => 'pro',
            'status' => 'active',
            'joined' => '2024-01-12',
            'streak' => 12,
        ],
        [
            'name' => 'Amara Tunde',
            'email' => 'amara.t@mail.com',
            'plan' => 'elite',
            'status' => 'active',
            'joined' => '2024-03-04',
            'streak' => 5,
        ],
        [
            'name' => 'Leo Martins',
            'email' => 'leo.m@mail.com',
            'plan' => 'starter',
            'status' => 'trial',
            'joined' => '2026-12-10',
            'streak' => 2,
        ],
        [
            'name' => 'Jordan Pike',
            'email' => 'j.pike@mail.com',
            'plan' => 'pro',
            'status' => 'expired',
            'joined' => '2023-08-21',
            'streak' => 0,
        ],
        [
            'name' => 'Sofia Reyes',
            'email' => 'sofia.r@mail.com',
            'plan' => 'elite',
            'status' => 'active',
            'joined' => '2024-06-17',
            'streak' => 9,
        ],
    ];

    /**
     * The weekly training load used by the member dashboard, Monday first.
     *
     * @var array<int, array<string, mixed>>
     */
    private array $weeklyTraining = [
        ['title' => 'Upper Power', 'minutes' => 33, 'volume_kg' => 8_420],
        ['title' => 'Push Volume', 'minutes' => 45, 'volume_kg' => 6_180],
        ['title' => 'Rowing Intervals', 'minutes' => 24, 'calories_burned' => 320],
        ['title' => 'Deadlift PR', 'minutes' => 60, 'max_weight_kg' => 180],
        ['title' => 'HIIT Circuit', 'minutes' => 39, 'calories_burned' => 410],
        ['title' => 'Recovery Ride', 'minutes' => 15, 'calories_burned' => 160],
        ['title' => 'Mobility Flow', 'minutes' => 24],
    ];

    /**
     * Seed demo members, their subscriptions, seats, training log and billing.
     */
    public function run(): void
    {
        $plans = Plan::query()->get()->keyBy('slug');
        $members = new Collection;

        foreach ($this->roster as $definition) {
            $member = $this->member($definition);
            $membership = $this->membership($member, $plans->get($definition['plan']), $definition);

            $this->checkIns($member, (int) $definition['streak']);
            $this->payments($membership);

            $members->push($member);
        }

        $members = $members->merge($this->fillRoster($plans));

        $this->trainingLog($members->first());
        $this->goals($members->first());
        $this->seats($members);
    }

    /**
     * Find or create a member account.
     *
     * @param  array<string, mixed>  $definition
     */
    private function member(array $definition): User
    {
        return User::updateOrCreate(
            ['email' => $definition['email']],
            [
                'name' => $definition['name'],
                'password' => Hash::make('password'),
                'email_verified_at' => Carbon::parse($definition['joined']),
                'role' => 'member',
            ],
        );
    }

    /**
     * Give the member the subscription the admin table shows.
     *
     * @param  array<string, mixed>  $definition
     */
    private function membership(User $member, Plan $plan, array $definition): Membership
    {
        $joined = Carbon::parse($definition['joined']);
        $isExpired = $definition['status'] === 'expired';

        return Membership::updateOrCreate(
            ['user_id' => $member->id, 'plan_id' => $plan->id],
            [
                'status' => $definition['status'],
                'price' => $plan->price,
                'currency' => $plan->currency,
                'starts_on' => $joined,
                'renews_on' => $isExpired ? null : Carbon::now()->addDays(7),
                'ends_on' => $isExpired ? Carbon::now()->subDays(34) : null,
                'auto_renew' => ! $isExpired,
            ],
        );
    }

    /**
     * Backfill the doors history that powers streaks and "active now".
     */
    private function checkIns(User $member, int $streak): void
    {
        $visits = $streak > 0 ? $streak : 1;
        $daysAgo = $streak > 0 ? 0 : 34;

        for ($index = 0; $index < $visits; $index++) {
            $arrived = Carbon::now()
                ->subDays($daysAgo + $index)
                ->setTime(7, 15)
                ->setSeconds(0);

            CheckIn::firstOrCreate(
                ['user_id' => $member->id, 'checked_in_at' => $arrived],
                [
                    'type' => 'open_gym',
                    'checked_out_at' => $arrived->copy()->addMinutes(45),
                ],
            );
        }
    }

    /**
     * Bill the membership monthly from the day it started.
     */
    private function payments(Membership $membership): void
    {
        $lastBillable = Carbon::parse($membership->ends_on ?? Carbon::now())->endOfDay();
        $month = Carbon::parse($membership->starts_on)->startOfMonth();

        while ($month->lte($lastBillable) && $month->lte(Carbon::now())) {
            Payment::updateOrCreate(
                [
                    'user_id' => $membership->user_id,
                    'reference' => 'INV-'.$membership->id.'-'.$month->format('Ym'),
                ],
                [
                    'membership_id' => $membership->id,
                    'amount' => $membership->price,
                    'currency' => $membership->currency,
                    'status' => 'paid',
                    'paid_at' => $month->copy()->setDay(15)->setTime(9, 0),
                ],
            );

            $month->addMonth();
        }
    }

    /**
     * Add unnamed members so the admin totals read like a real club.
     *
     * @param  \Illuminate\Support\Collection<string, Plan>  $plans
     * @return Collection<int, User>
     */
    private function fillRoster($plans): Collection
    {
        $members = collect(range(1, 7))->map(function (int $number) use ($plans) {
            $member = User::updateOrCreate(
                ['email' => 'member'.$number.'@ironhaus.fit'],
                [
                    'name' => 'Member '.$number,
                    'password' => Hash::make('password'),
                    'email_verified_at' => now(),
                    'role' => 'member',
                ],
            );

            $plan = $plans->get(collect(['starter', 'pro', 'elite'])->random());

            Membership::updateOrCreate(
                ['user_id' => $member->id],
                [
                    'plan_id' => $plan->id,
                    'status' => collect(['active', 'active', 'trial', 'expired'])->random(),
                    'price' => $plan->price,
                    'currency' => $plan->currency,
                    'starts_on' => Carbon::now()->subMonths(rand(1, 18)),
                    'renews_on' => Carbon::now()->addDays(rand(1, 28)),
                    'auto_renew' => true,
                ],
            );

            return $member;
        });

        return Collection::make($members->all());
    }

    /**
     * Seed the training week that feeds the dashboard chart and KPIs.
     */
    private function trainingLog(User $member): void
    {
        $weekStart = Carbon::now()->startOfWeek();

        foreach ($this->weeklyTraining as $index => $session) {
            $performedAt = $weekStart->copy()
                ->addDays($index)
                ->setTime(18, 30)
                ->setSeconds(0);

            if ($performedAt->isAfter(Carbon::now())) {
                if (! $performedAt->isToday()) {
                    continue;
                }

                $performedAt = Carbon::now()->subMinutes(45)->setSeconds(0);
            }

            Workout::updateOrCreate(
                ['user_id' => $member->id, 'performed_at' => $performedAt],
                [
                    'title' => $session['title'],
                    'duration_minutes' => $session['minutes'],
                    'calories_burned' => $session['calories_burned'] ?? null,
                    'volume_kg' => $session['volume_kg'] ?? null,
                    'max_weight_kg' => $session['max_weight_kg'] ?? null,
                ],
            );
        }
    }

    /**
     * Seed the three goal bars on the member dashboard.
     */
    private function goals(User $member): void
    {
        $goals = [
            'Strength' => 70,
            'Cardio' => 45,
            'Mobility' => 88,
        ];

        foreach ($goals as $title => $percent) {
            Goal::updateOrCreate(
                ['user_id' => $member->id, 'title' => $title],
                [
                    'target_value' => 100,
                    'current_value' => $percent,
                    'unit' => '%',
                    'period' => 'monthly',
                    'is_active' => true,
                ],
            );
        }
    }

    /**
     * Fill the next Olympic session so the waitlist path is visible.
     *
     * @param  Collection<int, User>  $members
     */
    private function seats(Collection $members): void
    {
        $session = ClassSession::query()
            ->whereHas('gymClass', fn ($query) => $query->where('slug', 'olympic-lifting-club'))
            ->where('starts_at', '>=', Carbon::now()->startOfDay())
            ->orderBy('starts_at')
            ->first();

        if ($session === null) {
            return;
        }

        $heldSeats = $session->confirmedBookings()->count();

        foreach ($members->values() as $index => $member) {
            $isWaitlisted = $heldSeats + $index >= $session->capacity;

            ClassBooking::updateOrCreate(
                ['class_session_id' => $session->id, 'user_id' => $member->id],
                [
                    'status' => $isWaitlisted ? 'waitlisted' : 'booked',
                    'waitlist_position' => $isWaitlisted
                        ? ($heldSeats + $index) - $session->capacity + 1
                        : null,
                    'booked_at' => Carbon::now()->subDays(2),
                ],
            );
        }
    }
}
