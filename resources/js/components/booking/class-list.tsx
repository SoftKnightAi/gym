import type { ClassSession } from './data';
import ClassCard from './class-card';
import { styles } from './data';

export default function ClassList({ sessions }: { sessions: ClassSession[] }) {
    if (sessions.length === 0) {
        return (
            <section
                className={`flex flex-col items-center gap-2 p-12 text-center ${styles.card}`}
            >
                <p className="text-[15px] font-semibold">
                    No classes match those filters
                </p>
                <p className="text-sm text-ash">
                    Try a different category, level or time of day.
                </p>
            </section>
        );
    }

    return (
        <section className="space-y-4">
            {sessions.map((session) => (
                <ClassCard key={session.id} session={session} />
            ))}
        </section>
    );
}
