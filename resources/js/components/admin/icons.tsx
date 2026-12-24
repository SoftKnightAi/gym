import type { ReactNode } from 'react';
import type { IconProps } from '@/components/landing/icons';

function Outline({
    className,
    strokeWidth = 2,
    children,
}: IconProps & { strokeWidth?: number; children: ReactNode }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {children}
        </svg>
    );
}

export function LayoutIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <rect width="7" height="9" x="3" y="3" rx="1" />
            <rect width="7" height="5" x="14" y="3" rx="1" />
            <rect width="7" height="9" x="14" y="12" rx="1" />
            <rect width="7" height="5" x="3" y="16" rx="1" />
        </Outline>
    );
}

export function MembersIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </Outline>
    );
}

export function NewMembersIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M19 8v6" />
            <path d="M22 11h-6" />
        </Outline>
    );
}

export function ClassesIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M4 4h16v16H4z" />
            <path d="M4 10h16" />
            <path d="M10 4v16" />
        </Outline>
    );
}

export function ClockIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
        </Outline>
    );
}

export function WrenchIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </Outline>
    );
}

export function ReportsIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M3 3v16a2 2 0 0 0 2 2h16" />
            <path d="M7 16v-5" />
            <path d="M12 16V8" />
            <path d="M17 16v-3" />
        </Outline>
    );
}

export function SettingsIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z" />
            <circle cx="12" cy="12" r="3" />
        </Outline>
    );
}

export function ChurnIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="m22 17-8.5-8.5-5 5L2 7" />
            <path d="M16 17h6v-6" />
        </Outline>
    );
}

export function UpgradeIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="m17 8 5 5" />
            <path d="m22 8-5 5" />
        </Outline>
    );
}

export function PlusIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </Outline>
    );
}

export function RowActionsIcon({ className }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
        >
            <circle cx="5" cy="12" r="1.6" />
            <circle cx="12" cy="12" r="1.6" />
            <circle cx="19" cy="12" r="1.6" />
        </svg>
    );
}
