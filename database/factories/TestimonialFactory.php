<?php

namespace Database\Factories;

use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Testimonial>
 */
class TestimonialFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->firstName().' '.fake()->randomLetter().'.',
            'quote' => fake()->sentence(18),
            'detail' => 'Member · '.fake()->numberBetween(1, 4).' yrs',
            'sort_order' => fake()->numberBetween(0, 9),
            'is_published' => true,
        ];
    }

    /**
     * Indicate the quote is not shown on the landing page.
     */
    public function unpublished(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_published' => false,
        ]);
    }
}
