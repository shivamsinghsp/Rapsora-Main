'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, TrendingUp } from 'lucide-react';
import type { WorkItem } from '@/types';

const EASE = [0.22, 1, 0.36, 1] as const;

interface WorkHeroProps {
  works?: WorkItem[];
  tags?: { label: string; count: number }[];
  activeTag?: string;
  total?: number;
  onTagChange?: (tag: string) => void;
  onInspectProject?: (projectId: string) => void;
}

/**
 * Editorial portfolio hero featuring bold agency typography on the left
 * and an interactive case-study spotlight deck on the right.
 */
export function WorkHero({
  works = [],
  tags = [],
  activeTag = 'All',
  total,
  onTagChange,
  onInspectProject,
}: WorkHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeWorks = Array.isArray(works) ? works : [];
  const safeTags = Array.isArray(tags) ? tags : [];
  const displayCount = safeWorks.length > 0 ? safeWorks.length : (total ?? 0);
  const safeActiveIndex = safeWorks.length > 0 ? activeIndex % safeWorks.length : 0;
  const activeWork = safeWorks[safeActiveIndex];

  useEffect(() => {
    if (prefersReducedMotion || isPaused || safeWorks.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeWorks.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, safeWorks.length]);

  const handleExploreClick = () => {
    const grid = document.getElementById('work-showcase-grid');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative w-full overflow-x-clip pb-10 pt-2 sm:pt-4 lg:pb-14 lg:pt-8">
      {/* Ambient violet glow + subtle oversized architectural watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[6%] -z-10 h-[380px] w-[380px] rounded-full bg-primary/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[4%] -z-10 h-[300px] w-[300px] rounded-full bg-primary/8 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-2 -z-10 hidden select-none overflow-hidden lg:block"
      >
        <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-12">
          <span className="block font-heading text-[10vw] font-bold uppercase leading-none tracking-[-0.05em] text-foreground/[0.025]">
            OUR WORK
          </span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* ── Left Column: Editorial Narrative & CTAs ── */}
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
              className="font-heading text-[2.6rem] font-bold leading-[1.01] tracking-[-0.04em] text-foreground sm:text-[3.7rem] lg:text-[4.3rem] xl:text-[5rem]"
            >
              Work That{' '}
              <span className="font-medium italic text-primary">Moves</span>
              <br />
              Ambitious Brands.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Crafting high-impact web platforms, bespoke digital architectures, and
              revenue-driving online experiences built for measurable growth.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={handleExploreClick}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-7 text-sm font-semibold text-background shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white cursor-pointer"
              >
                Explore Case Studies
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <Link
                href="/contact"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-foreground/15 bg-surface px-6 text-sm font-semibold text-foreground shadow-xs transition-all duration-300 hover:border-primary/40 hover:text-primary"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Real Portfolio Scope Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.32 }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-foreground/10 pt-6"
            >
              <div>
                <p className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {String(displayCount).padStart(2, '0')}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]">
                  Case Studies
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {String(safeTags.length).padStart(2, '0')}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]">
                  Disciplines
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  2026
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]">
                  Recent Releases
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Right Column: Interactive Layered Case-Study Spotlight Deck ── */}
          {activeWork && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.18 }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative lg:col-span-6"
            >
              {/* Layered depth backing card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 hidden rounded-[2.25rem] border border-foreground/10 bg-surface/90 -rotate-2 shadow-sm sm:block"
              />

              {/* Main showcase card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-surface p-3.5 shadow-xl sm:p-5">
                {/* Browser-style top metadata strip */}
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      0{safeActiveIndex + 1} / 0{safeWorks.length} · {activeWork.client}
                    </span>
                  </div>

                  <span className="rounded-full border border-foreground/10 bg-background px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground/75">
                    {activeWork.category}
                  </span>
                </div>

                {/* Live Case-Study Visual Stage */}
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-foreground/10 bg-muted">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWork._id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeWork.image}
                        alt={`${activeWork.title} — ${activeWork.subtitle}`}
                        fill
                        priority
                        sizes="(min-width: 1024px) 44vw, 92vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Real outcome pill */}
                  {activeWork.metric && (
                    <div className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-surface px-3 py-1.5 text-xs font-semibold text-foreground shadow-md">
                      <TrendingUp className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{activeWork.metric}</span>
                    </div>
                  )}

                  {/* Bottom active project summary + jump button */}
                  <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
                    <div className="min-w-0">
                      <p className="font-heading truncate text-lg font-semibold tracking-tight text-white sm:text-xl">
                        {activeWork.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-white/80 sm:text-sm">
                        {activeWork.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProject?.(activeWork._id)}
                      aria-label={`Jump to ${activeWork.title} case study`}
                      className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-foreground shadow-md transition-colors hover:bg-primary hover:text-white cursor-pointer"
                    >
                      <span className="hidden sm:inline">View</span>
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Interactive Project Switcher Dock */}
                <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {safeWorks.map((item, idx) => {
                    const isActive = idx === safeActiveIndex;
                    return (
                      <button
                        key={item._id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 text-left transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'border-primary bg-primary/[0.08] shadow-xs'
                            : 'border-foreground/10 bg-background hover:border-foreground/25'
                        }`}
                      >
                        <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="28px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                            0{idx + 1}
                          </p>
                          <p
                            className={`truncate text-[11px] font-semibold ${
                              isActive ? 'text-primary' : 'text-foreground'
                            }`}
                          >
                            {item.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* ── Filter Bar Divider ── */}
        {safeTags.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
            className="mt-12 flex flex-col gap-4 border-t border-foreground/10 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-14"
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onTagChange?.('All')}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  activeTag === 'All'
                    ? 'border-foreground bg-foreground text-background shadow-xs'
                    : 'border-foreground/12 bg-surface text-foreground/75 hover:border-primary/40 hover:text-primary'
                }`}
              >
                <span>All Projects</span>
                <span className="font-mono text-[10px] opacity-70">
                  {safeWorks.length}
                </span>
              </button>

              {safeTags.map((tag) => {
                const isSelected = activeTag === tag.label;
                return (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => onTagChange?.(tag.label)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-primary bg-primary text-white shadow-xs'
                        : 'border-foreground/12 bg-surface text-foreground/75 hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    <span>{tag.label}</span>
                    <span className="font-mono text-[10px] opacity-70">
                      {tag.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Filter by capability
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
