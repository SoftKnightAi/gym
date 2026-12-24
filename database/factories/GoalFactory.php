<?php

namespace Database\Factories;

use App\Models\Goal;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Goal>
 */
class GoalFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $target = fake()->randomElement([100, 250, 500, 1_000]);

        return [
            'user_id' => User::factory(),
            'title' => fake()->randomElement(['Strength', 'Cardio', 'Mobility', 'Conditioning']),
            'target_value' => $target,
            'current_value' => fake()->randomFloat(2, 0, $target),
            'unit' => fake()->randomElement(['%', 'kg', 'min', 'sessions']),
            'period' => 'monthly',
            'is_active' => true,
        ];
    }
}
