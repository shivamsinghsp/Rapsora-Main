'use client';

import { useRef } from 'react';
import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    type MotionValue,
} from 'framer-motion';
import { GooeyCTA } from '@/components/shared/gooey-cta';

/* ─────────────────────────────────────────────────────────────
   REVEAL TEXT COMPONENT (Smooth scroll-driven word-by-word reveal)
───────────────────────────────────────────────────────────── */
const INITIAL_WORD_OPACITY = 0.22;

function RevealWord({
    word,
    progress,
    range,
    reducedMotion,
}: {
    word: string;
    progress: MotionValue<number>;
    range: [number, number];
    reducedMotion: boolean;
}) {
    const opacity = useTransform(progress, range, [INITIAL_WORD_OPACITY, 1]);

    return (
        <span className="inline-flex mr-[0.25em] pb-1">
            <motion.span style={{ opacity: reducedMotion ? 1 : opacity }}>
                {word}
            </motion.span>
        </span>
    );
}

function RevealText({ text, className }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const shouldReduceMotion = useReducedMotion() ?? false;

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start 0.85', 'end 0.4'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 24,
        restDelta: 0.001,
    });

    const words = text.split(' ');
    const count = words.length;

    return (
        <p ref={ref} className={className} style={{ display: 'flex', flexWrap: 'wrap' }}>
            {words.map((word, i) => {
                const start = (i / count) * 0.78;
                const end = Math.min(1, start + 0.22);
                return (
                    <RevealWord
                        key={`${word}-${i}`}
                        word={word}
                        progress={smoothProgress}
                        range={[start, end]}
                        reducedMotion={shouldReduceMotion}
                    />
                );
            })}
        </p>
    );
}

/* ─────────────────────────────────────────────────────────────
   INFINITE MARQUEE COMPONENT (logos from /public/logo)
───────────────────────────────────────────────────────────── */
const LOGOS = [
    'React.png',
    'Next.js.png',
    'Node.js.png',
    'JavaScript.png',
    'Python.png',
    'Java.png',
    'HTML5.png',
    'CSS3.png',
    'Tailwind CSS.png',
    'MongoDB.png',
    'AWS.png',
    'Google Cloud.png',
    'Vercel.png',
    'Figma.png',
    'Xcode.png',
];

function LogoMarquee() {
    return (
        <div className="relative w-full overflow-hidden shrink-0 mt-24 lg:mt-32 pb-10">
            {/* Gradient masks for edge fading */}
            <div className="absolute inset-y-0 left-0 w-[15%] bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-[15%] bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            {/* Duplicated exactly once. Spacing lives on each item as a right
                margin (not flex gap), so both halves are identical widths and
                the -50% shift lands precisely on the seam. */}
            <div className="flex w-max items-center animate-logo-marquee">
                {[...LOGOS, ...LOGOS].map((file, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        key={i}
                        src={`/logo/${encodeURIComponent(file)}`}
                        alt={file.replace(/\.png$/, '')}
                        width={64}
                        height={64}
                        // Off-screen items never intersect the viewport, so lazy
                        // loading would leave holes in the strip.
                        loading="eager"
                        decoding="async"
                        className="mr-14 lg:mr-24 h-12 w-12 lg:h-16 lg:w-16 shrink-0 object-contain"
                    />
                ))}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   MAIN ABOUT SECTION
───────────────────────────────────────────────────────────── */
export function AboutSection() {
    return (
        <section className="relative w-full bg-background pt-8 pb-4 lg:pt-16 lg:pb-8 z-10">
            <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-24">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">

                    {/* LEFT COLUMN: Anchor & Title */}
                    <div className="lg:col-span-4 flex items-start pt-2 lg:pt-3">
                        <div className="flex items-center gap-3.5 mb-6 lg:mb-0">
                            <div className="relative flex h-3 w-3 items-center justify-center">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_12px_#9061F9]"></span>
                            </div>
                            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">
                                Who are we?
                            </h2>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Tighter Copy & CTAs */}
                    <div className="lg:col-span-8">
                        <RevealText
                            text="An elite digital company engineering high-converting ecosystems. Established in 2026, we don't just build websites—we craft digital authority that systematically drives revenue."
                            className="font-heading text-[1.75rem] sm:text-[2.25rem] lg:text-[2.75rem] font-medium leading-[1.15] tracking-tight text-foreground mb-12"
                        />

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
                            {/* Primary CTA Pill linking to About page */}
                            <GooeyCTA
                                href="/about"
                                text="About RapSora"
                                pillColorClass="bg-primary"
                                textColorClass="text-primary-foreground"
                            />
                        </div>
                    </div>

                </div>

            </div>

            {/* INFINITE MARQUEE */}
            <LogoMarquee />
        </section>
    );
}
