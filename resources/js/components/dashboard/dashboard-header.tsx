import { Link, usePage } from '@inertiajs/react';
import { BoltIcon } from '@/components/landing/icons';
import type { Href } from '@/components/landing/types';
import { useInitials } from '@/hooks/use-initials';
import { booking, dashboard, home } from '@/routes';
import { CheckInIcon } from './icons';
import { styles } from './data';

const navLinks: { label: string; href: Href; current?: boolean }[] = [
    { label: 'Overview', href: dashboard(), current: true },
    { label: 'Book', href: booking() },
    { label: 'Schedule', href: booking() },
    { label: 'Progress', href: dashboard() },
];

export default function DashboardHeader() {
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
                    <Link href={booking()} className={styles.quietButton}>
                        <CheckInIcon className="size-4" />
                        Check In
                    </Link>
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
