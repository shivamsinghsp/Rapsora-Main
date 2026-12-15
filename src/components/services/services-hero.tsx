'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Layers } from 'lucide-react';
import {
  SERVICE_PILLARS,
  SERVICES_HERO_CONTENT,
  type ServicePillarOverview,
} from '@/data/services-overview';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ServicesHeroProps {
  onSelectPillar: (id: ServicePillarOverview['id']) => void;
}

/**
 * Editorial Services hero featuring primary value proposition on the left
 * and an interactive 4-discipline Bento matrix on the right.
 */
export function ServicesHero({ onSelectPillar }: ServicesHeroProps) {
  const handlePillarJump = (id: ServicePillarOverview['id']) => {
    onSelectPillar(id);
    const el = document.getElementById('services-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-foreground/[0.06] pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      {/* Subtle architectural grid + ambient violet wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(17,17,22,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,17,22,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] -z-10 h-[420px] w-[420px] rounded-full bg-primary/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[4%] -z-10 h-[360px] w-[360px] rounded-full bg-primary/8 blur-[110px]"
      />

      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* ── Left Column: Editorial Headline & CTAs ── */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-foreground/10 bg-surface px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/80">
                {SERVICES_HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.08 }}
              className="font-heading text-[2.4rem] font-bold leading-[1.03] tracking-[-0.04em] text-foreground sm:text-[3.4rem] lg:text-[4rem] xl:text-[4.4rem]"
            >
              {SERVICES_HERO_CONTENT.headline}{' '}
              <span className="font-medium italic text-primary">
                {SERVICES_HERO_CONTENT.headlineHighlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {SERVICES_HERO_CONTENT.description}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href={SERVICES_HERO_CONTENT.primaryCta.href}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-7 text-sm font-semibold text-background shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
              >
                {SERVICES_HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={SERVICES_HERO_CONTENT.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-foreground/15 bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {SERVICES_HERO_CONTENT.secondaryCta.label}
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Summary Metrics Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.32 }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-foreground/10 pt-6"
            >
              {SERVICES_HERO_CONTENT.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading whitespace-nowrap text-xl font-bold tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right Column: 2x2 Visual Discipline Matrix ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SERVICE_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handlePillarJump(pillar.id)}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-surface p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {/* Visual Preview Header */}
                  <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted">
                    <Image
                      src={pillar.previewImage}
                      alt={pillar.previewAlt}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                      <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-foreground backdrop-blur-sm">
                        {pillar.number}
                      </span>
                      <span className="rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                        {pillar.services.length} services
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="font-heading text-xl font-bold tracking-tight text-white">
                        {pillar.title}
                      </span>
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-white/90 text-foreground transition-transform duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white">
                        <ArrowDownRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Concise Tagline & Capability Chip */}
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {pillar.tagline}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                    <Layers className="h-3 w-3" />
                    <span>View {pillar.title} Capabilities</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
