import { Head, usePage } from '@inertiajs/react';
import CtaBanner from '@/components/landing/cta-banner';
import {
    description,
    type Plan,
    type Program,
    type Stat,
    type Testimonial,
    type Trainer,
} from '@/components/landing/data';
import Hero from '@/components/landing/hero';
import Pricing from '@/components/landing/pricing';
import Programs from '@/components/landing/programs';
import SiteFooter from '@/components/landing/site-footer';
import SiteHeader from '@/components/landing/site-header';
import Testimonials from '@/components/landing/testimonials';
import Trainers from '@/components/landing/trainers';

type LandingProps = {
    stats: Stat[];
    programs: Program[];
    trainers: Trainer[];
    plans: Plan[];
    testimonials: Testimonial[];
};

export default function Welcome() {
    const { stats, programs, trainers, plans, testimonials } =
        usePage<LandingProps>().props;

    return (
        <>
            <Head title="Ironhaus Fitness — Forge Your Strongest Self">
                <meta name="description" content={description} />
            </Head>

            <div className="min-h-screen bg-page font-inter text-body antialiased">
                <SiteHeader />
                <main>
                    <Hero stats={stats} />
                    <Programs programs={programs} />
                    <Trainers trainers={trainers} />
                    <Pricing plans={plans} />
                    <Testimonials testimonials={testimonials} />
                    <CtaBanner />
                </main>
                <SiteFooter />
            </div>
        </>
    );
}
