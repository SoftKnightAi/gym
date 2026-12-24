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
    icon: string;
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

export const kpiIcons: Record<string, ComponentType<IconProps>> = {
    dumbbell: DumbbellIcon,
    flame: FlameIcon,
    clock: ClockIcon,
    pulse: PulseIcon,
};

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
