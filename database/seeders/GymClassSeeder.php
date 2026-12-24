<?php

namespace Database\Seeders;

use App\Models\ClassSession;
use App\Models\Coach;
use App\Models\GymClass;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

class GymClassSeeder extends Seeder
{
    /**
     * The class catalogue, the coach who owns it and its daily slot.
     *
     * @var array<int, array<string, mixed>>
     */
    private array $catalogue = [
        [
            'name' => 'Sunrise Strength',
            'category' => 'strength',
            'level' => 'intermediate',
            'duration_minutes' => 45,
            'coach' => 'marcus-vale',
            'starts_at' => '06:00',
            'capacity' => 10,
            'location' => 'Main Floor',
        ],
        [
            'name' => 'Express HIIT Burn',
            'category' => 'hiit',
            'level' => 'all_levels',
            'duration_minutes' => 30,
            'coach' => 'elena-cruz',
            'starts_at' => '07:30',
            'capacity' => 10,
            'location' => 'Studio B',
        ],
        [
            'name' => 'Olympic Lifting Club',
            'category' => 'olympic',
            'level' => 'advanced',
            'duration_minutes' => 60,
            'coach' => 'dev-okafor',
            'starts_at' => '12:00',
            'capacity' => 10,
            'location' => 'Lifting Platform',
        ],
        [
            'name' => 'Power Hour',
            'category' => 'boxing',
            'level' => 'intermediate',
            'duration_minutes' => 45,
            'coach' => 'marcus-vale',
            'starts_at' => '17:30',
            'capacity' => 12,
            'location' => 'Main Floor',
        ],
        [
            'name' => 'Mobility & Recovery',
            'category' => 'recovery',
            'level' => 'beginner',
            'duration_minutes' => 50,
            'coach' => 'sara-kim',
            'starts_at' => '18:30',
            'capacity' => 11,
            'location' => 'Studio B',
        ],
    ];

    /**
     * Seed this week's class schedule used by the booking screen.
     */
    public function run(): void
    {
        $coaches = Coach::query()->get()->keyBy('slug');

        foreach ($this->catalogue as $definition) {
            $coach = $coaches->get($definition['coach']);

            $class = GymClass::updateOrCreate(
                ['slug' => Str::slug($definition['name'])],
                $this->classAttributes($definition) + ['coach_id' => $coach?->id],
            );

            $this->scheduleWeek($class, $coach?->id, $definition);
        }
    }

    /**
     * The columns describing a class, before its coach is resolved.
     *
     * @param  array<string, mixed>  $definition
     * @return array<string, mixed>
     */
    private function classAttributes(array $definition): array
    {
        return [
            'name' => $definition['name'],
            'category' => $definition['category'],
            'level' => $definition['level'],
            'duration_minutes' => $definition['duration_minutes'],
            'description' => sprintf(
                '%d-minute %s session with the Ironhaus coaching team.',
                $definition['duration_minutes'],
                ucwords(str_replace('-', ' ', $definition['category'])),
            ),
            'is_active' => true,
        ];
    }

    /**
     * Place one session per day for the current week.
     *
     * @param  array<string, mixed>  $definition
     */
    private function scheduleWeek(GymClass $class, ?int $coachId, array $definition): void
    {
        $weekStart = Carbon::now()->startOfWeek();

        for ($day = 0; $day < 7; $day++) {
            $startsAt = $weekStart->copy()
                ->addDays($day)
                ->setTimeFromTimeString($definition['starts_at']);

            ClassSession::updateOrCreate(
                ['class_id' => $class->id, 'starts_at' => $startsAt],
                [
                    'coach_id' => $coachId,
                    'ends_at' => $startsAt->copy()->addMinutes($definition['duration_minutes']),
                    'capacity' => $definition['capacity'],
                    'location' => $definition['location'],
                    'status' => 'scheduled',
                ],
            );
        }
    }
}
