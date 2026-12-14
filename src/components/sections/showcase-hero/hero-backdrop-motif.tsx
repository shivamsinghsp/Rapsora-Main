import type { ShowcaseMotif, ShowcaseSlide } from '@/data/hero-showcase';

interface HeroBackdropMotifProps {
    slide: ShowcaseSlide;
    index: number;
    count: number;
}

/**
 * Industry-specific architectural SVG linework + editorial watermark layer
 * rendered behind the ShowcaseHero card and devices.
 */
export function HeroBackdropMotif({ slide, index, count }: HeroBackdropMotifProps) {
    const ink = slide.theme.ink;
    const accent = slide.accent;
    const slideNumber = String(index + 1).padStart(2, '0');
    const totalSlides = String(count).padStart(2, '0');
    const primaryCategory = slide.category.split(',')[0]?.trim().toUpperCase() || slide.client.toUpperCase();

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        >
            {/* ── 1. Oversized ghost editorial typography filling negative space ── */}
            <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
                <p
                    className="font-heading absolute -right-[2%] top-[12%] hidden whitespace-nowrap text-[clamp(4.5rem,9.5vw,9rem)] font-extrabold leading-none tracking-[-0.04em] opacity-[0.055] sm:block"
                    style={{ color: ink }}
                >
                    {slide.backdropWord}
                </p>

                <p
                    className="font-heading absolute -left-[1%] bottom-[6%] whitespace-nowrap text-[clamp(3.25rem,7vw,6.75rem)] font-extrabold leading-none tracking-[-0.04em] opacity-[0.045]"
                    style={{ color: ink }}
                >
                    {slideNumber} / {slide.client.toUpperCase()}
                </p>
            </div>

            {/* ── 2. Architectural margin rails & registration crosshairs ── */}
            <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-20">
                <div className="relative hidden h-full w-full sm:block">
                    {/* Vertical left & right guide hairlines */}
                    <span
                        className="absolute inset-y-0 left-0 w-px opacity-[0.08]"
                        style={{ background: ink }}
                    />
                    <span
                        className="absolute inset-y-0 right-0 w-px opacity-[0.08]"
                        style={{ background: ink }}
                    />

                    {/* Top & bottom framing hairlines (clear of 80px navbar & bottom dots) */}
                    <span
                        className="absolute inset-x-0 top-[92px] h-px opacity-[0.08]"
                        style={{ background: ink }}
                    />
                    <span
                        className="absolute inset-x-0 bottom-[68px] h-px opacity-[0.07]"
                        style={{ background: ink }}
                    />

                    {/* Subtle corner registration crosshairs */}
                    <Crosshair className="-left-[5px] top-[87px]" color={ink} />
                    <Crosshair className="-right-[5px] top-[87px]" color={ink} />
                    <Crosshair className="-left-[5px] bottom-[63px]" color={ink} />
                    <Crosshair className="-right-[5px] bottom-[63px]" color={ink} />

                    {/* Top-left & top-right editorial strip inside margin */}
                    <div
                        className="font-mono absolute left-4 top-[102px] hidden items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.22em] opacity-55 lg:flex"
                        style={{ color: ink }}
                    >
                        <span className="inline-block size-1.5 rounded-full" style={{ background: accent }} />
                        <span>RAPSORA ARCHIVE // {slide.year}</span>
                    </div>

                    <div
                        className="font-mono absolute right-4 top-[102px] flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] opacity-55"
                        style={{ color: ink }}
                    >
                        <span className="hidden md:inline">{primaryCategory}</span>
                        <span className="hidden opacity-40 md:inline">•</span>
                        <span>
                            {slideNumber} / {totalSlides}
                        </span>
                    </div>

                    {/* Bottom-left studio signature clear of pagination dots */}
                    <div
                        className="font-mono absolute bottom-[26px] left-4 hidden items-center gap-2.5 text-[10px] uppercase tracking-[0.2em] opacity-50 lg:flex"
                        style={{ color: ink }}
                    >
                        <span>SELECTED CASE STUDY</span>
                        <span className="opacity-40">—</span>
                        <span>{slide.client}</span>
                    </div>
                </div>
            </div>

            {/* ── 3. Industry-specific background vector motif ── */}
            <MotifArtwork motif={slide.motif} ink={ink} accent={accent} />
        </div>
    );
}

function Crosshair({ className, color }: { className: string; color: string }) {
    return (
        <svg
            viewBox="0 0 11 11"
            className={`absolute size-[11px] opacity-30 ${className}`}
            fill="none"
        >
            <path d="M5.5 0V11M0 5.5H11" stroke={color} strokeWidth="1" />
        </svg>
    );
}

