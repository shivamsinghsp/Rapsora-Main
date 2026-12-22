import { PROJECTS, type Project, type ShowcasePhoto } from './projects';

/**
 * Homepage hero — project showcase settings.
 *
 * Which projects appear, and in what order, is set per project in
 * ./projects.ts (`showcase` block). This file holds everything else:
 * carousel behaviour and the colour themes a slide can use.
 */

export const HERO_SHOWCASE_SETTINGS = {
    /** Advance slides automatically. Visitors can always pause. */
    autoplay: true,
    /** Time each slide stays on screen while playing (ms). */
    interval: 3500,
    /** Pause while the pointer is over the hero or a control has focus. */
    pauseOnHover: true,
    /** Hide slides beyond this count (keeps the hero focused). */
    maxSlides: 6,
    /** Visible label above the card heading. */
    eyebrow: 'Featured work',
    /** Page heading for search engines and screen readers. */
    srHeading: 'RapSora Technologies — digital products we have designed and built',
    /** Link texts on the card. */
    caseStudyLabel: 'View case study',
    liveSiteLabel: 'Visit live site',
} as const;

export type ShowcaseMotif = 'blueprint' | 'logistics' | 'facets' | 'network' | 'editorial';

/**
 * Slide colour themes. Each is a soft pastel backdrop (as in the reference
 * design) with a matching deep `ink` for the heading and buttons.
 * Add a theme here, then use its name in a project's `showcase.theme`.
 */
export const SHOWCASE_THEMES = {
    sky: {
        background: 'linear-gradient(120deg, #dfeefe 0%, #c9def6 38%, #e5e4fb 72%, #efd9f7 100%)',
        glowA: 'rgba(125, 182, 255, 0.55)',
        glowB: 'rgba(214, 170, 255, 0.45)',
        ink: '#173a8a',
        defaultMotif: 'network' as ShowcaseMotif,
    },
    blush: {
        background: 'linear-gradient(120deg, #fbe0ea 0%, #f6d3e4 35%, #fbe8ea 70%, #fff3ea 100%)',
        glowA: 'rgba(255, 160, 196, 0.5)',
        glowB: 'rgba(255, 214, 170, 0.5)',
        ink: '#7a1f4b',
        defaultMotif: 'facets' as ShowcaseMotif,
    },
    lavender: {
        background: 'linear-gradient(120deg, #ece4ff 0%, #ddd2fb 38%, #ece6fd 70%, #f8eefc 100%)',
        glowA: 'rgba(160, 120, 255, 0.45)',
        glowB: 'rgba(255, 190, 235, 0.4)',
        ink: '#3b1f86',
        defaultMotif: 'editorial' as ShowcaseMotif,
    },
    mint: {
        background: 'linear-gradient(120deg, #def7ec 0%, #cdeee2 36%, #e2f4f4 70%, #eef6e3 100%)',
        glowA: 'rgba(110, 220, 170, 0.45)',
        glowB: 'rgba(150, 210, 255, 0.4)',
        ink: '#0f5a3f',
        defaultMotif: 'logistics' as ShowcaseMotif,
    },
    sand: {
        background: 'linear-gradient(120deg, #f7efe2 0%, #efe3d0 38%, #f5ece4 70%, #fbf4ea 100%)',
        glowA: 'rgba(230, 190, 120, 0.45)',
        glowB: 'rgba(240, 170, 150, 0.35)',
        ink: '#5c3b12',
        defaultMotif: 'blueprint' as ShowcaseMotif,
    },
    civic: {
        background: 'linear-gradient(120deg, #fff2e2 0%, #fce5ce 36%, #edf3fb 72%, #e6f4ea 100%)',
        glowA: 'rgba(249, 115, 22, 0.32)',
        glowB: 'rgba(22, 163, 74, 0.28)',
        ink: '#0d2b5b',
        defaultMotif: 'network' as ShowcaseMotif,
    },
} as const;

export type ShowcaseTheme = keyof typeof SHOWCASE_THEMES;

/** Everything one hero slide needs, resolved from a project. */
export interface ShowcaseSlide {
    id: string;
    client: string;
    category: string;
    year: string;
    headline: string;
    summary: string;
    desktopImage: string;
    mobileImage?: string;
    photo?: ShowcasePhoto;
    theme: (typeof SHOWCASE_THEMES)[ShowcaseTheme];
    motif: ShowcaseMotif;
    backdropWord: string;
    accent: string;
    tags: string[];
    metric?: string;
    metricLabel?: string;
    caseStudyHref: string;
    liveUrl?: string;
}

function toSlide(project: Project): ShowcaseSlide {
    const s = project.showcase!;
    const theme = SHOWCASE_THEMES[s.theme] ?? SHOWCASE_THEMES.lavender;
    const defaultWord = (project.category.split(',')[0] || project.tags[0] || project.client).trim().toUpperCase();
    return {
        id: project.id,
        client: project.client,
        category: project.category,
        year: project.year,
        headline: s.headline ?? `${project.title} — ${project.subtitle}`,
        summary: s.summary ?? project.description,
        desktopImage: s.desktopImage ?? project.image,
        mobileImage: s.mobileImage,
        photo: s.photo,
        theme,
        motif: s.motif ?? theme.defaultMotif,
        backdropWord: (s.backdropWord ?? defaultWord).toUpperCase(),
        accent: project.color,
        tags: project.tags,
        metric: project.metric,
        metricLabel: project.metricLabel,
        caseStudyHref: project.link,
        liveUrl: s.liveUrl,
    };
}

/**
 * Development-only checks: a slide that is set up wrong is reported in the
 * `npm run dev` terminal instead of failing silently.
 */
function warnAboutSetup(projects: Project[]) {
    if (process.env.NODE_ENV === 'production') return;
    const seen = new Map<number, string>();
    for (const p of projects) {
        const s = p.showcase!;
        const where = `[hero showcase] "${p.id}"`;
        if (!(s.theme in SHOWCASE_THEMES)) {
            console.warn(`${where}: unknown theme "${s.theme}". Use one of: ${Object.keys(SHOWCASE_THEMES).join(', ')}.`);
        }
        if (!(s.desktopImage ?? p.image)) console.warn(`${where}: no screenshot (set showcase.desktopImage or image).`);
        if (s.photo && !s.photo.alt) console.warn(`${where}: photo needs alt text.`);
        const other = seen.get(s.order);
        if (other) console.warn(`${where}: shares order ${s.order} with "${other}".`);
        seen.set(s.order, p.id);
    }
}

/** Enabled showcase projects, in `showcase.order`. */
export function getShowcaseSlides(projects: Project[] = PROJECTS): ShowcaseSlide[] {
    const enabled = projects.filter((p) => p.showcase?.enabled);
    warnAboutSetup(enabled);
    return enabled
        .sort((a, b) => a.showcase!.order - b.showcase!.order)
        .slice(0, HERO_SHOWCASE_SETTINGS.maxSlides)
        .map(toSlide);
}
