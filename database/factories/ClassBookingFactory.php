<?php

namespace Database\Factories;

use App\Models\ClassBooking;
use App\Models\ClassSession;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends Factory<ClassBooking>
 */
class ClassBookingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'class_session_id' => ClassSession::factory(),
            'user_id' => User::factory(),
            'status' => 'booked',
            'booked_at' => Carbon::now(),
        ];
    }

    /**
     * Indicate the member is waiting for an open seat.
     */
    public function waitlisted(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'waitlisted',
            'waitlist_position' => fake()->numberBetween(1, 5),
        ]);
    }

    /**
     * Indicate the member attended the session.
     */
    public function attended(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'attended',
            'attended_at' => Carbon::now(),
        ]);
    }

    /**
     * Indicate the member booked but never arrived.
     */
    public function noShow(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'no_show',
        ]);
    }

    /**
     * Indicate the member gave the seat back.
     */
    public function cancelled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'cancelled',
            'cancelled_at' => Carbon::now(),
        ]);
    }
}
