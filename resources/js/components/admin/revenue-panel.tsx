import { styles, type Revenue } from './data';

export default function RevenuePanel({ revenue }: { revenue: Revenue }) {
    return (
        <section className={`p-5 ${styles.card}`}>
            <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">Revenue</h2>
                <span className="text-[13px] font-medium text-volt">
                    {revenue.change}
                </span>
            </div>
            <p className="mt-3 font-display text-[36px] leading-none">
                {revenue.total}
            </p>
            <div
                role="img"
                aria-label="Monthly revenue trending up"
                className="mt-6 flex h-24 items-end gap-2"
            >
                {revenue.bars.map((height, index) => (
                    <div
                        key={index}
                        className={`flex-1 rounded-t-md ${
                            index === revenue.bars.length - 1
                                ? 'bg-volt'
                                : 'bg-elevated'
                        }`}
                        style={{ height: `${height}%` }}
                    />
                ))}
            </div>
        </section>
    );
}
