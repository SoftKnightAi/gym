import { useInitials } from '@/hooks/use-initials';
import type { Member } from './data';
import { statusStyles, styles } from './data';
import { RowActionsIcon } from './icons';

const columns = ['Member', 'Plan', 'Status', 'Joined', 'Last visit'];

export default function MembersTable({
    members,
    query,
}: {
    members: Member[];
    query: string;
}) {
    const getInitials = useInitials();

    return (
        <section className={`overflow-hidden ${styles.card}`}>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                        <tr className="bg-elevated text-xs font-semibold tracking-[0.14em] text-ash uppercase">
                            {columns.map((column) => (
                                <th
                                    key={column}
                                    className={
                                        column === 'Member'
                                            ? 'px-6 py-4 font-semibold'
                                            : 'px-4 py-4 font-semibold'
                                    }
                                >
                                    {column}
                                </th>
                            ))}
                            <th className="px-6 py-4">
                                <span className="sr-only">Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((member) => {
                            const status = statusStyles[member.status];

                            return (
                                <tr
                                    key={member.id}
                                    className="border-t border-line"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-9 items-center justify-center rounded-full bg-elevated text-xs font-semibold text-ash">
                                                {getInitials(member.name)}
                                            </span>
                                            <span>
                                                <span className="block font-semibold">
                                                    {member.name}
                                                </span>
                                                <span className="block text-[13px] text-ash">
                                                    {member.email}
                                                </span>
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">{member.plan}</td>
                                    <td className="px-4 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.badge}`}
                                        >
                                            <span
                                                className={`size-1.5 rounded-full ${status.dot}`}
                                            />
                                            {status.label}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-ash">
                                        {member.joined}
                                    </td>
                                    <td className="px-4 py-4 text-ash">
                                        {member.lastVisit}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            type="button"
                                            className={styles.quietButton}
                                            aria-label={`Actions for ${member.name}`}
                                        >
                                            <RowActionsIcon className="size-5" />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {members.length === 0 && (
                            <tr className="border-t border-line">
                                <td
                                    colSpan={columns.length + 1}
                                    className="px-6 py-10 text-center text-ash"
                                >
                                    {query
                                        ? `No members match “${query}”`
                                        : 'No members yet'}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
