<?php

use App\Models\CheckIn;
use App\Models\Membership;
use App\Models\Payment;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('the admin console is closed to ordinary members', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('admin'))
        ->assertForbidden();
});

test('the admin console hydrates over the roster for staff', function () {
    $admin = User::factory()->admin()->create();

    $member = User::factory()->create(['name' => 'Dana Whitlock', 'email' => 'dana@mail.com']);
    $membership = Membership::factory()->for($member, 'user')->create([
        'status' => 'active',
        'starts_on' => now()->subMonths(2),
    ]);
    Payment::factory()->for($member, 'user')->create([
        'membership_id' => $membership->id,
        'amount' => 59,
        'status' => 'paid',
        'paid_at' => now()->subDays(3),
    ]);
    CheckIn::factory()->for($member, 'user')->create(['checked_in_at' => now()->subHours(4)]);

    Membership::factory()->create([
        'user_id' => User::factory()->create()->id,
        'status' => 'trial',
        'renews_on' => now()->addDays(2),
    ]);

    $this->actingAs($admin)
        ->get(route('admin'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin')
            ->has('kpis', 4)
            ->where('kpis.0.id', 'total-members')
            ->has('revenue.total')
            ->has('revenue.bars')
            ->where('members', fn ($members) => collect($members)
                ->contains(fn ($member) => $member['name'] === 'Dana Whitlock' && $member['status'] === 'active'))
            ->where('attentionItems.0.id', 'trials'),
        );
});
