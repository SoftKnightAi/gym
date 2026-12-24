import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import { BoltIcon } from './icons';

export default function Logo() {
    return (
        <Link href={home()} className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-[10px] bg-volt text-ink">
                <BoltIcon className="size-4.5" />
            </span>
            <span className="font-display text-2xl tracking-wide">
                IRONHAUS
            </span>
        </Link>
    );
}
