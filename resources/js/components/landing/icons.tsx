import type { ReactNode } from 'react';

export type IconProps = {
    className?: string;
};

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

export function BoltIcon({ className }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
        >
            <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z" />
        </svg>
    );
}

export function LocationIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
        </Outline>
    );
}

export function PlayIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="m6 3 14 9-14 9V3Z" />
        </Outline>
    );
}

export function ArrowRightIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </Outline>
    );
}

export function ArrowUpRightIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
        </Outline>
    );
}

export function CheckIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M20 6 9 17l-5-5" />
        </Outline>
    );
}

export function StarIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z" />
        </Outline>
    );
}

export function DumbbellIcon({
    className,
    strokeWidth,
}: IconProps & { strokeWidth?: number }) {
    return (
        <Outline className={className} strokeWidth={strokeWidth}>
            <path d="M14.4 14.4 9.6 9.6" />
            <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829Z" />
            <path d="m21.5 21.5-1.4-1.4" />
            <path d="M3.9 3.9 2.5 2.5" />
            <path d="M6.404 12.798a2 2 0 1 1-2.829-2.829l-1.767 1.768A2 2 0 1 1 .979 8.908l6.364-6.364a2 2 0 1 1 2.828 2.829l1.768-1.768a2 2 0 1 1 2.828 2.828Z" />
        </Outline>
    );
}

export function FlameIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
        </Outline>
    );
}

export function PulseIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M3 12h4l3 8 4-16 3 8h4" />
        </Outline>
    );
}

export function HeartIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </Outline>
    );
}

export function InstagramIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <rect width="20" height="20" x="2" y="2" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" />
        </Outline>
    );
}

export function FacebookIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
        </Outline>
    );
}

export function TwitterIcon({ className }: IconProps) {
    return (
        <Outline className={className}>
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2Z" />
        </Outline>
    );
}
