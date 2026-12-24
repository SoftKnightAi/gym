import { Link } from '@inertiajs/react';
import type { ComponentType } from 'react';
import type { IconProps } from '@/components/landing/icons';
import type { Href } from '@/components/landing/types';
import { booking, dashboard } from '@/routes';
import { styles } from './data';
import { CalendarIcon, CheckInIcon, HistoryIcon, TrophyIcon } from './icons';

type QuickAction = {
    id: string;
    label: string;
    href: Href;
    icon: ComponentType<IconProps>;
};

export default function QuickActions() {
    const actions: QuickAction[] = [
        { id: 'book', label: 'Book', href: booking(), icon: CalendarIcon },
        {
            id: 'check-in',
            label: 'Check In',
            href: booking(),
            icon: CheckInIcon,
        },
        {
            id: 'history',
            label: 'History',
            href: dashboard(),
            icon: HistoryIcon,
        },
        { id: 'badges', label: 'Badges', href: dashboard(), icon: TrophyIcon },
    ];

    return (
        <section className={`p-5 ${styles.card}`}>
            <h2 className={styles.panelTitle}>Quick Actions</h2>
            <div className="mt-5 flex items-start justify-between">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <Link
                            key={action.id}
                            href={action.href}
                            className="group flex w-16 flex-col items-center gap-2"
                        >
                            <span className="flex size-11 items-center justify-center rounded-xl bg-elevated text-volt transition-colors group-hover:bg-volt group-hover:text-ink">
                                <Icon className="size-4.5" />
                            </span>
                            <span className="text-xs text-ash">
                                {action.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
