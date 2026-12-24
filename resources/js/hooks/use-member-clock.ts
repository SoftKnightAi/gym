import { useMemo } from 'react';

export type MemberClock = {
    greeting: string;
    dateLabel: string;
    todayIndex: number;
};

export function useMemberClock(): MemberClock {
    return useMemo(() => {
        const now = new Date();
        const hour = now.getHours();

        return {
            greeting:
                hour < 12
                    ? 'Good morning'
                    : hour < 18
                      ? 'Good afternoon'
                      : 'Good evening',
            dateLabel: new Intl.DateTimeFormat('en', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            }).format(now),
            todayIndex: (now.getDay() + 6) % 7,
        };
    }, []);
}
