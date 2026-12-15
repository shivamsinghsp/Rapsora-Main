'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  SERVICE_PILLARS,
  type ServiceCardItem,
  type ServicePillarOverview,
} from '@/data/services-overview';
import { ServiceIcon } from './service-icon';

const EASE = [0.22, 1, 0.36, 1] as const;

export type PillarFilter = 'all' | ServicePillarOverview['id'];

interface ServicesCatalogProps {
  activePillar: PillarFilter;
  onPillarChange: (pillar: PillarFilter) => void;
}

export function ServicesCatalog({ activePillar, onPillarChange }: ServicesCatalogProps) {
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPillars = useMemo(() => {
    const base =
      activePillar === 'all'
        ? SERVICE_PILLARS
        : SERVICE_PILLARS.filter((p) => p.id === activePillar);

    if (!normalizedQuery) return base;

    return base
      .map((pillar) => {
        const matchingServices = pillar.services.filter(
          (s) =>
            s.name.toLowerCase().includes(normalizedQuery) ||
            s.shortDesc.toLowerCase().includes(normalizedQuery) ||
            s.tags.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
            s.children?.some((c) => c.name.toLowerCase().includes(normalizedQuery)),
        );
        return { ...pillar, services: matchingServices };
      })
      .filter((pillar) => pillar.services.length > 0);
  }, [activePillar, normalizedQuery]);

  const totalVisibleServices = filteredPillars.reduce(
    (sum, p) => sum + p.services.length,
    0,
  );

  return (
    <section
      id="services-catalog"
      aria-label="Service directory"
      className="relative scroll-mt-24 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        {/* ── Filter Bar & Search ── */}
        <div className="mb-12 flex flex-col gap-4 rounded-3xl border border-foreground/10 bg-surface p-3 shadow-sm sm:p-4 lg:mb-16 lg:flex-row lg:items-center lg:justify-between">
          {/* Discipline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            <FilterTab
              label="All Disciplines"
              count={SERVICE_PILLARS.reduce((acc, p) => acc + p.services.length, 0)}
              active={activePillar === 'all'}
              onClick={() => onPillarChange('all')}
            />
            {SERVICE_PILLARS.map((pillar) => (
              <FilterTab
                key={pillar.id}
                label={pillar.title}
                count={pillar.services.length}
                active={activePillar === pillar.id}
                onClick={() => onPillarChange(pillar.id)}
              />
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter capabilities (e.g. AI, SEO)..."
              aria-label="Filter capabilities"
              className="h-10 w-full rounded-full border border-foreground/10 bg-background pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ── Results Status ── */}
        {normalizedQuery && (
          <p className="mb-8 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Showing {totalVisibleServices} matching{' '}
            {totalVisibleServices === 1 ? 'capability' : 'capabilities'} for &ldquo;
            {query.trim()}&rdquo;
          </p>
        )}

        {/* ── Empty State ── */}
        {filteredPillars.length === 0 ? (
          <div className="rounded-3xl border border-foreground/10 bg-surface p-12 text-center">
            <p className="font-heading text-xl font-bold text-foreground">
              No matching service found
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try clearing your filter or tell us what custom solution you need.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  onPillarChange('all');
                }}
                className="rounded-full border border-foreground/15 bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary"
              >
                Reset Filters
              </button>
              <Link
                href="/contact"
                className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:bg-primary hover:text-white"
              >
                Ask Our Team
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-16 lg:space-y-24">
            {filteredPillars.map((pillar) => (
              <PillarSection key={pillar.id} pillar={pillar} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function FilterTab({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-[13px]',
        active
          ? 'bg-foreground text-background shadow-sm'
          : 'text-foreground/70 hover:bg-foreground/[0.05] hover:text-foreground',
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          'rounded-full px-1.5 py-0.5 font-mono text-[10px]',
          active
            ? 'bg-white/20 text-background'
            : 'bg-foreground/[0.06] text-muted-foreground',
        )}
      >
        {count}
      </span>
    </button>
  );
}

function PillarSection({ pillar }: { pillar: ServicePillarOverview }) {
  return (
    <div id={pillar.id} className="scroll-mt-28">
      {/* ── Discipline Spotlight Banner ── */}
      <div className="relative mb-8 overflow-hidden rounded-3xl border border-foreground/10 bg-surface p-6 shadow-sm sm:p-8 lg:p-10">
        {/* Oversized Editorial Watermark */}
        <span
          aria-hidden="true"
          className="font-heading pointer-events-none absolute -bottom-6 right-6 select-none text-[5.5rem] font-extrabold leading-none tracking-tighter text-foreground/[0.035] sm:text-[8rem] lg:text-[10rem]"
        >
          {pillar.bgWord}
        </span>

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="rounded-full bg-primary/12 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-primary">
                {`${pillar.number} // DISCIPLINE`}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {pillar.services.length} capabilities
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {pillar.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {pillar.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {pillar.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-foreground/10 bg-background px-3.5 py-1 text-xs font-medium text-foreground/80"
                >
                  {item}
                </span>
              ))}
              {pillar.hubHref && pillar.hubLabel && (
                <Link
                  href={pillar.hubHref}
                  className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 lg:ml-2"
                >
                  <span>{pillar.hubLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-foreground/10 bg-muted">
              <Image
                src={pillar.previewImage}
                alt={pillar.previewAlt}
                fill
                sizes="380px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Bento Cards Grid ── */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {pillar.services.map((service, index) => (
          <ServiceBentoCard
            key={`${pillar.id}-${service.name}`}
            service={service}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function ServiceBentoCard({
  service,
  index,
}: {
  service: ServiceCardItem;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-4% 0px' }}
      transition={{ duration: 0.55, ease: EASE, delay: Math.min(index * 0.04, 0.24) }}
      className={cn(
        'group relative flex flex-col justify-between rounded-3xl border border-foreground/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl',
        service.featured && 'ring-1 ring-primary/10',
      )}
    >
      <div>
        {/* Card Header: Icon + Number + Arrow */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl border border-foreground/10 bg-background text-foreground/80 transition-colors duration-300 group-hover:border-primary/35 group-hover:bg-primary/10 group-hover:text-primary">
              <ServiceIcon name={service.icon} className="h-[18px] w-[18px]" />
            </div>
            <span className="font-mono text-xs font-bold tracking-wider text-muted-foreground/60">
              {service.number}
            </span>
          </div>

          <Link
            href={service.href}
            aria-label={`Explore ${service.name}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-foreground/10 text-foreground/60 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Title & Concise Explanation */}
        <h3 className="font-heading text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
          <Link href={service.href} className="after:absolute after:inset-0 after:content-['']">
            {service.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
          {service.shortDesc}
        </p>

        {/* Optional Platform Sub-Links (e.g. Android / iOS) */}
        {service.children && service.children.length > 0 && (
          <div className="relative z-10 mt-4 flex flex-wrap gap-2">
            {service.children.map((child) => (
              <Link
                key={child.name}
                href={child.href}
                className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                <span>{child.name.replace(' Application Development', '')}</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Deliverable Chips Footer */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-t border-foreground/[0.06] pt-4">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-background px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/75"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
