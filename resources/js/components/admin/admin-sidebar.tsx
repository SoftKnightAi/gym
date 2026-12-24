import { Link, usePage } from '@inertiajs/react';
import type { ComponentType } from 'react';
import { BoltIcon, type IconProps } from '@/components/landing/icons';
import type { Href } from '@/components/landing/types';
import { useInitials } from '@/hooks/use-initials';
import { admin, booking, dashboard, home } from '@/routes';
import { edit as editProfile } from '@/routes/profile';
import {
    ClassesIcon,
    ClockIcon,
    LayoutIcon,
    MembersIcon,
    ReportsIcon,
    SettingsIcon,
    WrenchIcon,
} from './icons';

const navItems: {
    label: string;
    href: Href;
    icon: ComponentType<IconProps>;
    current?: boolean;
}[] = [
    { label: 'Overview', href: dashboard(), icon: LayoutIcon },
    { label: 'Members', href: admin(), icon: MembersIcon, current: true },
    { label: 'Classes', href: booking(), icon: ClassesIcon },
    { label: 'Schedule', href: booking(), icon: ClockIcon },
    { label: 'Equipment', href: admin(), icon: WrenchIcon },
    { label: 'Reports', href: admin(), icon: ReportsIcon },
    { label: 'Settings', href: editProfile(), icon: SettingsIcon },
];

export default function AdminSidebar() {
    const { auth } = usePage().props;
    const getInitials = useInitials();

    return (
        <aside className="sticky top-0 hidden h-screen w-[240px] shrink-0 flex-col border-r border-line bg-surface p-4 lg:flex">
            <Link href={home()} className="flex items-center gap-2.5 px-1 py-2">
                <span className="flex size-8 items-center justify-center rounded-[10px] bg-volt text-ink">
                    <BoltIcon className="size-4.5" />
                </span>
                <span className="font-display text-xl tracking-wide">
                    IRONHAUS
                </span>
            </Link>
            <nav className="mt-6 flex flex-col gap-1 text-sm">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            aria-current={item.current ? 'page' : undefined}
                            className={
                                item.current
                                    ? 'flex items-center gap-3 rounded-xl bg-volt px-3 py-2.5 font-semibold text-ink'
                                    : 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-ash transition-colors hover:bg-elevated hover:text-body'
                            }
                        >
                            <Icon className="size-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
            <div className="mt-auto flex items-center gap-3 rounded-xl bg-elevated p-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-volt text-xs font-bold text-ink">
                    {getInitials(auth.user.name)}
                </span>
                <span>
                    <span className="block text-sm font-semibold">
                        {auth.user.name}
                    </span>
                    <span className="block text-xs text-ash">Admin</span>
                </span>
            </div>
        </aside>
    );
}
