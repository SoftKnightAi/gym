import { Link, usePage } from '@inertiajs/react';
import { BoltIcon } from '@/components/landing/icons';
import type { Href } from '@/components/landing/types';
import { useInitials } from '@/hooks/use-initials';
import { booking, dashboard, home } from '@/routes';
import { SearchIcon } from './icons';

const navLinks: { label: string; href: Href; current?: boolean }[] = [
    { label: 'Overview', href: dashboard() },
    { label: 'Book', href: booking(), current: true },
    { label: 'Schedule', href: booking() },
    { label: 'Progress', href: dashboard() },
];

export default function BookingHeader({
    query,
    onQueryChange,
}: {
    query: string;
    onQueryChange: (query: string) => void;
}) {
    const { auth } = usePage().props;
    const getInitials = useInitials();

    return (
        <header className="border-b border-line bg-surface">
            <div className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-6 px-6">
                <div className="flex items-center gap-10">
                    <Link href={home()} className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-[10px] bg-volt text-ink">
                            <BoltIcon className="size-4.5" />
                        </span>
                        <span className="font-display text-xl tracking-wide">
                            IRONHAUS
                        </span>
                    </Link>
                    <nav className="hidden items-center gap-7 text-sm md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className={
                                    link.current
                                        ? 'font-semibold text-body'
                                        : 'text-ash transition-colors hover:text-body'
                                }
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <label className="relative hidden sm:block">
                        <SearchIcon className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ash" />
                        <input
                            type="search"
                            value={query}
                            onChange={(event) =>
                                onQueryChange(event.target.value)
                            }
                            placeholder="Search classes"
                            aria-label="Search classes"
                            className="w-60 rounded-xl border border-line bg-surface py-2.5 pr-4 pl-10 text-sm outline-none placeholder:text-ash focus:border-volt"
                        />
                    </label>
                    <Link
                        href={dashboard()}
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-elevated text-sm font-semibold text-ash"
                    >
                        {getInitials(auth.user.name)}
                    </Link>
                </div>
            </div>
        </header>
    );
}
