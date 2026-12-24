<?php

namespace Database\Factories;

use App\Models\CheckIn;
use App\Models\ClassSession;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends Factory<CheckIn>
 */
class CheckInFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $checkedInAt = Carbon::instance(fake()->dateTimeBetween('-3 months', 'now'));

        return [
            'user_id' => User::factory(),
            'type' => 'open_gym',
            'checked_in_at' => $checkedInAt,
            'checked_out_at' => $checkedInAt->copy()->addMinutes(fake()->numberBetween(30, 120)),
        ];
    }

    /**
     * Indicate the member is still inside the club.
     */
    public function inside(): static
    {
        return $this->state(fn (array $attributes) => [
            'checked_in_at' => Carbon::now()->subMinutes(fake()->numberBetween(5, 60)),
            'checked_out_at' => null,
        ]);
    }

    /**
     * Indicate a visit that came in through a booked class.
     */
    public function forClass(): static
    {
        return $this->state(fn (array $attributes) => [
            'type' => 'class',
            'class_session_id' => ClassSession::factory(),
        ]);
    }
}
