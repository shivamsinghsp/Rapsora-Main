import { getShowcaseSlides } from '@/data/hero-showcase';
import { ShowcaseHero } from './showcase-hero/showcase-hero';

/**
 * Homepage hero: a showcase carousel of featured projects.
 *
 * To manage it:
 *   - choose / order / word the slides → `showcase` block per project in src/data/projects.ts
 *   - autoplay, timing, labels, colour themes → src/data/hero-showcase.ts
 *   - layout and controls → ./showcase-hero/showcase-hero.tsx
 */
export function HeroSection() {
    return <ShowcaseHero slides={getShowcaseSlides()} />;
}
