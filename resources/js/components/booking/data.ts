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

export const days: BookingDay[] = [
    {
        key: '22',
        weekday: 'Mon',
        longWeekday: 'Monday',
        monthDay: 'Dec 22',
        sessions: 18,
    },
    {
        key: '23',
        weekday: 'Tue',
        longWeekday: 'Tuesday',
        monthDay: 'Dec 23',
        sessions: 16,
    },
    {
        key: '24',
        weekday: 'Wed',
        longWeekday: 'Wednesday',
        monthDay: 'Dec 24',
        sessions: 20,
    },
    {
        key: '25',
        weekday: 'Thu',
        longWeekday: 'Thursday',
        monthDay: 'Dec 25',
        sessions: 12,
    },
    {
        key: '26',
        weekday: 'Fri',
        longWeekday: 'Friday',
        monthDay: 'Dec 26',
        sessions: 22,
    },
    {
        key: '27',
        weekday: 'Sat',
        longWeekday: 'Saturday',
        monthDay: 'Dec 27',
        sessions: 14,
    },
    {
        key: '28',
        weekday: 'Sun',
        longWeekday: 'Sunday',
        monthDay: 'Dec 28',
        sessions: 9,
        hideOnSmallScreens: true,
    },
];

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

export const sessions: ClassSession[] = [
    {
        id: 'sunrise-strength',
        startsAt: '06:00',
        durationMinutes: 45,
        title: 'Sunrise Strength',
        coach: 'Marcus Vale',
        level: 'Intermediate',
        category: 'strength',
        timeBand: 'morning',
        spotsLeft: 6,
        capacity: 10,
    },
    {
        id: 'express-hiit-burn',
        startsAt: '07:30',
        durationMinutes: 30,
        title: 'Express HIIT Burn',
        coach: 'Elena Cruz',
        level: 'All levels',
        category: 'hiit',
        timeBand: 'morning',
        spotsLeft: 2,
        capacity: 10,
    },
    {
        id: 'olympic-lifting-club',
        startsAt: '12:00',
        durationMinutes: 60,
        title: 'Olympic Lifting Club',
        coach: 'Dev Okafor',
        level: 'Advanced',
        category: 'olympic',
        timeBand: 'midday',
        spotsLeft: 0,
        capacity: 10,
    },
    {
        id: 'power-hour',
        startsAt: '17:30',
        durationMinutes: 45,
        title: 'Power Hour',
        coach: 'Marcus Vale',
        level: 'Intermediate',
        category: 'boxing',
        timeBand: 'evening',
        spotsLeft: 11,
        capacity: 12,
    },
    {
        id: 'mobility-recovery',
        startsAt: '18:30',
        durationMinutes: 50,
        title: 'Mobility & Recovery',
        coach: 'Sara Kim',
        level: 'Beginner',
        category: 'recovery',
        timeBand: 'evening',
        spotsLeft: 8,
        capacity: 11,
    },
];

export const upcomingBookings: UpcomingBooking[] = [
    {
        id: 'sunrise-strength',
        when: 'Wed 24 · 06:00',
        title: 'Sunrise Strength',
        coach: 'Marcus Vale',
    },
    {
        id: 'mobility-recovery',
        when: 'Fri 26 · 18:30',
        title: 'Mobility & Recovery',
        coach: 'Sara Kim',
    },
];

export const streak = { days: 12, note: 'Book today to keep it alive.' };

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
