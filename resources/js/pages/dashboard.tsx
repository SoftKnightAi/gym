import { Head, usePage } from '@inertiajs/react';
import DashboardHeader from '@/components/dashboard/dashboard-header';
import {
    type ActivityDay,
    description,
    type Goal,
    type Kpi,
    type Workout,
} from '@/components/dashboard/data';
import DashboardIntro from '@/components/dashboard/dashboard-intro';
import GoalsPanel from '@/components/dashboard/goals-panel';
import KpiGrid from '@/components/dashboard/kpi-grid';
import MembershipPanel from '@/components/dashboard/membership-panel';
import NextSessionCard from '@/components/dashboard/next-session-card';
import QuickActions from '@/components/dashboard/quick-actions';
import RecentWorkouts from '@/components/dashboard/recent-workouts';
import WeeklyActivity from '@/components/dashboard/weekly-activity';

type DashboardProps = {
    kpis: Kpi[];
    activity: ActivityDay[];
    peakMinutes: number;
    nextSession: { eyebrow: string; title: string; detail: string } | null;
    workouts: Workout[];
    membership: { plan: string; renews: string; detail: string } | null;
    goals: Goal[];
};

export default function Dashboard() {
    const { kpis, activity, peakMinutes, nextSession, workouts, membership, goals } =
        usePage<DashboardProps>().props;

    return (
        <>
            <Head title="Dashboard">
                <meta name="description" content={description} />
            </Head>

            <div className="min-h-screen bg-page font-inter text-body antialiased">
                <DashboardHeader />

                <main className="mx-auto max-w-[1200px] px-6 py-10">
                    <DashboardIntro />
                    <KpiGrid kpis={kpis} />

                    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
                        <div className="space-y-6">
                            <NextSessionCard nextSession={nextSession} />
                            <WeeklyActivity
                                activity={activity}
                                peakMinutes={peakMinutes}
                            />
                            <RecentWorkouts workouts={workouts} />
                        </div>
                        <aside className="space-y-6">
                            <MembershipPanel membership={membership} />
                            <GoalsPanel goals={goals} />
                            <QuickActions />
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}
