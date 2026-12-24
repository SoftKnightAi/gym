import { SearchIcon } from '@/components/booking/icons';
import { PlusIcon } from './icons';
import { styles } from './data';

export default function MembersToolbar({
    query,
    onQueryChange,
    onAddMember,
}: {
    query: string;
    onQueryChange: (query: string) => void;
    onAddMember: () => void;
}) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
                <h1 className="font-display text-[clamp(34px,4.5vw,46px)] leading-none">
                    Members
                </h1>
                <p className="mt-3 text-[15px] text-ash">
                    Manage your gym membership base
                </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <label className="relative">
                    <SearchIcon className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ash" />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => onQueryChange(event.target.value)}
                        placeholder="Search members"
                        aria-label="Search members"
                        className="w-56 rounded-xl border border-line bg-surface py-2.5 pr-4 pl-10 text-sm outline-none placeholder:text-ash focus:border-volt"
                    />
                </label>
                <button
                    type="button"
                    onClick={onAddMember}
                    className={styles.primaryButton}
                >
                    <PlusIcon className="size-4" />
                    Add Member
                </button>
            </div>
        </div>
    );
}
