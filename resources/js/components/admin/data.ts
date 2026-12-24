import type { ComponentType } from 'react';
import { PulseIcon, type IconProps } from '@/components/landing/icons';
import {
    ChurnIcon,
    ClockIcon,
    MembersIcon,
    NewMembersIcon,
    UpgradeIcon,
} from './icons';

export type MemberStatus = 'active' | 'trial' | 'expired';

export type Kpi = {
    id: string;
    label: string;
    value: string;
    delta: string;
    icon: string;
};

export type Member = {
    id: string;
    name: string;
    email: string;
    plan: string;
    status: MemberStatus;
    joined: string;
    lastVisit: string;
};

export type AttentionItem = {
    id: string;
    label: string;
    icon: string;
};

export type Revenue = {
    total: string;
    change: string;
    bars: number[];
};

export type Plan = {
    id: string;
    name: string;
    slug: string;
    price: number;
    currency: string;
};

export const description =
    'Admin dashboard for managing Ironhaus gym members, plans, classes, equipment and reports.';

export const kpiIcons: Record<string, ComponentType<IconProps>> = {
    members: MembersIcon,
    pulse: PulseIcon,
    new: NewMembersIcon,
    churn: ChurnIcon,
};

export const attentionIcons: Record<string, ComponentType<IconProps>> = {
    clock: ClockIcon,
    upgrade: UpgradeIcon,
};

export const statusStyles: Record<
    MemberStatus,
    { label: string; badge: string; dot: string }
> = {
    active: { label: 'Active', badge: 'bg-volt/30', dot: 'bg-volt' },
    trial: {
        label: 'Trial',
        badge: 'bg-[#E3EAFB] text-[#4B6FA8]',
        dot: 'bg-[#4B6FA8]',
    },
    expired: {
        label: 'Expired',
        badge: 'bg-[#FBE3E3] text-[#C04545]',
        dot: 'bg-[#C04545]',
    },
};

export const styles = {
    card: 'rounded-2xl border border-line bg-surface',
    kpiIcon:
        'flex size-8 items-center justify-center rounded-lg bg-elevated text-volt',
    kpiValue: 'mt-4 font-display text-[34px] leading-none',
    kpiDelta: 'mt-3 text-[13px] text-volt',
    primaryButton:
        'inline-flex items-center gap-2 rounded-xl bg-volt px-4 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90',
    quietButton: 'text-ash transition-colors hover:text-body',
};
