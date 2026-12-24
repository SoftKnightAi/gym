<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to the login page', function () {
    $this->get(route('admin'))->assertRedirect(route('login'));
});

test('members with an unverified email are sent to verification', function () {
    $user = User::factory()->unverified()->create();

    $this->actingAs($user)
        ->get(route('admin'))
        ->assertRedirect(route('verification.notice'));
});

test('ordinary members are denied the staff console', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('admin'))
        ->assertForbidden();
});

test('staff see the admin screen', function () {
    $user = User::factory()->staff()->create();

    $this->actingAs($user)
        ->get(route('admin'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin')
            ->where('auth.user.id', $user->id),
        );
});
