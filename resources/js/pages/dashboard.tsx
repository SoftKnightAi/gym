import { Head } from '@inertiajs/react';
import DashboardHeader from '@/components/dashboard/dashboard-header';
import { description } from '@/components/dashboard/data';
import DashboardIntro from '@/components/dashboard/dashboard-intro';
import GoalsPanel from '@/components/dashboard/goals-panel';
import KpiGrid from '@/components/dashboard/kpi-grid';
import MembershipPanel from '@/components/dashboard/membership-panel';
import NextSessionCard from '@/components/dashboard/next-session-card';
import QuickActions from '@/components/dashboard/quick-actions';
import RecentWorkouts from '@/components/dashboard/recent-workouts';
import WeeklyActivity from '@/components/dashboard/weekly-activity';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard">
                <meta name="description" content={description} />
            </Head>

            <div className="min-h-screen bg-page font-inter text-body antialiased">
                <DashboardHeader />

                <main className="mx-auto max-w-[1200px] px-6 py-10">
                    <DashboardIntro />
                    <KpiGrid />

                    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
                        <div className="space-y-6">
                            <NextSessionCard />
                            <WeeklyActivity />
                            <RecentWorkouts />
                        </div>
                        <aside className="space-y-6">
                            <MembershipPanel />
                            <GoalsPanel />
                            <QuickActions />
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}
