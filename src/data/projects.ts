import type { ShowcaseMotif, ShowcaseTheme } from './hero-showcase';

/**
 * PROJECTS — single source of truth for RapSora's case studies.
 *
 * Used by the homepage hero showcase, the "Our Work" rail, the work page
 * and the featured-work sections.
 *
 * To feature a project in the homepage hero, give it a `showcase` block
 * with `enabled: true`. Everything else in the hero is derived from the
 * project, so adding or reordering a slide is a data-only change.
 * Hero timing (autoplay, interval) and colour themes live in
 * ./hero-showcase.ts. Full guide: ./HERO-SHOWCASE.md.
 */

/** A contextual photo for a hero slide. */
export interface ShowcasePhoto {
    src: string;
    /** Describe what the photo shows (read by screen readers). */
    alt: string;
    /** Short label on the photo card, e.g. "Fresh supply, tracked live". */
    caption?: string;
}

/** Optional homepage-hero settings for a project. */
export interface ProjectShowcase {
    /** Show this project as a slide in the homepage hero. */
    enabled: boolean;
    /** Slide position; lower numbers come first. */
    order: number;
    /** Card heading. Defaults to "<title> — <subtitle>". */
    headline?: string;
    /** Card text. Defaults to `description`. Keep it to ~3–5 lines. */
    summary?: string;
    /** Screenshot shown on the laptop (16:10, top of the page). Defaults to `image`. */
    desktopImage?: string;
    /** Optional mobile screenshot; adds a phone next to the laptop. */
    mobileImage?: string;
    /**
     * Optional photo that sets the scene for the project (its industry,
     * product or people), shown as a floating card beside the laptop.
     * Any https URL from an allowed image host works (next.config.ts):
     * Unsplash, Cloudinary. Wide (4:3) photos crop best.
     */
    photo?: ShowcasePhoto;
    /** Background colour theme for the slide (see SHOWCASE_THEMES). */
    theme: ShowcaseTheme;
    /** Optional background illustration motif (defaults to theme motif). */
    motif?: ShowcaseMotif;
    /** Optional oversized ghost word in the backdrop (defaults to first category). */
    backdropWord?: string;
    /** Public URL of the live product; adds a "Visit live site" button. */
    liveUrl?: string;
}

export interface Project {
    id: string;
    title: string;
    subtitle: string;
    category: string;
    description: string;
    image: string;
    video?: string;
    link: string;
    color: string;
    year: string;
    client: string;
    tags: string[];
    metric?: string;
    metricLabel?: string;
    /** Homepage hero slide settings (omit to keep the project out of the hero). */
    showcase?: ProjectShowcase;
}

