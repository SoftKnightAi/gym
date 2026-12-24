<?php

namespace Database\Factories;

use App\Models\Plan;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Plan>
 */
class PlanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->unique()->randomElement(['Starter', 'Pro', 'Elite', 'Day Pass', 'Student']);

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'price' => fake()->randomElement([29, 59, 99]),
            'currency' => 'USD',
            'billing_interval' => 'month',
            'trial_days' => 7,
            'classes_per_week' => fake()->optional(0.4)->numberBetween(2, 10),
            'pt_sessions_per_month' => fake()->numberBetween(0, 4),
            'guest_passes_per_month' => fake()->numberBetween(0, 2),
            'priority_booking' => false,
            'features' => [
                'Full gym access',
                fake()->randomElement(['2 classes / week', 'Unlimited classes']),
                'App tracking',
            ],
            'featured' => false,
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 9),
        ];
    }

    /**
     * Indicate that the plan is highlighted on the pricing grid.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'featured' => true,
        ]);
    }

    /**
     * Indicate that the plan grants priority class booking.
     */
    public function premium(): static
    {
        return $this->state(fn (array $attributes) => [
            'priority_booking' => true,
            'classes_per_week' => null,
            'pt_sessions_per_month' => 4,
        ]);
    }
}
