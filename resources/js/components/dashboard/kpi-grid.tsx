import { type Kpi, kpiIcons, styles } from './data';

export default function KpiGrid({ kpis }: { kpis: Kpi[] }) {
    return (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((kpi) => {
                const Icon = kpiIcons[kpi.icon];

                return (
                    <article key={kpi.id} className={`p-5 ${styles.card}`}>
                        <div className="flex items-center justify-between">
                            <h2 className="text-[13px] text-ash">
                                {kpi.label}
                            </h2>
                            <span className={styles.kpiIcon}>
                                {Icon && <Icon className="size-4" />}
                            </span>
                        </div>
                        <p className={styles.kpiValue}>{kpi.value}</p>
                        <p className={styles.kpiNote}>{kpi.note}</p>
                    </article>
                );
            })}
        </div>
    );
}
