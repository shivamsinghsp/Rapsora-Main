'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ClientPartner {
  id: string;
  name: string;
  sector: string;
  logoFile: string;
  href: string;
  logoScaleClass?: string;
}

const CLIENT_PARTNERS: ClientPartner[] = [
  {
    id: 'pledge-up',
    name: 'Govt. of Uttar Pradesh',
    sector: 'PLEDGE · DIEPA Governance',
    logoFile: 'images (2).jpg',
    href: '/work#project-pledge-up',
    logoScaleClass: 'scale-100',
  },
  {
    id: 'takesmart',
    name: 'Take Smart',
    sector: 'Supply Chain & Operations',
    logoFile: 'logo.webp',
    href: '/work#project-takesmart',
    logoScaleClass: 'scale-110',
  },
  {
    id: 'shynr-consultancy',
    name: 'Shynr Pvt Ltd',
    sector: 'Hiring & Consultancy',
    logoFile: 'Shynr_Logo.webp',
    href: '/work#project-shynr-consultancy',
    logoScaleClass: 'scale-[1.35]',
  },
  {
    id: 'hridika-jewellers',
    name: 'Hridika Jewelry',
    sector: 'Luxury E-Commerce',
    logoFile: 'logo (1).webp',
    href: '/work#project-hridika-jewellers',
    logoScaleClass: 'scale-110',
  },
  {
    id: 'kanpur-architect',
    name: 'Kanpur Architect',
    sector: 'Architecture & Spatial Design',
    logoFile: 'Logo.avif',
    href: '/work#project-kanpur-architect',
    logoScaleClass: 'scale-100',
  },
];

// Repeat base set twice per half so wide viewports never expose empty track,
// then duplicate the full half once so -50% lands exactly on the seam.
const HALF_TRACK = [...CLIENT_PARTNERS, ...CLIENT_PARTNERS];
const FULL_TRACK = [...HALF_TRACK, ...HALF_TRACK];

/**
 * Infinite partner & client logo marquee placed immediately below the
 * homepage Services section (`ExpertiseSection`).
 */
export function ClientLogosSection() {
  return (
    <section
      aria-label="Clients and organizations we have worked with"
      className="relative z-20 w-full overflow-x-clip border-t border-foreground/[0.06] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto mb-10 max-w-[1400px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_#9061F9]" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/65">
                Who We&apos;ve Built For
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Trusted by ambitious{' '}
              <span className="font-medium italic text-primary">
                brands &amp; institutions.
              </span>
            </h2>
          </div>

          <Link
            href="/work"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 bg-surface px-5 py-2.5 text-xs font-semibold text-foreground shadow-xs transition-all duration-300 hover:border-primary/40 hover:text-primary sm:text-sm"
          >
            <span>Explore all projects</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Seamless Dual-Half Marquee */}
      <div className="relative w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[10%] bg-gradient-to-r from-background to-transparent sm:w-[14%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[10%] bg-gradient-to-l from-background to-transparent sm:w-[14%]"
        />

        <div className="flex w-max items-center animate-logo-marquee">
          {FULL_TRACK.map((partner, index) => (
            <Link
              key={`${partner.id}-${index}`}
              href={partner.href}
              aria-hidden={index >= HALF_TRACK.length ? true : undefined}
              tabIndex={index >= HALF_TRACK.length ? -1 : undefined}
              className="group mr-5 flex shrink-0 items-center gap-4 rounded-2xl border border-foreground/[0.09] bg-surface px-5 py-3.5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md sm:mr-7 sm:px-6 sm:py-4"
            >
              <div className="relative flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-foreground/[0.06] bg-white p-1.5 sm:h-14 sm:w-[4.5rem]">
                <Image
                  src={`/work-logos/${encodeURIComponent(partner.logoFile)}`}
                  alt={`${partner.name} logo`}
                  width={72}
                  height={56}
                  loading="eager"
                  decoding="async"
                  className={cn(
                    'h-full w-full object-contain transition-transform duration-300 group-hover:scale-105',
                    partner.logoScaleClass
                  )}
                />
              </div>

              <div className="min-w-0 pr-1">
                <p className="font-heading whitespace-nowrap text-sm font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-base">
                  {partner.name}
                </p>
                <p className="mt-0.5 font-mono whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-[11px]">
                  {partner.sector}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
