'use client';

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

const BRAND_TRACK = Array.from({ length: 6 }, () => 'RAPSORA TECHNOLOGIES');
const TAGLINE_TRACK = Array.from({ length: 6 }, () => 'ENGINEERED FOR SCALE');

export function AboutBranding() {
    const containerRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion() ?? false;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 24,
        restDelta: 0.001,
    });

    const xLeft = useTransform(smoothProgress, [0, 1], ['-4%', '-16%']);
    const xRight = useTransform(smoothProgress, [0, 1], ['-16%', '-4%']);

    return (
        <section
            ref={containerRef}
            aria-label="Rapsora Technologies Brand Banner"
            className="relative w-full py-10 sm:py-12 lg:py-16 bg-neutral-950 border-y border-white/10 flex items-center justify-center overflow-hidden"
        >
            {/* Subtle ambient brand glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(144,97,249,0.14)_0%,transparent_65%)]"
            />

            {/* Soft edge fades so scrolling text never chops abruptly */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 lg:w-32 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent z-10"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 lg:w-32 bg-gradient-to-l from-neutral-950 via-neutral-950/80 to-transparent z-10"
            />

            {/* Compact Dual Kinetic Track */}
            <div className="relative z-0 flex flex-col w-full gap-3 sm:gap-4">
                <motion.div
                    style={{ x: shouldReduceMotion ? 0 : xLeft }}
                    className="flex w-max items-center will-change-transform"
                >
                    {BRAND_TRACK.map((item, idx) => (
                        <div key={`top-${idx}`} className="flex items-center shrink-0">
                            <span className="font-heading text-[clamp(1.65rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em] text-white select-none whitespace-nowrap">
                                {item}
                            </span>
                            <span
                                aria-hidden="true"
                                className="mx-5 sm:mx-8 lg:mx-10 inline-block h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-primary shadow-[0_0_10px_#9061F9]"
                            />
                        </div>
                    ))}
                </motion.div>

                {/* Crisp Center Divider */}
                <div className="relative flex items-center justify-center px-6">
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <span className="absolute px-3 sm:px-4 py-0.5 rounded-full bg-neutral-950 border border-white/15 text-[9px] sm:text-[10px] font-bold tracking-[0.25em] uppercase text-white/60 whitespace-nowrap">
                        Digital Authority
                    </span>
                </div>

                <motion.div
                    style={{ x: shouldReduceMotion ? 0 : xRight }}
                    className="flex w-max items-center will-change-transform"
                >
                    {TAGLINE_TRACK.map((item, idx) => (
                        <div key={`bottom-${idx}`} className="flex items-center shrink-0">
                            <span className="font-heading text-[clamp(1.65rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-[-0.03em] text-white/35 select-none whitespace-nowrap">
                                {item}
                            </span>
                            <span
                                aria-hidden="true"
                                className="mx-5 sm:mx-8 lg:mx-10 inline-block h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-white/25"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
