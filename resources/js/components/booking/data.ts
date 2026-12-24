import type { ComponentType } from 'react';
import {
    DumbbellIcon,
    FlameIcon,
    HeartIcon,
    type IconProps,
    PulseIcon,
} from '@/components/landing/icons';
import { BoxingIcon } from './icons';

export type CategoryKey =
    | 'strength'
    | 'hiit'
    | 'olympic'
    | 'recovery'
    | 'boxing';

export type TimeBand = 'morning' | 'midday' | 'evening';

export type Category = {
    key: CategoryKey;
    label: string;
    weeklySessions: number;
    icon: ComponentType<IconProps>;
};

export type ClassSession = {
    id: string;
    startsAt: string;
    durationMinutes: number;
    title: string;
    coach: string;
    level: string;
    category: CategoryKey;
    timeBand: TimeBand;
    spotsLeft: number;
    capacity: number;
};

export type BookingDay = {
    key: string;
    weekday: string;
    longWeekday: string;
    monthDay: string;
    sessions: number;
    hideOnSmallScreens?: boolean;
};

export type UpcomingBooking = {
    id: string;
    when: string;
    title: string;
    coach: string;
};

export const description =
    "Browse and book today's classes at Ironhaus Fitness — strength, HIIT, Olympic lifting, recovery and boxing sessions.";

export const categories: Category[] = [
    {
        key: 'strength',
        label: 'Strength',
        weeklySessions: 18,
        icon: DumbbellIcon,
    },
    { key: 'hiit', label: 'HIIT', weeklySessions: 24, icon: FlameIcon },
    { key: 'olympic', label: 'Olympic', weeklySessions: 12, icon: PulseIcon },
    { key: 'recovery', label: 'Recovery', weeklySessions: 10, icon: HeartIcon },
    { key: 'boxing', label: 'Boxing', weeklySessions: 8, icon: BoxingIcon },
];

export const levels = ['Beginner', 'Intermediate', 'Advanced'] as const;

export const timeBands: { key: TimeBand; label: string }[] = [
    { key: 'morning', label: 'Morning' },
    { key: 'midday', label: 'Midday' },
    { key: 'evening', label: 'Evening' },
];

export const styles = {
    card: 'rounded-2xl border border-line bg-surface',
    panelHeading: 'text-xs font-semibold uppercase tracking-[0.18em] text-ash',
    chip: 'rounded-full bg-elevated px-3.5 py-1.5 text-sm transition-colors hover:bg-line',
    chipActive:
        'rounded-full bg-ink px-3.5 py-1.5 text-sm text-volt transition-colors hover:bg-ink',
    levelTag: 'rounded-md bg-elevated px-2 py-0.5 text-xs',
    bookButton:
        'rounded-xl bg-volt px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90',
    waitlistButton:
        'rounded-xl bg-elevated px-5 py-2.5 text-sm font-semibold text-ash transition-colors hover:bg-line',
};
