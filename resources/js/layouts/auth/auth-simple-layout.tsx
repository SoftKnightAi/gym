import Logo from '@/components/landing/logo';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="ironhaus flex min-h-svh flex-col items-center justify-center gap-10 px-6 py-12">
            <div className="flex w-full max-w-[440px] flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <Logo />

                    <div className="space-y-3">
                        <h1 className="font-display text-[clamp(30px,6vw,38px)] leading-none">
                            {title}
                        </h1>
                        <p className="text-[15px] leading-relaxed text-muted-foreground">
                            {description}
                        </p>
                    </div>
                </div>

                <div className="rounded-[20px] border bg-card p-7 shadow-sm sm:p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
