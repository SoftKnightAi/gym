<?php

namespace Database\Seeders;

use App\Models\Plan;
use Illuminate\Database\Seeder;

class PlanSeeder extends Seeder
{
    /**
     * Seed the membership plans shown on the landing pricing grid.
     */
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Starter',
                'slug' => 'starter',
                'price' => 29,
                'classes_per_week' => 2,
                'pt_sessions_per_month' => 0,
                'guest_passes_per_month' => 0,
                'priority_booking' => false,
                'featured' => false,
                'sort_order' => 1,
                'features' => [
                    'Full gym access',
                    '2 classes / week',
                    'Locker rooms',
                    'App tracking',
                ],
            ],
            [
                'name' => 'Pro',
                'slug' => 'pro',
                'price' => 59,
                'classes_per_week' => null,
                'pt_sessions_per_month' => 1,
                'guest_passes_per_month' => 2,
                'priority_booking' => false,
                'featured' => true,
                'sort_order' => 2,
                'features' => [
                    'Everything in Starter',
                    'Unlimited classes',
                    '1 PT session / mo',
                    'Body comp scans',
                    '2 guest passes',
                ],
            ],
            [
                'name' => 'Elite',
                'slug' => 'elite',
                'price' => 99,
                'classes_per_week' => null,
                'pt_sessions_per_month' => 4,
                'guest_passes_per_month' => 4,
                'priority_booking' => true,
                'featured' => false,
                'sort_order' => 3,
                'features' => [
                    'Everything in Pro',
                    '4 PT sessions / mo',
                    'Recovery suite',
                    'Nutrition plan',
                    'Priority booking',
                ],
            ],
        ];

        foreach ($plans as $plan) {
            Plan::updateOrCreate(
                ['slug' => $plan['slug']],
                $plan + ['currency' => 'USD', 'billing_interval' => 'month', 'trial_days' => 7, 'is_active' => true],
            );
        }
    }
}
