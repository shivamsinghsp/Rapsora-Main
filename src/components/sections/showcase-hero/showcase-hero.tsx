'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HERO_SHOWCASE_SETTINGS as SETTINGS, type ShowcaseSlide } from '@/data/hero-showcase';
import { LaptopMockup, PhoneMockup } from './device-mockups';
import styles from './showcase-hero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;
const SWIPE_THRESHOLD = 50;

interface ShowcaseHeroProps {
    slides: ShowcaseSlide[];
}

/**
 * Homepage hero: a carousel of featured projects.
 *
 * Each slide shows a white card (heading, summary, tags, links) framed by an
 * offset outline, and the project's screenshot inside a laptop (plus an
 * optional phone) over a soft pastel backdrop.
 *
 * Content comes from `getShowcaseSlides()` (src/data/hero-showcase.ts),
 * which reads the `showcase` block of each project in src/data/projects.ts.
 *
 * Controls: arrows, dots, play/pause, ←/→ keys, and swipe on touch screens.
 * Autoplay pauses on hover, on keyboard focus, off-screen, in background
 * tabs, and never starts for visitors who prefer reduced motion.
 */
export function ShowcaseHero({ slides }: ShowcaseHeroProps) {
    const count = slides.length;
    const reduceMotion = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    // null until the visitor presses play/pause; until then the default applies
    // (autoplay from settings, never for visitors who prefer reduced motion).
    const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
    const playing = userPlaying ?? (SETTINGS.autoplay && !reduceMotion);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [inView, setInView] = useState(true);
    const [tabVisible, setTabVisible] = useState(true);
    const sectionRef = useRef<HTMLElement>(null);
    const swipeStart = useRef<number | null>(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || typeof IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
        observer.observe(section);
        const onVisibility = () => setTabVisible(document.visibilityState === 'visible');
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, []);

    const goTo = useCallback(
        (next: number, dir: 1 | -1) => {
            setDirection(dir);
            setIndex(((next % count) + count) % count);
        },
        [count],
    );
    const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
    const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

    if (count === 0) return null;

    const slide = slides[index];
    const multiple = count > 1;
    const paused = !playing || !inView || !tabVisible || (SETTINGS.pauseOnHover && (hovered || focused));

    const onKeyDown = (e: KeyboardEvent) => {
        if (!multiple) return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            next();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
        }
    };

    // Swipe on touch/pen only, so mouse users can still select text.
    const onPointerDown = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') swipeStart.current = e.clientX;
    };
    const onPointerUp = (e: PointerEvent) => {
        if (swipeStart.current === null || !multiple) return;
        const dx = e.clientX - swipeStart.current;
        swipeStart.current = null;
        if (dx <= -SWIPE_THRESHOLD) next();
        else if (dx >= SWIPE_THRESHOLD) prev();
    };

    const shift = reduceMotion ? 0 : 48;

    return (
        <section
            ref={sectionRef}
            aria-roledescription="carousel"
            aria-label="Featured projects"
            onKeyDown={onKeyDown}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            // Keyboard focus pauses autoplay; focus left behind by a mouse click does not.
            onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
            }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
            className="relative isolate w-full overflow-hidden"
        >
            <h1 className="sr-only">{SETTINGS.srHeading}</h1>

            {/* ── Backdrop (cross-fades between themes) ── */}
            <AnimatePresence initial={false}>
                <motion.div
                    key={slide.id}
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.9, ease: 'easeInOut' }}
                    className="absolute inset-0 -z-10"
                    style={{ background: slide.theme.background }}
                >
                    <div
                        className="absolute -left-[10%] top-[-20%] h-[70%] w-[50%] rounded-full blur-[110px]"
                        style={{ background: slide.theme.glowA }}
                    />
                    <div
                        className="absolute -right-[8%] bottom-[-25%] h-[75%] w-[45%] rounded-full blur-[120px]"
                        style={{ background: slide.theme.glowB }}
                    />
                    <div className={cn('absolute inset-0', styles.bands)} />
                    <div className={cn('absolute inset-0', styles.grid)} />
                </motion.div>
            </AnimatePresence>

            <div className="relative mx-auto flex min-h-[min(100svh,860px)] max-w-[1440px] flex-col px-5 pb-24 pt-28 sm:px-10 lg:justify-center lg:px-16 lg:pb-28 lg:pt-32">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                        key={slide.id}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${index + 1} of ${count}: ${slide.client}`}
                        className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14"
                    >
                        {/* ── Device composition ── */}
                        <motion.div
                            initial={{ opacity: 0, x: shift * direction }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -shift * 0.6 * direction }}
                            transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
                            className="relative order-1 mx-auto w-full max-w-[720px] lg:order-2"
                        >
                            <LaptopMockup
                                src={slide.desktopImage}
                                alt={`${slide.client} website shown on a laptop`}
                                priority={index === 0}
                            />
                            {slide.mobileImage && (
                                <PhoneMockup
                                    src={slide.mobileImage}
                                    alt={`${slide.client} on a phone`}
                                    priority={index === 0}
                                    className="absolute -left-[3%] bottom-[2%] w-[22%]"
                                />
                            )}
                        </motion.div>

                        {/* ── Card with offset outline frame ── */}
                        <motion.div
                            initial={{ opacity: 0, x: -shift * direction }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: shift * 0.6 * direction }}
                            transition={{ duration: 0.7, ease: EASE }}
                            className="relative order-2 lg:order-1 lg:pl-8"
                        >
                            <div
                                aria-hidden="true"
                                className="absolute -top-10 bottom-[-2.5rem] left-0 hidden w-[56%] border-2 border-white/90 lg:block"
                            />
                            <div className="relative bg-white/95 p-6 shadow-[0_30px_60px_-30px_rgba(30,30,60,0.35)] backdrop-blur-sm sm:p-8 lg:min-h-[360px] lg:p-10">
                                <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                                    <span className="inline-block size-2 rounded-full" style={{ background: slide.accent }} />
                                    {SETTINGS.eyebrow}
                                    <span className="text-slate-300">/</span>
                                    <span className="normal-case tracking-normal text-slate-600">{slide.client}</span>
                                </p>

                                <h2
                                    className="font-heading text-[1.6rem] font-bold leading-[1.2] tracking-tight sm:text-[1.9rem] lg:text-[2.1rem]"
                                    style={{ color: slide.theme.ink }}
                                >
                                    {slide.headline}
                                </h2>

                                <p className="mt-4 line-clamp-5 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                                    {slide.summary}
                                </p>

                                <div className="mt-5 flex flex-wrap items-center gap-2">
                                    {slide.metric && (
                                        <span
                                            className="rounded-full px-3 py-1 text-[13px] font-semibold"
                                            style={{ background: `${slide.accent}1f`, color: slide.theme.ink }}
                                            title={slide.metricLabel}
                                        >
                                            {slide.metric}
                                        </span>
                                    )}
                                    {slide.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-[13px] text-slate-600">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <Link
                                        href={slide.caseStudyHref}
                                        className="group inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                                        style={{ background: slide.theme.ink }}
                                    >
                                        {SETTINGS.caseStudyLabel}
                                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                                    </Link>
                                    {slide.liveUrl && (
                                        <a
                                            href={slide.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                                        >
                                            {SETTINGS.liveSiteLabel}
                                            <ArrowUpRight className="size-4" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {multiple && (
                <>
                    {/* ── Arrows ── */}
                    <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous project"
                        className="absolute left-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full p-2 text-slate-800 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 md:block lg:left-3"
                    >
                        <ChevronLeft className="size-10 lg:size-12" strokeWidth={1.25} />
                    </button>
                    <button
                        type="button"
                        onClick={next}
                        aria-label="Next project"
                        className="absolute right-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full p-2 text-slate-800 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 md:block lg:right-3"
                    >
                        <ChevronRight className="size-10 lg:size-12" strokeWidth={1.25} />
                    </button>

                    {/* ── Dots + play/pause ── */}
                    <div className="absolute inset-x-0 bottom-7 z-10 flex items-center justify-center gap-2.5">
                        {slides.map((s, i) => {
                            const active = i === index;
                            return (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => goTo(i, i > index ? 1 : -1)}
                                    aria-label={`Show project ${i + 1}: ${s.client}`}
                                    aria-current={active ? 'true' : undefined}
                                    className="group grid h-6 place-items-center px-0.5 focus-visible:outline-none"
                                >
                                    <span
                                        className={cn(
                                            'relative block h-2 overflow-hidden rounded-full transition-all duration-500 group-focus-visible:ring-2 group-focus-visible:ring-slate-800 group-focus-visible:ring-offset-2',
                                            active ? 'w-10 bg-slate-900/20' : 'w-2 bg-slate-900/25 group-hover:bg-slate-900/45',
                                        )}
                                    >
                                        {active && (
                                            <span
                                                key={`${s.id}-${playing}`}
                                                className={cn('absolute inset-0 rounded-full bg-slate-900', playing && styles.progress)}
                                                style={{
                                                    animationDuration: `${SETTINGS.interval}ms`,
                                                    animationPlayState: paused ? 'paused' : 'running',
                                                }}
                                                onAnimationEnd={next}
                                            />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        onClick={() => setUserPlaying(!playing)}
                        aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                        className="absolute bottom-5 right-5 z-10 grid size-10 place-items-center rounded-lg bg-white/90 text-slate-900 shadow-md transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 sm:right-8"
                    >
                        {playing ? <Pause className="size-4" fill="currentColor" /> : <Play className="size-4" fill="currentColor" />}
                    </button>
                </>
            )}

            {/* Announce slide changes only when the visitor is driving them. */}
            <p className="sr-only" aria-live={playing ? 'off' : 'polite'}>
                {`Project ${index + 1} of ${count}: ${slide.client}`}
            </p>
        </section>
    );
}
