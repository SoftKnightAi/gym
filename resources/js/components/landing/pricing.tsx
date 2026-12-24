import { useJoinHref } from '@/hooks/use-join-href';
import { plans, styles } from './data';
import PlanCard from './plan-card';
import SectionHeading from './section-heading';

export default function Pricing() {
    const joinHref = useJoinHref();

    return (
        <section id="membership" className={`scroll-mt-24 ${styles.section}`}>
            <SectionHeading
                eyebrow="Membership"
                title="Plans that flex with you"
            />
            <div className="mt-10 grid items-start gap-5 lg:grid-cols-3">
                {plans.map((plan) => (
                    <PlanCard key={plan.name} plan={plan} href={joinHref} />
                ))}
            </div>
        </section>
    );
}
