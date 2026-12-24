import type { CategoryKey, TimeBand } from './data';
import { categories, levels, styles, timeBands } from './data';

export default function ClassFilters({
    activeCategory,
    activeLevels,
    activeTimeBands,
    onCategoryToggle,
    onLevelToggle,
    onTimeBandToggle,
}: {
    activeCategory: CategoryKey | null;
    activeLevels: string[];
    activeTimeBands: TimeBand[];
    onCategoryToggle: (category: CategoryKey) => void;
    onLevelToggle: (level: string) => void;
    onTimeBandToggle: (band: TimeBand) => void;
}) {
    return (
        <aside className={`h-fit p-5 ${styles.card}`}>
            <h2 className={styles.panelHeading}>Category</h2>
            <ul className="mt-4 space-y-1">
                {categories.map((category) => {
                    const Icon = category.icon;
                    const active = category.key === activeCategory;

                    return (
                        <li key={category.key}>
                            <button
                                type="button"
                                onClick={() => onCategoryToggle(category.key)}
                                aria-pressed={active}
                                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-elevated ${
                                    active ? 'bg-elevated font-semibold' : ''
                                }`}
                            >
                                <Icon className="size-4 text-volt" />
                                <span className="flex-1 text-left">
                                    {category.label}
                                </span>
                                <span className="text-sm text-ash">
                                    {category.weeklySessions}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <hr className="my-5 border-line" />

            <h2 className={styles.panelHeading}>Level</h2>
            <div className="mt-4 flex flex-wrap gap-2">
                {levels.map((level) => (
                    <button
                        key={level}
                        type="button"
                        onClick={() => onLevelToggle(level)}
                        aria-pressed={activeLevels.includes(level)}
                        className={
                            activeLevels.includes(level)
                                ? styles.chipActive
                                : styles.chip
                        }
                    >
                        {level}
                    </button>
                ))}
            </div>

            <h2 className={`mt-6 ${styles.panelHeading}`}>Time</h2>
            <div className="mt-4 flex flex-wrap gap-2">
                {timeBands.map((band) => (
                    <button
                        key={band.key}
                        type="button"
                        onClick={() => onTimeBandToggle(band.key)}
                        aria-pressed={activeTimeBands.includes(band.key)}
                        className={
                            activeTimeBands.includes(band.key)
                                ? styles.chipActive
                                : styles.chip
                        }
                    >
                        {band.label}
                    </button>
                ))}
            </div>
        </aside>
    );
}
