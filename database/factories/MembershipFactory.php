<?php

namespace Database\Factories;

use App\Models\Membership;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends Factory<Membership>
 */
class MembershipFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $startsOn = Carbon::instance(fake()->dateTimeBetween('-2 years', 'now'))->startOfDay();

        return [
            'user_id' => User::factory(),
            'plan_id' => Plan::factory(),
            'status' => 'active',
            'price' => fake()->randomElement([29, 59, 99]),
            'currency' => 'USD',
            'starts_on' => $startsOn,
            'renews_on' => $startsOn->copy()->addMonth(),
            'auto_renew' => true,
        ];
    }

    /**
     * Indicate the member is on a free trial.
     */
    public function trial(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'trial',
            'price' => 0,
        ]);
    }

    /**
     * Indicate the subscription ran out.
     */
    public function expired(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'expired',
            'auto_renew' => false,
            'ends_on' => Carbon::now()->subWeek(),
            'renews_on' => null,
        ]);
    }

    /**
     * Indicate the member cancelled and will not be billed again.
     */
    public function cancelled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'cancelled',
            'auto_renew' => false,
            'ends_on' => Carbon::now()->addDays(14),
            'renews_on' => null,
        ]);
    }
}
