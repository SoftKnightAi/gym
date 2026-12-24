<?php

use App\Models\CheckIn;
use App\Models\ClassBooking;
use App\Models\ClassSession;
use App\Models\Goal;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\User;
use App\Models\Workout;
use Inertia\Testing\AssertableInertia as Assert;

test('dashboard requires an authenticated member', function () {
    $this->get(route('dashboard'))->assertRedirect(route('login'));
});

test('dashboard hydrates member data from the database', function () {
    $user = User::factory()->create();

    $plan = Plan::factory()->create(['name' => 'Pro', 'price' => 59]);
    Membership::factory()->for($user, 'user')->create([
        'plan_id' => $plan->id,
        'status' => 'active',
        'price' => 59,
        'starts_on' => now()->subDays(3),
        'renews_on' => now()->addDays(7),
        'auto_renew' => true,
    ]);

    Workout::factory()->for($user, 'user')->create([
        'performed_at' => now()->subHours(2)->setSeconds(0),
        'duration_minutes' => 45,
        'calories_burned' => 300,
        'volume_kg' => 5000,
        'max_weight_kg' => null,
    ]);

    CheckIn::factory()->for($user, 'user')->create(['checked_in_at' => now()->startOfDay()->addHours(7)]);
    CheckIn::factory()->for($user, 'user')->create(['checked_in_at' => now()->subDay()->startOfDay()->addHours(7)]);

    Goal::factory()->for($user, 'user')->create([
        'title' => 'Strength',
        'target_value' => 100,
        'current_value' => 70,
        'is_active' => true,
    ]);

    $session = ClassSession::factory()->create(['starts_at' => now()->addDay()->setSeconds(0)]);
    ClassBooking::factory()->create([
        'class_session_id' => $session->id,
        'user_id' => $user->id,
        'status' => 'booked',
    ]);

    $this->actingAs($user)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('kpis', 4)
            ->has('activity', 7)
            ->where('goals.0.label', 'Strength')
            ->where('goals.0.percent', 70)
            ->where('membership.plan', 'Pro')
            ->has('nextSession.title')
            ->where('nextSession.title', $session->gymClass->name)
            ->has('workouts', 1),
        );
});

test('a member with no activity still renders an empty dashboard', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->has('kpis', 4)
            ->where('nextSession', null)
            ->where('membership', null)
            ->has('goals', 0)
            ->has('workouts', 0),
        );
});
