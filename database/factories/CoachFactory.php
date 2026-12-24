<?php

namespace Database\Factories;

use App\Models\Coach;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Coach>
 */
class CoachFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->name();

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'title' => fake()->randomElement([
                'Head Strength Coach',
                'HIIT & Conditioning',
                'Olympic Lifting',
                'Mobility & Yoga',
            ]),
            'bio' => fake()->sentence(12),
            'sort_order' => fake()->numberBetween(0, 9),
            'is_published' => true,
        ];
    }
}
