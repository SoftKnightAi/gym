import { Link } from '@inertiajs/react';
import { useJoinHref } from '@/hooks/use-join-href';
import { ArrowRightIcon, DumbbellIcon, LocationIcon, PlayIcon } from './icons';
import { description, styles, type Stat } from './data';

export default function Hero({ stats }: { stats: Stat[] }) {
    const joinHref = useJoinHref();

    return (
        <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pt-10 pb-20 lg:grid-cols-[1.15fr_1fr] lg:pt-16">
            <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-elevated px-3.5 py-1.5 text-sm text-ash">
                    <LocationIcon className="size-4 text-volt" />
                    Downtown · Open 24/7
                </span>
                <h1 className="mt-6 font-display text-[clamp(48px,7.5vw,80px)] leading-[1] tracking-[0.01em]">
                    FORGE YOUR
                    <br />
                    <span className="text-volt">STRONGEST</span>
                    <br />
                    SELF.
                </h1>
                <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-ash">
                    {description}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link href={joinHref} className={styles.solidButton}>
                        Start Free Trial
                        <ArrowRightIcon className="size-4" />
                    </Link>
                    <a href="#trainers" className={styles.outlineButton}>
                        <PlayIcon className="size-4" />
                        Take a Tour
                    </a>
                </div>
                <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
                    {stats.map((stat) => (
                        <div key={stat.label}>
                            <dt className="sr-only">{stat.label}</dt>
                            <dd className="font-display text-[32px] leading-none">
                                {stat.value}
                            </dd>
                            <dd className="mt-1.5 text-sm text-ash">
                                {stat.label}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="relative">
                <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[28px] bg-linear-to-br from-elevated via-[#DDE1E8] to-[#B0B7C4]">
                    <DumbbellIcon
                        className="size-40 -rotate-45 text-white/70"
                        strokeWidth={1}
                    />
                </div>
                <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-ink px-5 py-4 text-surface shadow-lg sm:block">
                    <p className="font-display text-2xl leading-none text-volt">
                        NO EXCUSES
                    </p>
                    <p className="mt-1.5 text-xs tracking-[0.18em] text-white/60 uppercase">
                        Train every day
                    </p>
                </div>
            </div>
        </section>
    );
}
