import type { ClassSession } from './data';
import { styles } from './data';
import { CoachIcon } from './icons';

export default function ClassCard({ session }: { session: ClassSession }) {
    const isFull = session.spotsLeft === 0;
    const spotsPercent = Math.round(
        (session.spotsLeft / session.capacity) * 100,
    );

    return (
        <article
            className={`flex flex-wrap items-center gap-5 p-5 ${styles.card}`}
        >
            <div className="w-20 shrink-0">
                <p className="font-display text-[26px] leading-none">
                    {session.startsAt}
                </p>
                <p className="mt-1.5 text-xs text-ash">
                    {session.durationMinutes} min
                </p>
            </div>
            <div className="min-w-[160px] flex-1">
                <h3 className="text-[17px] font-semibold">{session.title}</h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ash">
                    <span className="inline-flex items-center gap-1.5">
                        <CoachIcon className="size-4" />
                        {session.coach}
                    </span>
                    <span className={styles.levelTag}>{session.level}</span>
                </div>
            </div>
            <div className="flex items-center gap-6">
                {isFull ? (
                    <p className="w-20 text-sm font-medium text-[#E05252]">
                        Full
                    </p>
                ) : (
                    <div className="w-20">
                        <p className="text-sm font-medium text-volt">
                            {session.spotsLeft} spots
                        </p>
                        <div
                            role="progressbar"
                            aria-label="Spots remaining"
                            aria-valuenow={spotsPercent}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="mt-1.5 h-1 rounded-full bg-elevated"
                        >
                            <div
                                className="h-1 rounded-full bg-volt"
                                style={{ width: `${spotsPercent}%` }}
                            />
                        </div>
                    </div>
                )}
                <button
                    type="button"
                    className={
                        isFull ? styles.waitlistButton : styles.bookButton
                    }
                >
                    {isFull ? 'Join Waitlist' : 'Book'}
                </button>
            </div>
        </article>
    );
}
