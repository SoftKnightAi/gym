<?php

use App\Models\ClassBooking;
use App\Models\ClassSession;
use App\Models\Goal;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Database\UniqueConstraintViolationException;

test('spots left counts held seats only and ignores the waitlist', function () {
    $session = ClassSession::factory()->create(['capacity' => 3]);

    ClassBooking::factory()->count(2)->for($session)->create();
    ClassBooking::factory()->waitlisted()->for($session)->create();

    expect($session->refresh()->spotsLeft())->toBe(1);
});

test('spots left never reports a seat for a fully booked session', function () {
    $session = ClassSession::factory()->create(['capacity' => 2]);

    ClassBooking::factory()->count(3)->for($session)->create();

    expect($session->refresh()->spotsLeft())->toBe(0);
});

test('cancelled seats are released back to the class', function () {
    $session = ClassSession::factory()->create(['capacity' => 2]);
    $booking = ClassBooking::factory()->for($session)->create();

    $booking->update(['status' => 'cancelled']);

    expect($session->refresh()->spotsLeft())->toBe(2);
});

test('the waitlist is ordered by position', function () {
    $session = ClassSession::factory()->create();

    ClassBooking::factory()->for($session)->create(['status' => 'waitlisted', 'waitlist_position' => 2]);
    ClassBooking::factory()->for($session)->create(['status' => 'waitlisted', 'waitlist_position' => 1]);

    expect($session->waitlist->pluck('waitlist_position')->all())->toBe([1, 2]);
});

test('a member cannot hold two rows for the same session', function () {
    $session = ClassSession::factory()->create();
    $member = User::factory()->create();

    ClassBooking::factory()->for($session)->for($member)->create();

    expect(fn () => ClassBooking::factory()->for($session)->for($member)->create())
        ->toThrow(UniqueConstraintViolationException::class);
});

test('a goal reports the share reached without exceeding one hundred', function () {
    $member = User::factory()->create();

    $behind = Goal::factory()->for($member)->create(['target_value' => 100, 'current_value' => 45]);
    $ahead = Goal::factory()->for($member)->create(['target_value' => 100, 'current_value' => 160]);
    $unset = Goal::factory()->for($member)->create(['target_value' => 0, 'current_value' => 20]);

    expect($behind->percent())->toBe(45)
        ->and($ahead->percent())->toBe(100)
        ->and($unset->percent())->toBe(0);
});

test('the current membership skips subscriptions that ended', function () {
    $member = User::factory()->create();
    $plan = Plan::factory()->create();

    Membership::factory()->for($member)->for($plan)->expired()->create(['starts_on' => now()->subMonth()]);
    $active = Membership::factory()->for($member)->for($plan)->create(['starts_on' => now()->subWeek()]);

    expect($member->refresh()->currentMembership->id)->toBe($active->id);
});

test('staff access follows the role column', function () {
    expect(User::factory()->create(['role' => 'member'])->isStaff())->toBeFalse()
        ->and(User::factory()->create(['role' => 'coach'])->isStaff())->toBeTrue()
        ->and(User::factory()->create(['role' => 'admin'])->isStaff())->toBeTrue()
        ->and(User::factory()->create(['role' => 'staff'])->isAdmin())->toBeFalse()
        ->and(User::factory()->create(['role' => 'admin'])->isAdmin())->toBeTrue();
});

test('the seeder builds a schedule with a full session to waitlist onto', function () {
    $this->seed(DatabaseSeeder::class);

    $nextOlympicSession = ClassSession::query()
        ->whereHas('gymClass', fn ($query) => $query->where('slug', 'olympic-lifting-club'))
        ->where('starts_at', '>=', now()->startOfDay())
        ->orderBy('starts_at')
        ->first();

    expect(ClassSession::query()->count())->toBe(35)
        ->and(Plan::query()->pluck('slug')->sort()->values()->all())->toBe(['elite', 'pro', 'starter'])
        ->and($nextOlympicSession)->not->toBeNull()
        ->and($nextOlympicSession->spotsLeft())->toBe(0)
        ->and($nextOlympicSession->waitlist()->count())->toBeGreaterThan(0);
});