function MotifArtwork({ motif, ink, accent }: { motif: ShowcaseMotif; ink: string; accent: string }) {
    switch (motif) {
        case 'blueprint':
            return (
                <svg
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                >
                    {/* Upper-right compass drafting arcs */}
                    <circle cx="1180" cy="210" r="210" stroke={ink} strokeOpacity="0.09" strokeWidth="1" strokeDasharray="5 7" />
                    <circle cx="1180" cy="210" r="142" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" />
                    <circle cx="1180" cy="210" r="74" stroke={ink} strokeOpacity="0.07" strokeWidth="1" />
                    {/* Structural 45° & horizontal drafting axes */}
                    <path d="M900 210H1420M1180 40V470M970 420L1380 10" stroke={ink} strokeOpacity="0.07" strokeWidth="1" />
                    {/* Elevation dimension ticks */}
                    <path d="M980 120H1360M980 114V126M1360 114V126" stroke={ink} strokeOpacity="0.11" strokeWidth="1" />
                    <circle cx="1180" cy="210" r="4" fill={accent} fillOpacity="0.35" />
                    {/* Lower-left architectural L-section guide */}
                    <path d="M72 620V820H340" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
                    <path d="M96 645V796H316" stroke={ink} strokeOpacity="0.09" strokeWidth="1" strokeDasharray="4 6" />
                    <path d="M72 796A120 120 0 0 0 192 676" stroke={ink} strokeOpacity="0.08" strokeWidth="1" />
                </svg>
            );

        case 'logistics':
            return (
                <svg
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                >
                    {/* Supply-chain route curves sweeping behind the showcase */}
                    <path
                        d="M-40 690C240 640 420 790 760 660C1050 550 1190 220 1460 170"
                        stroke="#ffffff"
                        strokeOpacity="0.65"
                        strokeWidth="1.5"
                    />
                    <path
                        d="M-20 725C290 675 460 815 805 685C1085 575 1235 265 1470 215"
                        stroke={ink}
                        strokeOpacity="0.1"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                    />
                    {/* Secondary upper-right distribution arc */}
                    <path
                        d="M840 120C1020 140 1160 210 1320 140"
                        stroke={ink}
                        strokeOpacity="0.09"
                        strokeWidth="1"
                    />
                    {/* Hub nodes */}
                    {[
                        { cx: 210, cy: 678, r: 22 },
                        { cx: 760, cy: 660, r: 26 },
                        { cx: 1120, cy: 365, r: 30 },
                        { cx: 1320, cy: 140, r: 20 },
                    ].map((node, i) => (
                        <g key={i}>
                            <circle cx={node.cx} cy={node.cy} r={node.r} stroke={ink} strokeOpacity="0.1" strokeWidth="1" />
                            <circle cx={node.cx} cy={node.cy} r="4.5" fill={accent} fillOpacity="0.35" />
                        </g>
                    ))}
                    {/* Subtle modular inventory blocks top-right */}
                    <rect x="1150" y="130" width="54" height="54" rx="6" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2" />
                    <rect x="1216" y="130" width="54" height="54" rx="6" stroke={ink} strokeOpacity="0.08" strokeWidth="1" />
                    <rect x="1216" y="196" width="54" height="54" rx="6" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" />
                </svg>
            );

        case 'facets':
            return (
                <svg
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                >
                    {/* Precision gemstone / atelier wireframe facets top-right */}
                    <polygon
                        points="1200,90 1350,185 1295,355 1105,355 1050,185"
                        stroke="#ffffff"
                        strokeOpacity="0.65"
                        strokeWidth="1.4"
                    />
                    <polygon
                        points="1200,132 1300,200 1262,316 1138,316 1100,200"
                        stroke={ink}
                        strokeOpacity="0.11"
                        strokeWidth="1"
                    />
                    <path
                        d="M1200 90V355M1050 185H1350M1200 132L1350 185M1200 132L1050 185M1138 316L1200 355L1262 316"
                        stroke={ink}
                        strokeOpacity="0.08"
                        strokeWidth="1"
                    />
                    {/* Concentric atelier rings */}
                    <circle cx="1200" cy="230" r="240" stroke={ink} strokeOpacity="0.06" strokeWidth="1" strokeDasharray="3 8" />
                    {/* Delicate lower-left sparkle & arc */}
                    <circle cx="180" cy="740" r="140" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" />
                    <path d="M180 680V800M120 740H240" stroke={ink} strokeOpacity="0.08" strokeWidth="1" />
                    <circle cx="1200" cy="230" r="4" fill={accent} fillOpacity="0.38" />
                </svg>
            );

        case 'network':
            return (
                <svg
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                >
                    {/* Orbital talent-matching arcs */}
                    <ellipse cx="1140" cy="290" rx="280" ry="165" transform="rotate(-14 1140 290)" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.4" />
                    <ellipse cx="1140" cy="290" rx="205" ry="118" transform="rotate(18 1140 290)" stroke={ink} strokeOpacity="0.1" strokeWidth="1" strokeDasharray="5 6" />
                    {/* Connected candidate/employer constellation */}
                    <path
                        d="M110 710L245 645L365 735M935 160L1095 225L1275 150L1355 280L1165 360"
                        stroke={ink}
                        strokeOpacity="0.1"
                        strokeWidth="1"
                    />
                    {[
                        { cx: 110, cy: 710 },
                        { cx: 245, cy: 645 },
                        { cx: 365, cy: 735 },
                        { cx: 935, cy: 160 },
                        { cx: 1095, cy: 225 },
                        { cx: 1275, cy: 150 },
                        { cx: 1355, cy: 280 },
                    ].map((pt, i) => (
                        <g key={i}>
                            <circle cx={pt.cx} cy={pt.cy} r="10" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
                            <circle cx={pt.cx} cy={pt.cy} r="3.5" fill={accent} fillOpacity="0.4" />
                        </g>
                    ))}
                </svg>
            );

        case 'editorial':
        default:
            return (
                <svg
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                >
                    <circle cx="1170" cy="230" r="195" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.3" />
                    <circle cx="1170" cy="230" r="130" stroke={ink} strokeOpacity="0.09" strokeWidth="1" strokeDasharray="4 6" />
                    <path d="M940 230H1400M1170 50V410" stroke={ink} strokeOpacity="0.07" strokeWidth="1" />
                    <rect x="85" y="640" width="210" height="140" rx="16" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2" />
                    <circle cx="1170" cy="230" r="4" fill={accent} fillOpacity="0.35" />
                </svg>
            );
    }
}
