import type { ComponentProps } from 'react';
import type { Link } from '@inertiajs/react';

export type Href = ComponentProps<typeof Link>['href'];
