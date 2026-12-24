import { cn } from '@/lib/utils';
import { styles } from './data';

export default function SectionHeading({
    eyebrow,
    title,
}: {
    eyebrow: string;
    title: string;
}) {
    return (
        <>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={cn('mt-3', styles.title)}>{title}</h2>
        </>
    );
}
