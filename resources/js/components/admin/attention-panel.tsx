import { attentionIcons, styles, type AttentionItem } from './data';

export default function AttentionPanel({
    items,
}: {
    items: AttentionItem[];
}) {
    return (
        <section className={`p-5 ${styles.card}`}>
            <h2 className="text-[15px] font-semibold">Needs Attention</h2>
            <ul className="mt-5 space-y-4 text-sm">
                {items.map((item) => {
                    const Icon = attentionIcons[item.icon];

                    return (
                        <li key={item.id} className="flex items-center gap-3">
                            <Icon className="size-4.5 shrink-0 text-volt" />
                            <span className="text-ash">{item.label}</span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
