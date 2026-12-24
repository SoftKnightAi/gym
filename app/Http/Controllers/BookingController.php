<?php

namespace App\Http\Controllers;

use App\Models\ClassSession;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    /**
     * Present the class schedule, seeded from this week's sessions.
     */
    public function __invoke(): Response
    {
        $user = request()->user();
        $today = Carbon::now()->toDateString();

        return Inertia::render('booking', [
            'days' => $this->days(),
            'sessions' => $this->sessions($today),
            'upcomingBookings' => $this->upcomingBookings($user),
            'streak' => [
                'days' => $user->currentStreak(),
                'note' => $user->currentStreak() > 0
                    ? 'Book today to keep it alive.'
                    : 'Check in today to start a streak.',
            ],
        ]);
    }

    /**
     * The next seven days with how many sessions fall on each.
     *
     * @return array<int, array<string, mixed>>
     */
    private function days(): array
    {
        $counts = ClassSession::query()
            ->whereBetween('starts_at', [Carbon::today(), Carbon::today()->addDays(6)->endOfDay()])
            ->selectRaw('date(starts_at) as day, count(*) as total')
            ->groupBy('day')
            ->pluck('total', 'day');

        return collect(range(0, 6))
            ->map(function (int $offset) use ($counts) {
                $day = Carbon::today()->addDays($offset);

                return [
                    'key' => $day->format('d'),
                    'weekday' => $day->format('D'),
                    'longWeekday' => $day->format('l'),
                    'monthDay' => $day->format('M j'),
                    'sessions' => (int) ($counts[$day->toDateString()] ?? 0),
                    'hideOnSmallScreens' => $offset === 6,
                ];
            })
            ->all();
    }

    /**
     * The scheduled sessions for a single day, ready for the class list.
     *
     * @return array<int, array<string, mixed>>
     */
    private function sessions(string $date): array
    {
        return ClassSession::query()
            ->with(['gymClass', 'coach'])
            ->whereDate('starts_at', $date)
            ->where('status', '!=', 'cancelled')
            ->orderBy('starts_at')
            ->get()
            ->filter(fn (ClassSession $session) => $session->gymClass !== null)
            ->map(fn (ClassSession $session) => [
                'id' => $session->gymClass->slug,
                'startsAt' => $session->starts_at->format('H:i'),
                'durationMinutes' => $session->gymClass->duration_minutes,
                'title' => $session->gymClass->name,
                'coach' => $session->coach?->name ?? 'TBD',
                'level' => str_replace('_', ' ', ucwords($session->gymClass->level, '_')),
                'category' => $session->gymClass->category,
                'timeBand' => $this->timeBand($session->starts_at),
                'spotsLeft' => $session->spotsLeft(),
                'capacity' => $session->capacity,
            ])
            ->all();
    }

    /**
     * The member's confirmed seats that have not started yet.
     *
     * @return array<int, array{id: string, when: string, title: string, coach: string}>
     */
    private function upcomingBookings($user): array
    {
        $bookedIds = DB::table('class_bookings')
            ->where('user_id', $user->id)
            ->whereIn('status', ['booked', 'attended'])
            ->pluck('class_session_id');

        return ClassSession::query()
            ->with(['gymClass', 'coach'])
            ->whereIn('id', $bookedIds)
            ->where('starts_at', '>=', Carbon::now())
            ->orderBy('starts_at')
            ->get()
            ->filter(fn (ClassSession $session) => $session->gymClass !== null)
            ->map(fn (ClassSession $session) => [
                'id' => $session->gymClass->slug,
                'when' => $session->starts_at->format('D j · H:i'),
                'title' => $session->gymClass->name,
                'coach' => $session->coach?->name ?? 'TBD',
            ])
            ->all();
    }

    private function timeBand(CarbonInterface $startsAt): string
    {
        return match (true) {
            $startsAt->hour < 12 => 'morning',
            $startsAt->hour < 17 => 'midday',
            default => 'evening',
        };
    }
}
