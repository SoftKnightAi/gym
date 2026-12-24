<?php

namespace Database\Factories;

use App\Models\ClassSession;
use App\Models\Coach;
use App\Models\GymClass;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends Factory<ClassSession>
 */
class ClassSessionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $startsAt = Carbon::instance(
            fake()->unique()->dateTimeBetween('-1 week', '+2 weeks')
        )->setSeconds(0);

        return [
            'class_id' => GymClass::factory(),
            'coach_id' => Coach::factory(),
            'starts_at' => $startsAt,
            'ends_at' => $startsAt->copy()->addMinutes(45),
            'capacity' => fake()->randomElement([10, 11, 12]),
            'location' => fake()->randomElement(['Main Floor', 'Studio B', 'Lifting Platform']),
            'status' => 'scheduled',
        ];
    }

    /**
     * Indicate that the session already took place.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
        ]);
    }

    /**
     * Indicate that the session was called off.
     */
    public function cancelled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'cancelled',
        ]);
    }
}
