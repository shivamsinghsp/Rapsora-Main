'use client';

import Link from 'next/link';
import { ArrowUp, Mail, Phone, MapPin, Twitter, Linkedin, Instagram, Facebook } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/constants/site';
import { GooeyCTA } from '@/components/shared/gooey-cta';
import { Logo } from '@/components/layout/logo';
import { VisitorCounter } from '@/components/shared/visitor-counter';

const NAV_LINKS = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/work' },
    { name: 'Contact Us', href: '/contact' },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    const ANIMATED_UNDERLINE =
        'relative after:absolute after:-bottom-[2px] after:left-0 after:w-full after:h-[1px] after:bg-current after:origin-bottom-right after:scale-x-0 hover:after:scale-x-100 hover:after:origin-bottom-left after:transition-transform after:duration-300 after:ease-out';

    const socialLinks = [
        {
            icon: Linkedin,
            href: siteConfig.socials?.linkedin || '#',
            label: 'LinkedIn',
            colorClass: 'hover:bg-[#0A66C2] active:bg-[#0A66C2] hover:text-white active:text-white',
        },
        {
            icon: Twitter,
            href: siteConfig.socials?.twitter || '#',
            label: 'Twitter',
            colorClass: 'hover:bg-[#1DA1F2] active:bg-[#1DA1F2] hover:text-white active:text-white',
        },
        {
            icon: Instagram,
            href: siteConfig.socials?.instagram || '#',
            label: 'Instagram',
            colorClass:
                'hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] active:bg-gradient-to-tr active:from-[#f9ce34] active:via-[#ee2a7b] active:to-[#6228d7] hover:text-white active:text-white',
        },
        {
            icon: Facebook,
            href: siteConfig.socials?.facebook || 'https://facebook.com/rapsora',
            label: 'Facebook',
            colorClass: 'hover:bg-[#1877F2] active:bg-[#1877F2] hover:text-white active:text-white',
        },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative z-10 bg-background pt-11 sm:pt-12 w-full overflow-x-clip" aria-label="Site footer">
            <div className="relative w-full mx-auto max-w-[1920px]">
                {/* ── Top Right Back-to-Top Tab (unclipped above the dark card) ── */}
                <div className="absolute top-0 right-4 sm:right-8 lg:right-14 flex items-end -translate-y-[98%] z-20">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                        className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] text-neutral-950 rotate-180 translate-x-[1px]"
                    >
                        <path d="M0 100 C0 44.77 44.77 0 100 0 L0 0 Z" />
                    </svg>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group bg-neutral-950 h-10 sm:h-11 px-4 sm:px-5 flex items-center gap-2 rounded-t-2xl sm:rounded-t-3xl cursor-pointer hover:bg-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <span className="text-xs sm:text-[13px] font-medium text-white/90 group-hover:text-white whitespace-nowrap">
                            Back to top
                        </span>
                        <ArrowUp className="w-3.5 h-3.5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </button>

                    <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        fill="currentColor"
                        className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] text-neutral-950 -rotate-90 -translate-x-[1px]"
                    >
                        <path d="M0 100 C0 44.77 44.77 0 100 0 L0 0 Z" />
                    </svg>
                </div>

                {/* ── Main Dark Container ── */}
                <div className="relative bg-neutral-950 text-white overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.75rem] md:rounded-tl-none">
                    {/* Subtle Ambient Top Glow */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(144,97,249,0.14)_0%,transparent_65%)]"
                    />

                    {/* ── Top Left Cutout (Desktop Social Pill) ── */}
                    <div className="absolute -top-[1px] -left-[1px] bg-background rounded-br-[32px] lg:rounded-br-[42px] w-[72px] lg:w-[88px] hidden md:flex flex-col items-center py-5 gap-3.5 z-10">
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm',
                                    link.colorClass
                                )}
                                aria-label={link.label}
                                data-cursor-ignore="true"
                            >
                                <link.icon className="w-4 h-4" />
                            </a>
                        ))}

                        {/* Inverse corner blending bottom cutout edge */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 100 100"
                            fill="currentColor"
                            className="absolute -bottom-[32px] lg:-bottom-[42px] left-0 w-[32px] h-[32px] lg:w-[42px] lg:h-[42px] text-background -translate-y-[1px]"
                        >
                            <path d="M0 100 C0 44.77 44.77 0 100 0 L0 0 Z" />
                        </svg>
                        {/* Inverse corner blending right cutout edge */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 100 100"
                            fill="currentColor"
                            className="absolute top-0 -right-[32px] lg:-right-[42px] w-[32px] h-[32px] lg:w-[42px] lg:h-[42px] text-background -translate-x-[1px]"
                        >
                            <path d="M0 100 C0 44.77 44.77 0 100 0 L0 0 Z" />
                        </svg>
                    </div>

                    {/* ── Grid Content ── */}
                    <div className="relative z-10 px-6 sm:px-10 md:pl-24 md:pr-10 lg:pl-32 lg:pr-16 pt-10 sm:pt-12 lg:pt-16 pb-8 lg:pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 max-w-[1440px] mx-auto">
                        {/* Column 1: CTA */}
                        <div className="md:col-span-2 lg:col-span-5 flex flex-col items-start">
                            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.08] mb-3 text-white">
                                Do you like
                                <br />
                                what you see?
                            </h2>
                            <p className="text-sm sm:text-[15px] text-white/55 max-w-sm leading-relaxed mb-6">
                                Let&apos;s build fast, scalable websites, apps, and digital growth systems tailored to your business.
                            </p>

                            <GooeyCTA className="mb-2" />

                            {/* Mobile Social Row (matches desktop left pill) */}
                            <div className="flex md:hidden items-center gap-3 mt-5">
                                {socialLinks.map((link) => (
                                    <a
                                        key={`mobile-${link.label}`}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={cn(
                                            'w-9 h-9 rounded-full bg-white/10 border border-white/15 text-white flex items-center justify-center transition-all duration-300',
                                            link.colorClass
                                        )}
                                        aria-label={link.label}
                                        data-cursor-ignore="true"
                                    >
                                        <link.icon className="w-4 h-4" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Column 2: Navigation */}
                        <div className="lg:col-span-3">
                            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-4 sm:mb-5">
                                Navigation
                            </h3>
                            <ul className="space-y-3">
                                {NAV_LINKS.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                'inline-block text-[15px] sm:text-base font-medium text-white/90 hover:text-primary transition-colors',
                                                ANIMATED_UNDERLINE
                                            )}
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Contact */}
                        <div className="lg:col-span-4 min-w-0">
                            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45 mb-4 sm:mb-5">
                                Get in touch
                            </h3>
                            <div className="space-y-4">
                                <a
                                    href={`tel:${siteConfig.phone?.replace(/\s/g, '') || '+918858743254'}`}
                                    className={cn(
                                        'flex items-center gap-3 text-[15px] sm:text-base font-medium text-white/90 hover:text-primary transition-colors group w-fit',
                                        ANIMATED_UNDERLINE
                                    )}
                                >
                                    <Phone className="h-4 w-4 text-primary/80 group-hover:text-primary transition-colors shrink-0" />
                                    <span>{siteConfig.phone || '+91 8858743254'}</span>
                                </a>

                                <a
                                    href={`mailto:${siteConfig.email}`}
                                    className={cn(
                                        'flex items-center gap-3 text-[15px] sm:text-base font-medium text-white/90 hover:text-primary transition-colors group w-fit break-all',
                                        ANIMATED_UNDERLINE
                                    )}
                                >
                                    <Mail className="h-4 w-4 text-primary/80 group-hover:text-primary transition-colors shrink-0" />
                                    <span>{siteConfig.email || 'info@rapsora.com'}</span>
                                </a>

                                <Link
                                    href="/contact#studio-map"
                                    className={cn(
                                        'flex items-start gap-3 pt-1 text-[14px] sm:text-[15px] font-medium leading-[1.6] text-white/75 hover:text-primary transition-colors group w-fit',
                                        ANIMATED_UNDERLINE
                                    )}
                                >
                                    <MapPin className="h-4 w-4 text-primary/80 group-hover:text-primary transition-colors shrink-0 mt-1" />
                                    <address className="not-italic">
                                        Office No.1, 3rd Floor, 17/5,
                                        <br />
                                        Mall Rd, Roland Tower, Patkapur,
                                        <br />
                                        Kanpur, UP - 208001, India
                                    </address>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* ── Compact Single-Line Editorial Wordmark ── */}
                    <div className="relative z-10 w-full px-6 sm:px-10 md:pl-24 md:pr-10 lg:pl-32 lg:pr-16 max-w-[1440px] mx-auto">
                        <div className="border-t border-white/10 pt-5 pb-5 sm:pt-6 sm:pb-6 overflow-hidden">
                            <h2
                                className="font-heading uppercase font-bold tracking-[-0.03em] text-center bg-gradient-to-b from-white via-white/90 to-white/30 bg-clip-text text-transparent select-none whitespace-nowrap"
                                style={{ fontSize: 'clamp(1.5rem, 6.5vw, 5.5rem)', lineHeight: '1' }}
                            >
                                Built for Growth
                            </h2>
                        </div>
                    </div>

                    {/* ── Sub Footer ── */}
                    <div className="relative z-10 px-6 sm:px-10 md:pl-24 md:pr-10 lg:pl-32 lg:pr-16 max-w-[1440px] mx-auto">
                        <div className="border-t border-white/10 py-5 sm:py-6 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4 text-[13px] text-white/50 font-medium">
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                                <Logo variant="white" className="scale-[0.82] origin-left" />
                                <span>© Rapsora Technologies Pvt. Ltd. {currentYear}</span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                <VisitorCounter />
                                <span className="hidden sm:inline text-white/20" aria-hidden="true">
                                    |
                                </span>
                                <span>All Rights Reserved</span>
                                <span className="text-white/20" aria-hidden="true">
                                    |
                                </span>
                                <Link
                                    href="/privacy"
                                    className={cn('inline-block hover:text-white transition-colors', ANIMATED_UNDERLINE)}
                                >
                                    Privacy Policy
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