export const PROJECTS: Project[] = [
    {
        id: 'takesmart',
        title: 'Take Smart',
        subtitle: 'Digitizing a modern grocery supply chain business',
        category: 'Supply Chain, Web Platform & Operations',
        description: 'We built a scalable digital platform for Take Smart, streamlining their grocery supply chain operations from inventory management to order flow. The focus was on efficiency, real-time tracking, and seamless vendor coordination — enabling faster deliveries and improved business control.',
        image: 'https://res.cloudinary.com/dswzqgdf3/image/upload/v1775830467/Screenshot_2026-04-10_194327_iovu8h.png',
        link: '/work',
        color: '#22C55E',
        year: '2026',
        client: 'Take Smart',
        tags: ['Platform', 'Automation', 'Operations'],
        metric: '↑ 3x order efficiency',
        metricLabel: 'Operational boost',
        showcase: {
            enabled: true,
            order: 1,
            headline: 'Take Smart — digitizing a modern grocery supply chain',
            theme: 'mint',
            motif: 'logistics',
            backdropWord: 'SUPPLY CHAIN',
            photo: {
                src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=80&auto=format&fit=crop',
                alt: 'Fresh fruit and vegetables stacked on supermarket shelves',
                caption: 'Grocery supply, tracked end to end',
            },
        },
    },
    {
        id: 'hridika-jewellers',
        title: 'Hridika Jewels',
        subtitle: 'Elevating a luxury jewellery brand into a premium digital experience',
        category: 'Luxury E-commerce, Branding & Experience',
        description: 'We crafted a refined digital presence for Hridika Jewels, blending elegance with high-conversion design. From showcasing intricate collections to building a seamless shopping journey, the platform was designed to enhance brand perception and drive premium customer engagement.',
        image: 'https://res.cloudinary.com/dswzqgdf3/image/upload/v1775830631/Screenshot_2026-04-10_194702_xghxy8.png',
        link: '/work',
        color: '#D4AF37',
        year: '2026',
        client: 'Hridika Jewels',
        tags: ['E-commerce', 'Branding', 'Luxury'],
        metric: '↑ 2x conversions',
        metricLabel: 'Sales growth',
        showcase: {
            enabled: true,
            order: 3,
            headline: 'Hridika Jewels — a luxury jewellery brand, made digital',
            theme: 'blush',
            motif: 'facets',
            backdropWord: 'ATELIER',
            photo: {
                src: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=80&auto=format&fit=crop',
                alt: 'Fine jewellery displayed on a soft background',
                caption: 'Luxury collections, sold online',
            },
        },
    },
    {
        id: 'shynr-consultancy',
        title: 'Shynr',
        subtitle: 'Building a modern hiring & consultancy experience',
        category: 'Website, Branding & Lead Generation',
        description: 'We developed a complete digital platform for Shynr, a hiring and consultancy company based in Kanpur — focusing on streamlined candidate acquisition, employer engagement, and high-conversion landing experiences. The system was designed to simplify hiring workflows while maximizing lead generation.',
        image: 'https://res.cloudinary.com/dswzqgdf3/image/upload/v1775830491/Screenshot_2026-04-10_194442_pb0g8z.png',
        link: '/work',
        color: '#0EA5E9',
        year: '2026',
        client: 'Shynr',
        tags: ['Website', 'UI/UX', 'Automation'],
        metric: '↑ 180% applications',
        metricLabel: 'Application rate',
        showcase: {
            enabled: true,
            order: 2,
            headline: 'Shynr — a modern hiring & consultancy experience',
            theme: 'sky',
            motif: 'network',
            backdropWord: 'TALENT',
            photo: {
                src: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&q=80&auto=format&fit=crop',
                alt: 'Smiling professional in a modern office',
                caption: 'Candidates and employers, matched',
            },
        },
    },
    {
        id: 'kanpur-architect',
        title: 'Kanpur Architect',
        subtitle: 'Crafting a high-end digital portfolio for architectural excellence',
        category: 'Architecture, Portfolio & Web Design',
        description: 'We designed a modern, minimalistic digital showcase for Kanpur Architect, presenting structural designs, spatial planning, and residential projects with elegance and high visual clarity to attract premium architectural clients.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80&auto=format&fit=crop',
        link: '/work',
        color: '#8046F4',
        year: '2026',
        client: 'Kanpur Architect',
        tags: ['Architecture', 'Website', 'UI/UX'],
        metric: '↑ 2.8x inquiries',
        metricLabel: 'Project inquiries',
        showcase: {
            enabled: true,
            order: 4,
            headline: 'Kanpur Architect — a high-end portfolio for architecture',
            theme: 'sand',
            motif: 'blueprint',
            backdropWord: 'ARCHITECTURE',
            photo: {
                src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80&auto=format&fit=crop',
                alt: 'Architectural drawings and plans on a desk',
                caption: 'Plans to portfolio',
            },
        },
    },
    {
        id: 'pledge-up',
        title: 'PLEDGE',
        subtitle: 'Unified digital governance platform for enterprise growth',
        category: 'GovTech, Enterprise Platform & Governance',
        description: 'We designed a unified digital governance platform for PLEDGE (Promoting Leadership and Enterprise for Development of Growth Engines) with DIEPA, Govt. of UP — connecting industrial parks, policy workflows, and enterprise growth.',
        image: '/images/PLEDGE Unified Digital Governance Platform.png',
        link: '/work',
        color: '#F97316',
        year: '2026',
        client: 'PLEDGE · DIEPA',
        tags: ['GovTech', 'Platform', 'Governance'],
        metric: 'Unified Gov Portal',
        metricLabel: 'Enterprise governance',
        showcase: {
            enabled: true,
            order: 5,
            headline: 'PLEDGE — unified digital governance for enterprise growth',
            theme: 'civic',
            motif: 'network',
            backdropWord: 'GOVERNANCE',
            photo: {
                src: '/images/pledge-industrial-park.jpg',
                alt: 'Modern planned industrial enterprise park with landscaped tree-lined avenue',
                caption: 'Enterprise hubs, governed',
            },
        },
    }
];
