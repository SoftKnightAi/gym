export default function StreakPanel({
    streak,
}: {
    streak: { days: number; note: string };
}) {
    return (
        <section className="rounded-2xl bg-volt p-6">
            <p className="text-xs font-bold tracking-[0.18em] text-ink/70 uppercase">
                Training Streak
            </p>
            <p className="mt-2 font-display text-[44px] leading-none">
                {streak.days} days
            </p>
            <p className="mt-2 text-sm text-ink/70">{streak.note}</p>
        </section>
    );
}
