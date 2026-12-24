import type { ComponentType } from 'react';
import { PulseIcon, type IconProps } from '@/components/landing/icons';
import {
    ChurnIcon,
    ClockIcon,
    MembersIcon,
    NewMembersIcon,
    UpgradeIcon,
    WrenchIcon,
} from './icons';

export type MemberStatus = 'active' | 'trial' | 'expired';

export type Kpi = {
    id: string;
    label: string;
    value: string;
    delta: string;
    icon: ComponentType<IconProps>;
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
    icon: ComponentType<IconProps>;
};

export const description =
    'Admin dashboard for managing Ironhaus gym members, plans, classes, equipment and reports.';

export const kpis: Kpi[] = [
    {
        id: 'total-members',
        label: 'Total members',
        value: '1,284',
        delta: '+96 new',
        icon: MembersIcon,
    },
    {
        id: 'active-now',
        label: 'Active now',
        value: '1,102',
        delta: '85.8%',
        icon: PulseIcon,
    },
    {
        id: 'new-this-month',
        label: 'New this month',
        value: '96',
        delta: '+12%',
        icon: NewMembersIcon,
    },
    {
        id: 'churn',
        label: 'Churn',
        value: '2.1%',
        delta: '-0.4%',
        icon: ChurnIcon,
    },
];

export const members: Member[] = [
    {
        id: 'hesham-fawzy',
        name: 'Hesham Fawzy',
        email: 'hesham@ironhaus.fit',
        plan: 'Pro',
        status: 'active',
        joined: 'Jan 2024',
        lastVisit: 'Today',
    },
    {
        id: 'amara-tunde',
        name: 'Amara Tunde',
        email: 'amara.t@mail.com',
        plan: 'Elite',
        status: 'active',
        joined: 'Mar 2024',
        lastVisit: 'Yesterday',
    },
    {
        id: 'leo-martins',
        name: 'Leo Martins',
        email: 'leo.m@mail.com',
        plan: 'Starter',
        status: 'trial',
        joined: 'Dec 2026',
        lastVisit: '2 days ago',
    },
    {
        id: 'jordan-pike',
        name: 'Jordan Pike',
        email: 'j.pike@mail.com',
        plan: 'Pro',
        status: 'expired',
        joined: 'Aug 2023',
        lastVisit: '34 days ago',
    },
    {
        id: 'sofia-reyes',
        name: 'Sofia Reyes',
        email: 'sofia.r@mail.com',
        plan: 'Elite',
        status: 'active',
        joined: 'Jun 2024',
        lastVisit: 'Today',
    },
];

export const revenue = {
    total: '$48,290',
    change: '+18%',
    bars: [40, 55, 48, 68, 60, 78, 100],
};

export const attentionItems: AttentionItem[] = [
    {
        id: 'trials',
        label: '8 trials expiring this week',
        icon: ClockIcon,
    },
    {
        id: 'service',
        label: '2 machines flagged for service',
        icon: WrenchIcon,
    },
    { id: 'lapsed', label: '3 memberships lapsed', icon: UpgradeIcon },
];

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
