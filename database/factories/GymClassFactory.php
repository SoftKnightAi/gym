<?php

namespace Database\Factories;

use App\Models\Coach;
use App\Models\GymClass;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<GymClass>
 */
class GymClassFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->randomElement([
            'Sunrise Strength',
            'Express HIIT Burn',
            'Olympic Lifting Club',
            'Power Hour',
            'Mobility & Recovery',
            'Fight Club Conditioning',
        ]).' '.fake()->unique()->numberBetween(1, 999);

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'category' => fake()->randomElement(['strength', 'hiit', 'olympic', 'recovery', 'boxing']),
            'level' => fake()->randomElement(['beginner', 'intermediate', 'advanced', 'all_levels']),
            'duration_minutes' => fake()->randomElement([30, 45, 50, 60]),
            'description' => fake()->sentence(14),
            'coach_id' => Coach::factory(),
            'is_active' => true,
        ];
    }

    /**
     * Indicate that the class is retired from the schedule.
     */
    public function retired(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }
}
