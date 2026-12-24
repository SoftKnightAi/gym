import { Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '@/routes';
import { useJoinHref } from '@/hooks/use-join-href';
import { navLinks } from './data';
import Logo from './logo';

export default function SiteHeader() {
    const { auth } = usePage().props;
    const joinHref = useJoinHref();

    return (
        <header className="bg-page">
            <div className="mx-auto flex h-21 max-w-[1200px] items-center justify-between px-6">
                <Logo />
                <nav className="hidden items-center gap-8 text-sm text-ash lg:flex">
                    <span className="font-medium text-body">Home</span>
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="transition-colors hover:text-body"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <Link
                        href={auth.user ? dashboard() : login()}
                        className="hidden text-sm text-ash transition-colors hover:text-body sm:block"
                    >
                        {auth.user ? 'Dashboard' : 'Sign in'}
                    </Link>
                    <Link
                        href={joinHref}
                        className="rounded-full bg-volt px-4 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                    >
                        Join Now
                    </Link>
                </div>
            </div>
        </header>
    );
}
