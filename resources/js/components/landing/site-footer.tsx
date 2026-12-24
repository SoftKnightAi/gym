import { contactLinks, footerColumns, socials, styles } from './data';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './icons';
import Logo from './logo';

const socialIcons = {
    instagram: InstagramIcon,
    facebook: FacebookIcon,
    twitter: TwitterIcon,
};

export default function SiteFooter() {
    return (
        <footer id="footer" className="border-t border-line bg-page">
            <div className="mx-auto max-w-[1200px] px-6 py-14">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                    <div>
                        <Logo />
                        <p className="mt-4 max-w-[320px] text-[15px] leading-relaxed text-ash">
                            More than a gym. A place to get stronger every
                            single day.
                        </p>
                        <div className="mt-6 flex gap-3">
                            {socials.map((social) => {
                                const Icon = socialIcons[social.icon];

                                return (
                                    <a
                                        key={social.label}
                                        href="#footer"
                                        aria-label={social.label}
                                        className="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-ash transition-colors hover:text-body"
                                    >
                                        <Icon className="size-4.5" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                    {footerColumns.map((column) => (
                        <div key={column.heading}>
                            <h3 className={styles.eyebrow}>{column.heading}</h3>
                            <ul className="mt-5 space-y-3.5 text-[15px]">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className={styles.mutedLink}
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div>
                        <h3 className={styles.eyebrow}>Contact</h3>
                        <ul className="mt-5 space-y-3.5 text-[15px]">
                            <li>
                                <a
                                    href={`mailto:${contactLinks.email}`}
                                    className={styles.mutedLink}
                                >
                                    {contactLinks.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`tel:${contactLinks.phone.replace(/[^+\d]/g, '')}`}
                                    className={styles.mutedLink}
                                >
                                    {contactLinks.phone}
                                </a>
                            </li>
                            <li className="text-ash">{contactLinks.address}</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                    <p className="text-sm text-ash">
                        © 2026 Ironhaus Fitness. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-ash">
                        {['Privacy', 'Terms'].map((label) => (
                            <a
                                key={label}
                                href="#"
                                className="transition-colors hover:text-body"
                            >
                                {label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
