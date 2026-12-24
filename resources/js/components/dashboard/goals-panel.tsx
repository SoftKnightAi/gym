import { type Goal, styles } from './data';

export default function GoalsPanel({ goals }: { goals: Goal[] }) {
    return (
        <section className={`p-5 ${styles.card}`}>
            <h2 className={styles.panelTitle}>Goals</h2>
            <div className="mt-5 space-y-5">
                {goals.map((goal) => (
                    <div key={goal.id}>
                        <div className="flex items-center justify-between text-sm">
                            <span>{goal.label}</span>
                            <span className="text-ash">{goal.percent}%</span>
                        </div>
                        <div
                            role="progressbar"
                            aria-label={goal.label}
                            aria-valuenow={goal.percent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="mt-2 h-1.5 rounded-full bg-elevated"
                        >
                            <div
                                className="h-1.5 rounded-full bg-volt"
                                style={{ width: `${goal.percent}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
