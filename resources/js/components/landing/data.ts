export type ProgramIcon = 'dumbbell' | 'flame' | 'pulse' | 'heart';

export type SocialIcon = 'instagram' | 'facebook' | 'twitter';

export type NavLink = { label: string; href: string };

export type Program = {
    title: string;
    level: string;
    sessions: string;
    icon: ProgramIcon;
};

export type Plan = {
    name: string;
    price: string;
    featured: boolean;
    features: string[];
};

export type Stat = { value: string; label: string };

export type Trainer = { name: string; role: string };

export type Testimonial = { quote: string; name: string; meta: string };

export const description =
    'Elite coaching, world-class equipment and a community that shows up. Start training with a free 7-day trial — no card required.';

export const navLinks: NavLink[] = [
    { label: 'Classes', href: '#programs' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Membership', href: '#membership' },
    { label: 'Contact', href: '#footer' },
];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
    {
        heading: 'Programs',
        links: [
            { label: 'Strength', href: '#programs' },
            { label: 'HIIT', href: '#programs' },
            { label: 'Olympic', href: '#programs' },
            { label: 'Recovery', href: '#programs' },
        ],
    },
    {
        heading: 'Company',
        links: [
            { label: 'About', href: '#' },
            { label: 'Trainers', href: '#trainers' },
            { label: 'Careers', href: '#' },
            { label: 'Blog', href: '#' },
        ],
    },
];

export const contactLinks = {
    email: 'hello@ironhaus.fit',
    phone: '+1 (555) 018-2245',
    address: '88 Iron St, Downtown',
};

export const socials: { label: string; icon: SocialIcon }[] = [
    { label: 'Instagram', icon: 'instagram' },
    { label: 'Facebook', icon: 'facebook' },
    { label: 'Twitter', icon: 'twitter' },
];

export const styles = {
    section: 'mx-auto max-w-[1200px] px-6 py-16',
    card: 'rounded-2xl border border-line bg-surface',
    mutedLink: 'text-ash transition-colors hover:text-body',
    textLink:
        'inline-flex items-center gap-2 text-sm font-medium text-ash transition-colors hover:text-body',
    eyebrow: 'text-xs font-semibold uppercase tracking-[0.2em] text-volt',
    title: 'font-display text-[clamp(32px,4vw,46px)] leading-none',
    solidButton:
        'inline-flex items-center gap-2 rounded-2xl bg-volt px-6 py-3.5 font-semibold text-ink transition-opacity hover:opacity-90',
    outlineButton:
        'inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-6 py-3.5 font-semibold text-body transition-colors hover:bg-elevated',
    inverseButton:
        'inline-flex items-center gap-2 rounded-2xl bg-ink px-6 py-3.5 font-semibold text-volt transition-opacity hover:opacity-90',
};
