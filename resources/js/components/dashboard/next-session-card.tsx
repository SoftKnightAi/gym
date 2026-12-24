import { Link } from '@inertiajs/react';
import { ArrowRightIcon } from '@/components/landing/icons';
import { booking } from '@/routes';
import { nextSession, styles } from './data';

export default function NextSessionCard() {
    return (
        <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-volt p-6">
            <div>
                <p className="text-xs font-bold tracking-[0.16em] text-ink/70 uppercase">
                    {nextSession.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-[32px] leading-none">
                    {nextSession.title}
                </h2>
                <p className="mt-2 text-sm text-ink/70">{nextSession.detail}</p>
            </div>
            <Link href={booking()} className={styles.inverseButton}>
                Join Class
                <ArrowRightIcon className="size-4" />
            </Link>
        </section>
    );
}
