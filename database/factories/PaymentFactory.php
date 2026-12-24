<?php

namespace Database\Factories;

use App\Models\Membership;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

/**
 * @extends Factory<Payment>
 */
class PaymentFactory extends Factory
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
            'membership_id' => fn (array $attributes) => Membership::factory()
                ->create(['user_id' => $attributes['user_id']]),
            'amount' => fake()->randomElement([29, 59, 99]),
            'currency' => 'USD',
            'status' => 'paid',
            'reference' => 'INV-'.Str::upper(Str::random(8)),
            'paid_at' => Carbon::instance(fake()->dateTimeBetween('-6 months', 'now')),
        ];
    }

    /**
     * Indicate the charge has not settled yet.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
            'paid_at' => null,
        ]);
    }

    /**
     * Indicate the member got their money back.
     */
    public function refunded(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'refunded',
        ]);
    }
}
