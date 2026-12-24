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

export function SearchIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
        </Outline>
    );
}

export function CoachIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </Outline>
    );
}

export function BoxingIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12h8" />
        </Outline>
    );
}
