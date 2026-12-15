'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HERO_SHOWCASE_SETTINGS as SETTINGS, type ShowcaseSlide } from '@/data/hero-showcase';
import { LaptopMockup, PhoneMockup, SafeImage } from './device-mockups';
import { HeroBackdropMotif } from './hero-backdrop-motif';
import styles from './showcase-hero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;
const SWIPE_THRESHOLD = 50;

interface ShowcaseHeroProps {
    slides: ShowcaseSlide[];
}

/**
 * Homepage hero: a carousel of featured projects.
 *
 * Each slide shows a white card (heading, summary, metric, tags, links)
 * framed by an offset outline, and the project's screenshot on a laptop,
 * with an optional contextual photo and phone, over a pastel backdrop.
 *
 * Content comes from `getShowcaseSlides()` (src/data/hero-showcase.ts),
 * which reads the `showcase` block of each project in src/data/projects.ts.
 * See src/data/HERO-SHOWCASE.md for how to manage slides.
 *
 * Layout stability: the laptop frame stays mounted (only its screen
 * changes), and the card area is sized by the tallest card, so switching
 * slides never makes the page jump at any screen size.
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
    const shift = reduceMotion ? 0 : 28;
    const fade = { duration: reduceMotion ? 0 : 0.35, ease: EASE };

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

    return (
        <section
            ref={sectionRef}
            aria-roledescription="carousel"
            aria-label="Featured projects"
            onKeyDown={onKeyDown}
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
                    transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeInOut' }}
                    className="absolute inset-0 -z-10"
                    style={{ background: slide.theme.background }}
                >
                    <div
                        className={cn('absolute -left-[10%] top-[-20%] h-[72%] w-[52%] rounded-full blur-[110px]', styles.ambientDrift)}
                        style={{ background: slide.theme.glowA }}
                    />
                    <div
                        className={cn('absolute -right-[8%] bottom-[-25%] h-[78%] w-[48%] rounded-full blur-[120px]', styles.ambientDrift)}
                        style={{ background: slide.theme.glowB, animationDelay: '-7s' }}
                    />
                    {/* Soft accent depth halo behind the devices & showcase card */}
                    <div
                        className="absolute left-[46%] top-[36%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.14] blur-[120px] lg:left-[64%] lg:top-[50%]"
                        style={{ background: slide.accent }}
                    />
                    <div className={cn('absolute inset-0', styles.bands)} />
                    <div className={cn('absolute inset-0', styles.grid)} />
                    <div className={cn('absolute inset-0', styles.dotMatrix)} />
                    <div className={cn('absolute inset-0', styles.grain)} />
                    <HeroBackdropMotif slide={slide} index={index} count={count} />
                </motion.div>
            </AnimatePresence>

            <div className="relative mx-auto flex min-h-[min(100svh,880px)] max-w-[1440px] flex-col justify-center px-4 pb-24 pt-24 sm:px-10 sm:pt-28 lg:px-20 lg:pb-28 lg:pt-32">
                <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
                    {/* ── Devices + photo ── */}
                    <div className="relative order-1 mx-auto w-full max-w-[600px] pb-[9%] sm:max-w-[680px] lg:order-2 lg:max-w-[760px] lg:pb-[6%]">
                        <LaptopMockup>
                            {slides.map((s, i) => {
                                const active = i === index;
                                return (
                                    <motion.div
                                        key={s.id}
                                        aria-hidden={!active}
                                        initial={false}
                                        animate={{
                                            opacity: active ? 1 : 0,
                                            scale: active ? 1 : 1.02,
                                        }}
                                        transition={fade}
                                        className="absolute inset-0"
                                        style={{
                                            zIndex: active ? 2 : 1,
                                            pointerEvents: active ? 'auto' : 'none',
                                        }}
                                    >
                                        <SafeImage
                                            src={s.desktopImage}
                                            alt={`${s.client} website on a laptop screen`}
                                            fill
                                            priority
                                            sizes="(min-width: 1024px) 44vw, (min-width: 640px) 80vw, 92vw"
                                            className="object-cover object-top"
                                            fallback={<ScreenFallback slide={s} />}
                                        />
                                    </motion.div>
                                );
                            })}
                        </LaptopMockup>

                        <AnimatePresence initial={false} custom={direction}>
                            {slide.photo && (
                                <motion.figure
                                    key={`${slide.id}-photo`}
                                    initial={{ opacity: 0, y: 24, rotate: 0 }}
                                    animate={{ opacity: 1, y: 0, rotate: 2 }}
                                    exit={{ opacity: 0, y: 12 }}
                                    transition={{ ...fade, delay: reduceMotion ? 0 : 0.06 }}
                                    className="absolute bottom-0 right-0 z-10 w-[36%] max-w-[260px] overflow-hidden rounded-xl bg-white p-1 shadow-[0_24px_40px_-16px_rgba(20,20,40,0.5)] sm:rounded-2xl sm:p-1.5 lg:-right-[2%] lg:w-[34%]"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:rounded-xl">
                                        <SafeImage
                                            src={slide.photo.src}
                                            alt={slide.photo.alt}
                                            fill
                                            sizes="(min-width: 1024px) 260px, 36vw"
                                            className="object-cover"
                                            fallback={<div className="absolute inset-0" style={{ background: slide.theme.background }} />}
                                        />
                                    </div>
                                    {slide.photo.caption && (
                                        <figcaption className="truncate px-1.5 pb-0.5 pt-1.5 text-[10px] font-semibold text-slate-700 sm:px-2 sm:pb-1 sm:pt-2 sm:text-xs">
                                            <span className="mr-1.5 inline-block size-1.5 rounded-full align-middle" style={{ background: slide.accent }} />
                                            {slide.photo.caption}
                                        </figcaption>
                                    )}
                                </motion.figure>
                            )}
                        </AnimatePresence>

                        <AnimatePresence initial={false}>
                            {slide.mobileImage && (
                                <motion.div
                                    key={`${slide.id}-phone`}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ ...fade, delay: reduceMotion ? 0 : 0.04 }}
                                    className="absolute bottom-0 left-[2%] z-10 w-[17%] max-w-[130px]"
                                >
                                    <PhoneMockup>
                                        <SafeImage
                                            src={slide.mobileImage}
                                            alt={`${slide.client} on a phone`}
                                            fill
                                            sizes="(min-width: 1024px) 130px, 17vw"
                                            className="object-cover object-top"
                                        />
                                    </PhoneMockup>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* ── Card with offset outline frame ── */}
                    <div
                        className="relative order-2 lg:order-1 lg:pl-8"
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                    >
                        <div aria-hidden="true" className="absolute -top-10 bottom-[-2.5rem] left-0 hidden w-[56%] border-2 border-white/90 lg:block" />

                        {/* Every card is laid out invisibly in the same cell, so the cell
                            always matches the tallest card and nothing below it jumps. */}
                        <div className="relative grid">
                            {slides.map((s) => (
                                <div key={s.id} aria-hidden="true" inert className="invisible col-start-1 row-start-1">
                                    <SlideCard slide={s} />
                                </div>
                            ))}
                            <AnimatePresence initial={false} custom={direction}>
                                <motion.div
                                    key={slide.id}
                                    role="group"
                                    aria-roledescription="slide"
                                    aria-label={`${index + 1} of ${count}: ${slide.client}`}
                                    initial={{ opacity: 0, x: -shift * direction }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: shift * 0.5 * direction }}
                                    transition={fade}
                                    className="col-start-1 row-start-1"
                                >
                                    <SlideCard slide={slide} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {multiple && (
                <>
                    {/* ── Side arrows (tablet and up) ── */}
                    <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous project"
                        className="absolute left-1 top-1/2 z-20 hidden -translate-y-1/2 rounded-full p-2 text-slate-800 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 md:block lg:left-3"
                    >
                        <ChevronLeft className="size-10 lg:size-12" strokeWidth={1.25} />
                    </button>
                    <button
                        type="button"
                        onClick={next}
                        aria-label="Next project"
                        className="absolute right-1 top-1/2 z-20 hidden -translate-y-1/2 rounded-full p-2 text-slate-800 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 md:block lg:right-3"
                    >
                        <ChevronRight className="size-10 lg:size-12" strokeWidth={1.25} />
                    </button>

                    {/* ── Bottom controls: (phone arrows) dots (phone arrows) ── */}
                    <div className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-1.5 sm:bottom-7">
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous project"
                            className="grid size-9 place-items-center rounded-full text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 md:hidden"
                        >
                            <ChevronLeft className="size-5" />
                        </button>
                        <div className="flex items-center gap-1">
                            {slides.map((s, i) => {
                                const active = i === index;
                                return (
                                    <button
                                        key={s.id}
                                        type="button"
                                        onClick={() => goTo(i, i > index ? 1 : -1)}
                                        aria-label={`Show project ${i + 1}: ${s.client}`}
                                        aria-current={active ? 'true' : undefined}
                                        className="group grid h-9 place-items-center px-1 focus-visible:outline-none"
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
                            onClick={next}
                            aria-label="Next project"
                            className="grid size-9 place-items-center rounded-full text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 md:hidden"
                        >
                            <ChevronRight className="size-5" />
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => setUserPlaying(!playing)}
                        aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                        className="absolute bottom-6 right-4 z-20 grid size-9 place-items-center rounded-lg bg-white/90 text-slate-900 shadow-md transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-800 sm:bottom-6 sm:right-8 sm:size-10"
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

/** The white card for one slide. */
function SlideCard({ slide }: { slide: ShowcaseSlide }) {
    return (
        <div className="relative h-full bg-white/95 p-5 shadow-[0_30px_60px_-30px_rgba(30,30,60,0.35)] backdrop-blur-sm sm:p-8 lg:p-10">
            <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-[12px]">
                <span className="inline-block size-2 rounded-full" style={{ background: slide.accent }} />
                {SETTINGS.eyebrow}
                <span className="text-slate-300">/</span>
                <span className="normal-case tracking-normal text-slate-600">{slide.client}</span>
            </p>

            <h2
                className="font-heading text-[1.45rem] font-bold leading-[1.2] tracking-tight sm:text-[1.9rem] lg:text-[clamp(1.75rem,2.3vw,2.25rem)]"
                style={{ color: slide.theme.ink }}
            >
                {slide.headline}
            </h2>

            <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-slate-700 sm:mt-4 sm:line-clamp-5 sm:text-base">
                {slide.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
                {slide.metric && (
                    <span
                        className="rounded-full px-3 py-1 text-[12px] font-semibold sm:text-[13px]"
                        style={{ background: `${slide.accent}1f`, color: slide.theme.ink }}
                        title={slide.metricLabel}
                    >
                        {slide.metric}
                    </span>
                )}
                {slide.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-[12px] text-slate-600 sm:text-[13px]">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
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
    );
}

/** Shown on the laptop if a screenshot is missing or fails to load. */
function ScreenFallback({ slide }: { slide: ShowcaseSlide }) {
    return (
        <div className="absolute inset-0 grid place-items-center" style={{ background: slide.theme.background }}>
            <div className="text-center">
                <span className="mx-auto mb-3 block size-3 rounded-full" style={{ background: slide.accent }} />
                <p className="font-heading text-[clamp(1rem,2.6vw,2rem)] font-bold" style={{ color: slide.theme.ink }}>
                    {slide.client}
                </p>
                <p className="mt-1 text-[clamp(0.6rem,1.2vw,0.85rem)] text-slate-600">{slide.category}</p>
            </div>
        </div>
    );
}
