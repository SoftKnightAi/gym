import { usePage } from '@inertiajs/react';
import { dashboard, register } from '@/routes';

export function useJoinHref() {
    const { auth } = usePage().props;

    return auth.user ? dashboard() : register();
}
