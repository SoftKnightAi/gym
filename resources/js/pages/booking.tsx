import { Head, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import BookingHeader from '@/components/booking/booking-header';
import type {
    BookingDay,
    CategoryKey,
    ClassSession,
    TimeBand,
    UpcomingBooking,
} from '@/components/booking/data';
import { description } from '@/components/booking/data';
import ClassFilters from '@/components/booking/class-filters';
import ClassList from '@/components/booking/class-list';
import DayStrip from '@/components/booking/day-strip';
import StreakPanel from '@/components/booking/streak-panel';
import UpcomingPanel from '@/components/booking/upcoming-panel';

type BookingProps = {
    days: BookingDay[];
    sessions: ClassSession[];
    upcomingBookings: UpcomingBooking[];
    streak: { days: number; note: string };
};

export default function Booking() {
    const { days, sessions, upcomingBookings, streak } =
        usePage<BookingProps>().props;

    const [query, setQuery] = useState('');
    const [activeDay, setActiveDay] = useState(() => days[0]?.key);
    const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(
        null,
    );
    const [activeLevels, setActiveLevels] = useState<string[]>([]);
    const [activeTimeBands, setActiveTimeBands] = useState<TimeBand[]>([]);

    const day = days.find((option) => option.key === activeDay) ?? days[0];

    const visibleSessions = useMemo(() => {
        const needle = query.trim().toLowerCase();

        return sessions.filter((session) => {
            if (activeCategory && session.category !== activeCategory) {
                return false;
            }

            if (
                activeLevels.length > 0 &&
                !activeLevels.includes(session.level)
            ) {
                return false;
            }

            if (
                activeTimeBands.length > 0 &&
                !activeTimeBands.includes(session.timeBand)
            ) {
                return false;
            }

            if (
                needle &&
                !`${session.title} ${session.coach}`
                    .toLowerCase()
                    .includes(needle)
            ) {
                return false;
            }

            return true;
        });
    }, [query, sessions, activeCategory, activeLevels, activeTimeBands]);

    const toggleCategory = (category: CategoryKey) =>
        setActiveCategory((current) =>
            current === category ? null : category,
        );

    const toggleLevel = (level: string) =>
        setActiveLevels((current) =>
            current.includes(level)
                ? current.filter((option) => option !== level)
                : [...current, level],
        );

    const toggleTimeBand = (band: TimeBand) =>
        setActiveTimeBands((current) =>
            current.includes(band)
                ? current.filter((option) => option !== band)
                : [...current, band],
        );

    return (
        <>
            <Head title="Book a Class">
                <meta name="description" content={description} />
            </Head>

            <div className="min-h-screen bg-page font-inter text-body antialiased">
                <BookingHeader query={query} onQueryChange={setQuery} />

                <main className="mx-auto max-w-[1200px] px-6 py-10">
                    <div className="flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <h1 className="font-display text-[clamp(36px,5vw,52px)] leading-none">
                                Book a Class
                            </h1>
                            <p className="mt-3 text-[15px] text-ash">
                                {day.longWeekday}, {day.monthDay} ·{' '}
                                {day.sessions} sessions today
                            </p>
                        </div>
                        <DayStrip
                            activeDay={day.key}
                            days={days}
                            onSelectDay={setActiveDay}
                        />
                    </div>

                    <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_320px]">
                        <ClassFilters
                            activeCategory={activeCategory}
                            activeLevels={activeLevels}
                            activeTimeBands={activeTimeBands}
                            onCategoryToggle={toggleCategory}
                            onLevelToggle={toggleLevel}
                            onTimeBandToggle={toggleTimeBand}
                        />
                        <ClassList sessions={visibleSessions} />
                        <aside className="space-y-6 xl:col-start-3 xl:row-start-1">
                            <UpcomingPanel upcomingBookings={upcomingBookings} />
                            <StreakPanel streak={streak} />
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}
