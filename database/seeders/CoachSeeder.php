<?php

namespace Database\Seeders;

use App\Models\Coach;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CoachSeeder extends Seeder
{
    /**
     * Seed the coaching team listed on the landing page.
     */
    public function run(): void
    {
        $coaches = [
            ['name' => 'Marcus Vale', 'title' => 'Head Strength Coach'],
            ['name' => 'Elena Cruz', 'title' => 'HIIT & Conditioning'],
            ['name' => 'Dev Okafor', 'title' => 'Olympic Lifting'],
            ['name' => 'Sara Kim', 'title' => 'Mobility & Yoga'],
        ];

        foreach ($coaches as $index => $coach) {
            Coach::updateOrCreate(
                ['slug' => Str::slug($coach['name'])],
                [
                    'name' => $coach['name'],
                    'title' => $coach['title'],
                    'bio' => $coach['title'].' at Ironhaus, coaching from the club floor.',
                    'sort_order' => $index + 1,
                    'is_published' => true,
                ],
            );
        }
    }
}
