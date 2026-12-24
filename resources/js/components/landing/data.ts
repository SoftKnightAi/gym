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

export const fontsUrl =
    'https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap';

export const description =
    'Elite coaching, world-class equipment and a community that shows up. Start training with a free 7-day trial — no card required.';

export const navLinks: NavLink[] = [
    { label: 'Classes', href: '#programs' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Membership', href: '#membership' },
    { label: 'Contact', href: '#footer' },
];

export const stats = [
    { value: '12K+', label: 'Active members' },
    { value: '80+', label: 'Classes / week' },
    { value: '25', label: 'Elite coaches' },
];

export const programs: Program[] = [
    {
        title: 'Strength Lab',
        level: 'Advanced',
        sessions: '18 / wk',
        icon: 'dumbbell',
    },
    {
        title: 'HIIT Burn',
        level: 'All levels',
        sessions: '24 / wk',
        icon: 'flame',
    },
    {
        title: 'Olympic Lifting',
        level: 'Intermediate',
        sessions: '12 / wk',
        icon: 'pulse',
    },
    {
        title: 'Recovery',
        level: 'Beginner',
        sessions: '10 / wk',
        icon: 'heart',
    },
];

export const trainers = [
    { name: 'Marcus Vale', role: 'Head Strength Coach' },
    { name: 'Elena Cruz', role: 'HIIT & Conditioning' },
    { name: 'Dev Okafor', role: 'Olympic Lifting' },
    { name: 'Sara Kim', role: 'Mobility & Yoga' },
];

export const plans: Plan[] = [
    {
        name: 'Starter',
        price: '$29',
        featured: false,
        features: [
            'Full gym access',
            '2 classes / week',
            'Locker rooms',
            'App tracking',
        ],
    },
    {
        name: 'Pro',
        price: '$59',
        featured: true,
        features: [
            'Everything in Starter',
            'Unlimited classes',
            '1 PT session / mo',
            'Body comp scans',
            '2 guest passes',
        ],
    },
    {
        name: 'Elite',
        price: '$99',
        featured: false,
        features: [
            'Everything in Pro',
            '4 PT sessions / mo',
            'Recovery suite',
            'Nutrition plan',
            'Priority booking',
        ],
    },
];

export const testimonials = [
    {
        quote: 'Dropped 12kg and hit a deadlift PR in six months. The coaches actually know your name.',
        name: 'Jordan P.',
        meta: 'Member · 2 yrs',
    },
    {
        quote: 'The class schedule fits around work perfectly and booking takes about ten seconds.',
        name: 'Amara T.',
        meta: 'Member · 1 yr',
    },
    {
        quote: 'Best equipment in the city. The 24/7 access changed my whole routine.',
        name: 'Leo M.',
        meta: 'Member · 3 yrs',
    },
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
