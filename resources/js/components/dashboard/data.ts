import type { ComponentType } from 'react';
import {
    DumbbellIcon,
    FlameIcon,
    type IconProps,
    PulseIcon,
} from '@/components/landing/icons';
import { ClockIcon } from '@/components/admin/icons';

export type Kpi = {
    id: string;
    label: string;
    value: string;
    note: string;
    icon: ComponentType<IconProps>;
};

export type ActivityDay = {
    label: string;
    minutes: number;
};

export type Workout = {
    id: string;
    title: string;
    dayLabel: string;
    durationMinutes: number;
    metric: string;
};

export type Goal = {
    id: string;
    label: string;
    percent: number;
};

export const description =
    'Track your workouts, streak, weekly activity, goals and membership at Ironhaus Fitness.';

export const activity: ActivityDay[] = [
    { label: 'M', minutes: 33 },
    { label: 'T', minutes: 45 },
    { label: 'W', minutes: 24 },
    { label: 'T', minutes: 60 },
    { label: 'F', minutes: 39 },
    { label: 'S', minutes: 15 },
    { label: 'S', minutes: 24 },
];

const activeMinutes = activity.reduce((total, day) => total + day.minutes, 0);

export const kpis: Kpi[] = [
    {
        id: 'workouts',
        label: 'Workouts',
        value: '5',
        note: '+2 vs last wk',
        icon: DumbbellIcon,
    },
    {
        id: 'streak',
        label: 'Streak',
        value: '12',
        note: 'days',
        icon: FlameIcon,
    },
    {
        id: 'active-min',
        label: 'Active min',
        value: String(activeMinutes),
        note: 'this week',
        icon: ClockIcon,
    },
    {
        id: 'calories',
        label: 'Calories',
        value: '3.2k',
        note: 'burned',
        icon: PulseIcon,
    },
];

export const peakMinutes = Math.max(...activity.map((day) => day.minutes));

export const nextSession = {
    eyebrow: 'Next session · Today 17:30',
    title: 'Power Hour',
    detail: 'with Marcus Vale · 45 min · Level 2',
};

export const workouts: Workout[] = [
    {
        id: 'upper-power',
        title: 'Upper Power',
        dayLabel: 'Mon · Dec 22',
        durationMinutes: 55,
        metric: '8,420 kg',
    },
    {
        id: 'hiit-circuit',
        title: 'HIIT Circuit',
        dayLabel: 'Sat · Dec 20',
        durationMinutes: 30,
        metric: '410 kcal',
    },
    {
        id: 'deadlift-pr',
        title: 'Deadlift PR',
        dayLabel: 'Thu · Dec 18',
        durationMinutes: 48,
        metric: '180 kg',
    },
];

export const membership = {
    plan: 'Pro',
    renews: 'Renews Jan 15',
    detail: '$59 / month · Auto-renew on',
};

export const goals: Goal[] = [
    { id: 'strength', label: 'Strength', percent: 70 },
    { id: 'cardio', label: 'Cardio', percent: 45 },
    { id: 'mobility', label: 'Mobility', percent: 88 },
];

export const styles = {
    card: 'rounded-2xl border border-line bg-surface',
    panelTitle: 'text-[15px] font-semibold',
    kpiIcon:
        'flex size-8 items-center justify-center rounded-lg bg-elevated text-volt',
    kpiValue: 'mt-5 font-display text-[42px] leading-none',
    kpiNote: 'mt-3 text-[13px] text-volt',
    inverseButton:
        'inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-volt transition-opacity hover:opacity-90',
    quietButton:
        'inline-flex items-center gap-2 rounded-xl bg-volt px-4 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90',
};
