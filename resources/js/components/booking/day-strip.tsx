import type { BookingDay } from './data';

export default function DayStrip({
    activeDay,
    days,
    onSelectDay,
}: {
    activeDay: string;
    days: BookingDay[];
    onSelectDay: (day: string) => void;
}) {
    return (
        <div className="flex gap-2.5">
            {days.map((day) => {
                const active = day.key === activeDay;

                return (
                    <button
                        key={day.key}
                        type="button"
                        onClick={() => onSelectDay(day.key)}
                        aria-pressed={active}
                        className={`w-16 flex-col items-center rounded-xl py-2.5 transition-colors ${
                            day.hideOnSmallScreens ? 'hidden sm:flex' : 'flex'
                        } ${
                            active
                                ? 'bg-volt font-semibold text-ink'
                                : 'border border-line bg-surface hover:border-ash'
                        }`}
                    >
                        <span className={`text-xs ${active ? '' : 'text-ash'}`}>
                            {day.weekday}
                        </span>
                        <span
                            className={`mt-0.5 text-sm ${active ? '' : 'font-semibold'}`}
                        >
                            {day.monthDay.split(' ')[1]}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
