import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { Plan } from './data';
import { CheckIcon } from './icons';
import type { Href } from './types';

export default function PlanCard({ plan, href }: { plan: Plan; href: Href }) {
    return (
        <article
            className={cn(
                'rounded-2xl p-7',
                plan.featured
                    ? 'relative bg-volt lg:-my-4 lg:py-11'
                    : 'border border-line bg-surface',
            )}
        >
            {plan.featured && (
                <span className="absolute top-7 right-7 rounded-full bg-ink px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-volt uppercase">
                    Popular
                </span>
            )}
            <h3 className="text-[15px] font-semibold">{plan.name}</h3>
            <p className="mt-5 flex items-baseline gap-1.5">
                <span className="font-display text-[52px] leading-none">
                    {plan.price}
                </span>
                <span
                    className={cn(
                        'text-sm',
                        plan.featured ? 'text-ink/70' : 'text-ash',
                    )}
                >
                    /month
                </span>
            </p>
            <ul className="mt-7 space-y-3.5 text-[15px]">
                {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                        <CheckIcon
                            className={cn(
                                'size-4 shrink-0',
                                !plan.featured && 'text-volt',
                            )}
                        />
                        {feature}
                    </li>
                ))}
            </ul>
            <Link
                href={href}
                className={cn(
                    'mt-8 block rounded-xl py-3 text-center text-[15px] font-semibold',
                    plan.featured
                        ? 'bg-ink text-volt transition-opacity hover:opacity-90'
                        : 'bg-elevated text-body transition-colors hover:bg-line',
                )}
            >
                Choose {plan.name}
            </Link>
        </article>
    );
}
