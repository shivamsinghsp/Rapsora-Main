'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { SERVICES_CTA_CONTENT, SERVICES_PROCESS } from '@/data/services-overview';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesProcess() {
  return (
    <section className="border-t border-foreground/[0.06] py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-14">
        {/* ── Header ── */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span>How We Deliver</span>
            </div>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              From brief to <span className="font-medium italic text-primary">brilliant</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every engagement follows a clear 4-stage architecture designed to reduce risk, ship fast, and keep improving after launch.
          </p>
        </div>

        {/* ── 4-Card Process Grid ── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {SERVICES_PROCESS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.6, ease: EASE, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-foreground/10 bg-surface p-6 shadow-sm"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-heading text-3xl font-bold tracking-tight text-primary">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-foreground/10 bg-background px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.phase}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <ul className="mt-6 space-y-1.5 border-t border-foreground/[0.06] pt-4">
                {item.deliverables.map((del) => (
                  <li
                    key={del}
                    className="flex items-center gap-2 font-mono text-[11px] font-medium text-foreground/80"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* ── Closing Consultation CTA Card ── */}
        <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-foreground/10 bg-foreground p-8 text-background shadow-2xl sm:p-12 lg:mt-24 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/30 blur-[110px]"
          />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/90">
                <MessageSquare className="h-3.5 w-3.5 text-primary" />
                <span>{SERVICES_CTA_CONTENT.badge}</span>
              </div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {SERVICES_CTA_CONTENT.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                {SERVICES_CTA_CONTENT.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={SERVICES_CTA_CONTENT.primaryCta.href}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:brightness-110"
              >
                <span>{SERVICES_CTA_CONTENT.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={SERVICES_CTA_CONTENT.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                {SERVICES_CTA_CONTENT.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
