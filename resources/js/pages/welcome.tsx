import { Head } from '@inertiajs/react';
import CtaBanner from '@/components/landing/cta-banner';
import { description, fontsUrl } from '@/components/landing/data';
import Hero from '@/components/landing/hero';
import Pricing from '@/components/landing/pricing';
import Programs from '@/components/landing/programs';
import SiteFooter from '@/components/landing/site-footer';
import SiteHeader from '@/components/landing/site-header';
import Testimonials from '@/components/landing/testimonials';
import Trainers from '@/components/landing/trainers';

export default function Welcome() {
    return (
        <>
            <Head title="Ironhaus Fitness — Forge Your Strongest Self">
                <meta name="description" content={description} />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link href={fontsUrl} rel="stylesheet" />
            </Head>

            <div className="min-h-screen bg-page font-inter text-body antialiased">
                <SiteHeader />
                <main>
                    <Hero />
                    <Programs />
                    <Trainers />
                    <Pricing />
                    <Testimonials />
                    <CtaBanner />
                </main>
                <SiteFooter />
            </div>
        </>
    );
}
