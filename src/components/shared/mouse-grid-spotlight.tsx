'use client';

import { useEffect, useRef } from 'react';

const GRID_SIZE = 44;

/**
 * Interactive cursor-following light grid overlay.
 *
 * - Reveals a subtle architectural grid masked in a soft radial spotlight
 *   centered on the user's mouse pointer.
 * - Tracks both pointer movement and wheel/scroll events directly via DOM CSS
 *   variables inside `requestAnimationFrame` (zero React re-renders).
 * - Offsets the grid pattern by `window.scrollY % GRID_SIZE` so the grid
 *   physically scrolls alongside page content while staying locked to the pointer.
 */
export function MouseGridSpotlight() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof window === 'undefined') return;

    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    let pointerX = -999;
    let pointerY = -999;
    let hasPointer = false;
    let rafId = 0;

    const commit = () => {
      rafId = 0;
      if (!hasPointer) return;
      const scrollOffset = -(window.scrollY % GRID_SIZE);
      el.style.setProperty('--grid-x', `${pointerX}px`);
      el.style.setProperty('--grid-y', `${pointerY}px`);
      el.style.setProperty('--grid-scroll-y', `${scrollOffset}px`);
      el.style.opacity = '1';
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const updateFromCoords = (clientX: number, clientY: number) => {
      pointerX = clientX;
      pointerY = clientY;
      hasPointer = true;
      schedule();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      updateFromCoords(e.clientX, e.clientY);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.clientX || e.clientY) {
        updateFromCoords(e.clientX, e.clientY);
      } else {
        schedule();
      }
    };

    const onScroll = () => {
      if (hasPointer) schedule();
    };

    const onLeave = () => {
      hasPointer = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] hidden opacity-0 transition-opacity duration-300 lg:block"
      style={{
        // Crisp light architectural grid rendered strictly on open canvas behind content/cards
        backgroundImage: `
          linear-gradient(to right, rgba(144, 97, 249, 0.28) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(144, 97, 249, 0.28) 1px, transparent 1px),
          radial-gradient(250px circle at var(--grid-x, -999px) var(--grid-y, -999px), rgba(144, 97, 249, 0.09), transparent 74%)
        `,
        backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px, ${GRID_SIZE}px ${GRID_SIZE}px, 100% 100%`,
        backgroundPosition: '0px var(--grid-scroll-y, 0px), 0px var(--grid-scroll-y, 0px), 0 0',
        WebkitMaskImage:
          'radial-gradient(280px circle at var(--grid-x, -999px) var(--grid-y, -999px), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.55) 50%, rgba(0, 0, 0, 0) 78%)',
        maskImage:
          'radial-gradient(280px circle at var(--grid-x, -999px) var(--grid-y, -999px), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.55) 50%, rgba(0, 0, 0, 0) 78%)',
      }}
    />
  );
}
