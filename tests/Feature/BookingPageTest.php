<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to the login page', function () {
    $this->get(route('booking'))->assertRedirect(route('login'));
});

test('members with an unverified email are sent to verification', function () {
    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->get(route('booking'))
        ->assertRedirect(route('verification.notice'));
});

test('verified members see the booking screen', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('booking'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('booking')
            ->where('auth.user.id', $user->id),
        );
});
