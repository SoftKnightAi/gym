import { Head, usePage } from '@inertiajs/react';
import AdminSidebar from '@/components/admin/admin-sidebar';
import AttentionPanel from '@/components/admin/attention-panel';
import KpiGrid from '@/components/admin/kpi-grid';
import MembersTable from '@/components/admin/members-table';
import MembersToolbar from '@/components/admin/members-toolbar';
import {
    description,
    type AttentionItem,
    type Kpi,
    type Member,
    type Plan,
    type Revenue,
} from '@/components/admin/data';
import RevenuePanel from '@/components/admin/revenue-panel';
import AddMemberDialog from '@/components/admin/add-member-dialog';
import { useMemo, useState } from 'react';

type AdminProps = {
    kpis: Kpi[];
    members: Member[];
    plans: Plan[];
    revenue: Revenue;
    attentionItems: AttentionItem[];
};

export default function Admin() {
    const { kpis, members, plans, revenue, attentionItems } =
        usePage<AdminProps>().props;
    const [query, setQuery] = useState('');
    const [addMemberOpen, setAddMemberOpen] = useState(false);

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
    }, [query, members]);

    return (
        <>
            <Head title="Members">
                <meta name="description" content={description} />
            </Head>

            <div className="flex min-h-screen bg-page font-inter text-body antialiased">
                <AdminSidebar />

                <main className="min-w-0 flex-1 px-6 py-8 lg:px-10">
                    <MembersToolbar
                        query={query}
                        onQueryChange={setQuery}
                        onAddMember={() => setAddMemberOpen(true)}
                    />
                    <KpiGrid kpis={kpis} />

                    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                        <MembersTable members={visibleMembers} query={query} />
                        <aside className="space-y-6">
                            <RevenuePanel revenue={revenue} />
                            <AttentionPanel items={attentionItems} />
                        </aside>
                    </div>

                    <AddMemberDialog
                        open={addMemberOpen}
                        onOpenChange={setAddMemberOpen}
                        plans={plans}
                    />
                </main>
            </div>
        </>
    );
}
