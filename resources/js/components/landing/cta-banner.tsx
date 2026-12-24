import { Link } from '@inertiajs/react';
import { useJoinHref } from '@/hooks/use-join-href';
import { ArrowRightIcon } from './icons';
import { styles } from './data';

export default function CtaBanner() {
    const joinHref = useJoinHref();

    return (
        <section className={styles.section}>
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-[28px] bg-volt p-10 lg:p-12">
                <div>
                    <h2 className="font-display text-[clamp(30px,4vw,46px)] leading-none uppercase">
                        Ready to put in the work?
                    </h2>
                    <p className="mt-3 text-[15px] text-ink/70">
                        Book a free tour and your first week is on us.
                    </p>
                </div>
                <Link href={joinHref} className={styles.inverseButton}>
                    Claim Free Week
                    <ArrowRightIcon className="size-4" />
                </Link>
            </div>
        </section>
    );
}
