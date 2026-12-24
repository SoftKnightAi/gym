<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Workout;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends Factory<Workout>
 */
class WorkoutFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'title' => fake()->randomElement([
                'Upper Power',
                'HIIT Circuit',
                'Deadlift PR',
                'Squat Cycle',
                'Rowing Intervals',
            ]),
            'performed_at' => Carbon::instance(fake()->dateTimeBetween('-3 weeks', 'now')),
            'duration_minutes' => fake()->numberBetween(20, 75),
            'calories_burned' => fake()->numberBetween(180, 750),
            'volume_kg' => fake()->randomFloat(2, 1_500, 9_500),
            'max_weight_kg' => fake()->randomFloat(2, 40, 200),
        ];
    }

    /**
     * Indicate a conditioning session where volume is meaningless.
     */
    public function conditioning(): static
    {
        return $this->state(fn (array $attributes) => [
            'volume_kg' => null,
            'max_weight_kg' => null,
        ]);
    }
}
