import { Link } from '@inertiajs/react';
import { useJoinHref } from '@/hooks/use-join-href';
import { ArrowRightIcon, InstagramIcon } from './icons';
import { styles, type Trainer } from './data';
import SectionHeading from './section-heading';

export default function Trainers({ trainers }: { trainers: Trainer[] }) {
    const joinHref = useJoinHref();

    return (
        <section id="trainers" className={`scroll-mt-24 ${styles.section}`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                    eyebrow="Meet The Team"
                    title="Coached by the best"
                />
                <Link href={joinHref} className={styles.textLink}>
                    View trainers
                    <ArrowRightIcon className="size-4" />
                </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {trainers.map((trainer) => (
                    <article key={trainer.name}>
                        <div className="aspect-[4/5] rounded-2xl bg-linear-to-b from-elevated to-[#C9CFDA]" />
                        <div className="mt-4 flex items-start justify-between gap-3">
                            <div>
                                <h3 className="text-[15px] font-semibold">
                                    {trainer.name}
                                </h3>
                                <p className="mt-0.5 text-sm text-ash">
                                    {trainer.role}
                                </p>
                            </div>
                            <a
                                href="#footer"
                                aria-label={`${trainer.name} profile`}
                                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ash transition-colors hover:text-body"
                            >
                                <InstagramIcon className="size-4" />
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
