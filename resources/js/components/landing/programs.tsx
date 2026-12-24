import { Link } from '@inertiajs/react';
import { useJoinHref } from '@/hooks/use-join-href';
import {
    ArrowUpRightIcon,
    DumbbellIcon,
    FlameIcon,
    HeartIcon,
    PulseIcon,
} from './icons';
import { styles, type Program } from './data';
import SectionHeading from './section-heading';

const programIcons = {
    dumbbell: DumbbellIcon,
    flame: FlameIcon,
    pulse: PulseIcon,
    heart: HeartIcon,
};

export default function Programs({ programs }: { programs: Program[] }) {
    const joinHref = useJoinHref();

    return (
        <section id="programs" className={`scroll-mt-24 ${styles.section}`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading eyebrow="Our Programs" title="Train your way" />
                <Link href={joinHref} className={styles.textLink}>
                    All programs
                    <ArrowUpRightIcon className="size-4" />
                </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {programs.map((program) => {
                    const Icon = programIcons[program.icon];

                    return (
                        <article
                            key={program.title}
                            className={`overflow-hidden ${styles.card}`}
                        >
                            <div className="h-40 bg-linear-to-br from-elevated to-[#C9CFDA]" />
                            <div className="p-5">
                                <div className="flex items-center gap-3">
                                    <span className="flex size-9 items-center justify-center rounded-xl bg-elevated text-volt">
                                        <Icon className="size-4.5" />
                                    </span>
                                    <span className="text-sm text-ash">
                                        {program.level}
                                    </span>
                                </div>
                                <h3 className="mt-4 font-display text-2xl leading-none">
                                    {program.title}
                                </h3>
                                <div className="mt-4 flex items-center justify-between">
                                    <span className="text-sm text-ash">
                                        {program.sessions}
                                    </span>
                                    <ArrowUpRightIcon className="size-4 text-volt" />
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
