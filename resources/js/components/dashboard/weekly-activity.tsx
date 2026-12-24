import { useMemberClock } from '@/hooks/use-member-clock';
import { type ActivityDay, styles } from './data';

export default function WeeklyActivity({
    activity,
    peakMinutes,
}: {
    activity: ActivityDay[];
    peakMinutes: number;
}) {
    const { todayIndex } = useMemberClock();

    return (
        <section className={`p-6 ${styles.card}`}>
            <div className="flex items-center justify-between">
                <h2 className={styles.panelTitle}>Weekly Activity</h2>
                <p className="text-[13px] text-ash">Minutes trained</p>
            </div>
            <div
                role="img"
                aria-label={`Minutes trained per day, Monday to Sunday: ${activity
                    .map((day) => day.minutes)
                    .join(', ')}`}
                className="mt-6 flex h-40 items-end gap-3"
            >
                {activity.map((day, index) => (
                    <div
                        // eslint-disable-next-line react/no-array-index-key
                        key={`${day.label}-${index}`}
                        className="flex h-full flex-1 flex-col justify-end gap-3"
                    >
                        <div
                            className={`rounded-lg ${
                                index === todayIndex ? 'bg-volt' : 'bg-elevated'
                            }`}
                            style={{
                                height: `${Math.round((day.minutes / (peakMinutes || 1)) * 100)}%`,
                            }}
                        />
                        <span className="text-center text-xs text-ash">
                            {day.label}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
