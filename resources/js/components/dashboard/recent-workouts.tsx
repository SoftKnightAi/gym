import { DumbbellIcon } from '@/components/landing/icons';
import { styles, type Workout } from './data';

export default function RecentWorkouts({ workouts }: { workouts: Workout[] }) {
    return (
        <section className={`p-6 ${styles.card}`}>
            <h2 className={styles.panelTitle}>Recent Workouts</h2>
            <ul className="mt-5 space-y-3">
                {workouts.map((workout) => (
                    <li
                        key={workout.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-elevated p-4"
                    >
                        <div className="flex items-center gap-3">
                            <span className="flex size-9 items-center justify-center rounded-lg bg-surface text-volt">
                                <DumbbellIcon className="size-4" />
                            </span>
                            <div>
                                <p className="text-[15px] font-semibold">
                                    {workout.title}
                                </p>
                                <p className="mt-0.5 text-[13px] text-ash">
                                    {workout.dayLabel}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <span className="text-ash">
                                {workout.durationMinutes} min
                            </span>
                            <span className="font-semibold text-volt">
                                {workout.metric}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
