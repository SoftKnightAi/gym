import { usePage } from '@inertiajs/react';
import { useMemberClock } from '@/hooks/use-member-clock';

export default function DashboardIntro() {
    const { auth } = usePage().props;
    const { greeting, dateLabel } = useMemberClock();
    const firstName = auth.user.name.trim().split(/\s+/u)[0];

    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
                <h1 className="font-display text-[clamp(34px,4.5vw,46px)] leading-none">
                    {greeting}, {firstName}
                </h1>
                <p className="mt-3 text-[15px] text-ash">
                    You are 1 workout away from your weekly goal.
                </p>
            </div>
            <p className="text-sm text-ash">{dateLabel}</p>
        </div>
    );
}
