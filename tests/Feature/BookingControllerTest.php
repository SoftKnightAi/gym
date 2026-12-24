<?php

use App\Models\ClassBooking;
use App\Models\ClassSession;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('booking requires an authenticated member', function () {
    $this->get(route('booking'))->assertRedirect(route('login'));
});

test('booking lists today\'s sessions and the member\'s upcoming seats', function () {
    $this->travelTo(now()->startOfDay()->addHours(9));

    $user = User::factory()->create();

    $session = ClassSession::factory()->create([
        'starts_at' => now()->setTime(18, 30)->setSeconds(0),
        'status' => 'scheduled',
    ]);

    ClassBooking::factory()->create([
        'class_session_id' => $session->id,
        'user_id' => $user->id,
        'status' => 'booked',
    ]);

    $this->actingAs($user)
        ->get(route('booking'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('booking')
            ->has('days', 7)
            ->where('days.0.key', now()->format('d'))
            ->has('sessions', 1)
            ->where('sessions.0.title', $session->gymClass->name)
            ->where('sessions.0.category', $session->gymClass->category)
            ->has('upcomingBookings', 1)
            ->has('streak.days'),
        );
});

test('cancelled sessions are hidden from the booking list', function () {
    ClassSession::factory()->create([
        'starts_at' => now()->setTime(9, 0)->setSeconds(0),
        'status' => 'cancelled',
    ]);

    $this->actingAs(User::factory()->create())
        ->get(route('booking'))
        ->assertInertia(fn (Assert $page) => $page
            ->has('sessions', 0),
        );
});
