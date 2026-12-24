<?php

namespace App\Http\Controllers;

use App\Models\Coach;
use App\Models\GymClass;
use App\Models\Plan;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * The icon key that represents each class category on the landing page.
     *
     * @var array<string, string>
     */
    private const CATEGORY_ICONS = [
        'strength' => 'dumbbell',
        'hiit' => 'flame',
        'olympic' => 'pulse',
        'recovery' => 'heart',
        'boxing' => 'flame',
    ];

    /**
     * Present the marketing landing page from live club data.
     */
    public function __invoke(): Response
    {
        return Inertia::render('welcome', [
            'stats' => $this->stats(),
            'programs' => $this->programs(),
            'trainers' => $this->trainers(),
            'plans' => $this->plans(),
            'testimonials' => $this->testimonials(),
        ]);
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    private function stats(): array
    {
        $members = User::query()->where('role', 'member')->count();
        $weeklySessions = DB::table('class_sessions')
            ->whereBetween('starts_at', [now()->startOfWeek(), now()->endOfWeek()])
            ->count();
        $coaches = Coach::query()->where('is_published', true)->count();

        return [
            ['value' => $this->abbreviate($members), 'label' => 'Active members'],
            ['value' => $weeklySessions.'+', 'label' => 'Classes / week'],
            ['value' => (string) $coaches, 'label' => 'Elite coaches'],
        ];
    }

    /**
     * Turn the largest number into a compact "12K+" style string.
     */
    private function abbreviate(int $number): string
    {
        if ($number >= 1000) {
            return rtrim(rtrim(number_format($number / 1000, 1), '0'), '.').'K+';
        }

        return (string) $number;
    }

    /**
     * Group the class catalogue into the four headline programmes.
     *
     * @return array<int, array{title: string, level: string, sessions: string, icon: string}>
     */
    private function programs(): array
    {
        return GymClass::query()
            ->where('is_active', true)
            ->select('name', 'category', 'level')
            ->selectRaw('count(*) as sessions')
            ->groupBy('category', 'name', 'level')
            ->orderBy('name')
            ->limit(4)
            ->get()
            ->map(fn (GymClass $class) => [
                'title' => $class->name,
                'level' => $this->humaniseLevel($class->level),
                'sessions' => $class->sessions.' / wk',
                'icon' => self::CATEGORY_ICONS[$class->category] ?? 'dumbbell',
            ])
            ->all();
    }

    /**
     * The published coaching team.
     *
     * @return array<int, array{name: string, role: string}>
     */
    private function trainers(): array
    {
        return Coach::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Coach $coach) => [
                'name' => $coach->name,
                'role' => $coach->title,
            ])
            ->all();
    }

    /**
     * @return array<int, array{name: string, price: string, featured: bool, features: array<int, string>}>
     */
    private function plans(): array
    {
        return Plan::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Plan $plan) => [
                'name' => $plan->name,
                'price' => '$'.number_format((float) $plan->price),
                'featured' => $plan->featured,
                'features' => $plan->features ?? [],
            ])
            ->all();
    }

    /**
     * @return array<int, array{quote: string, name: string, meta: string}>
     */
    private function testimonials(): array
    {
        return Testimonial::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Testimonial $testimonial) => [
                'quote' => $testimonial->quote,
                'name' => $testimonial->name,
                'meta' => (string) $testimonial->detail,
            ])
            ->all();
    }

    private function humaniseLevel(string $level): string
    {
        return str_replace('_', ' ', ucwords($level, '_'));
    }
}
