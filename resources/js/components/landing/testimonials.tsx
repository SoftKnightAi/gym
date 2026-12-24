import { styles, type Testimonial } from './data';
import { StarIcon } from './icons';
import SectionHeading from './section-heading';

export default function Testimonials({
    testimonials,
}: {
    testimonials: Testimonial[];
}) {
    return (
        <section className={styles.section}>
            <SectionHeading
                eyebrow="Results"
                title="Real members, real progress"
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
                {testimonials.map((testimonial) => (
                    <figure
                        key={testimonial.name}
                        className={`p-6 ${styles.card}`}
                    >
                        <div
                            className="flex gap-1 text-volt"
                            aria-label="Rated 5 out of 5"
                        >
                            {Array.from({ length: 5 }).map((_, index) => (
                                <StarIcon key={index} className="size-4" />
                            ))}
                        </div>
                        <blockquote className="mt-5 text-[15px] leading-relaxed">
                            {testimonial.quote}
                        </blockquote>
                        <figcaption className="mt-6 flex items-center gap-3">
                            <span className="size-10 rounded-full bg-elevated" />
                            <span>
                                <span className="block text-sm font-semibold">
                                    {testimonial.name}
                                </span>
                                <span className="block text-sm text-ash">
                                    {testimonial.meta}
                                </span>
                            </span>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}
