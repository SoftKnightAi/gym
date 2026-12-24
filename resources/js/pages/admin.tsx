import { Head } from '@inertiajs/react';
import AdminSidebar from '@/components/admin/admin-sidebar';
import AttentionPanel from '@/components/admin/attention-panel';
import KpiGrid from '@/components/admin/kpi-grid';
import MembersTable from '@/components/admin/members-table';
import MembersToolbar from '@/components/admin/members-toolbar';
import { description, members } from '@/components/admin/data';
import RevenuePanel from '@/components/admin/revenue-panel';
import { useMemo, useState } from 'react';

export default function Admin() {
    const [query, setQuery] = useState('');

    const visibleMembers = useMemo(() => {
        const needle = query.trim().toLowerCase();

        if (!needle) {
            return members;
        }

        return members.filter((member) =>
            `${member.name} ${member.email} ${member.plan}`
                .toLowerCase()
                .includes(needle),
        );
    }, [query]);

    return (
        <>
            <Head title="Members">
                <meta name="description" content={description} />
            </Head>

            <div className="flex min-h-screen bg-page font-inter text-body antialiased">
                <AdminSidebar />

                <main className="min-w-0 flex-1 px-6 py-8 lg:px-10">
                    <MembersToolbar query={query} onQueryChange={setQuery} />
                    <KpiGrid />

                    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                        <MembersTable members={visibleMembers} query={query} />
                        <aside className="space-y-6">
                            <RevenuePanel />
                            <AttentionPanel />
                        </aside>
                    </div>
                </main>
            </div>
        </>
    );
}
