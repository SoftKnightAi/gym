<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * Seed the member quotes shown on the landing page.
     */
    public function run(): void
    {
        $testimonials = [
            [
                'name' => 'Jordan P.',
                'detail' => 'Member · 2 yrs',
                'quote' => 'Dropped 12kg and hit a deadlift PR in six months. The coaches actually know your name.',
            ],
            [
                'name' => 'Amara T.',
                'detail' => 'Member · 1 yr',
                'quote' => 'The class schedule fits around work perfectly and booking takes about ten seconds.',
            ],
            [
                'name' => 'Leo M.',
                'detail' => 'Member · 3 yrs',
                'quote' => 'Best equipment in the city. The 24/7 access changed my whole routine.',
            ],
        ];

        foreach ($testimonials as $index => $testimonial) {
            Testimonial::updateOrCreate(
                ['name' => $testimonial['name']],
                $testimonial + ['sort_order' => $index + 1, 'is_published' => true],
            );
        }
    }
}
