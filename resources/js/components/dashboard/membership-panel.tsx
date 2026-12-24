import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import { styles } from './data';

type Membership = {
    plan: string;
    renews: string;
    detail: string;
};

export default function MembershipPanel({
    membership,
}: {
    membership: Membership | null;
}) {
    if (membership === null) {
        return null;
    }

    return (
        <section className={`p-5 ${styles.card}`}>
            <div className="flex items-center justify-between">
                <h2 className={styles.panelTitle}>Membership</h2>
                <span className="rounded-full bg-volt px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] text-ink uppercase">
                    {membership.plan}
                </span>
            </div>
            <p className="mt-4 font-display text-[26px] leading-none">
                {membership.renews}
            </p>
            <p className="mt-2 text-[13px] text-ash">{membership.detail}</p>
            <Link
                href={`${home.url()}#membership`}
                className="mt-5 block rounded-xl border border-line py-2.5 text-center text-sm font-semibold transition-colors hover:bg-elevated"
            >
                Manage Plan
            </Link>
        </section>
    );
}
