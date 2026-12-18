/**
 * SERVICES OVERVIEW — Single source of truth for `/services`.
 *
 * Managing the Services page:
 *  - Hero copy & highlights    -> `SERVICES_HERO_CONTENT`
 *  - Disciplines & service cards -> `SERVICE_PILLARS`
 *  - Delivery workflow steps   -> `SERVICES_PROCESS`
 *  - Closing consultation CTA  -> `SERVICES_CTA_CONTENT`
 *
 * Adding, reordering, or updating any service card only requires editing
 * `SERVICE_PILLARS` below; the hero matrix, filter tabs, and Bento grids
 * derive automatically from this data.
 */

export type ServiceIconName =
  | 'Shapes'
  | 'LayoutGrid'
  | 'MousePointerClick'
  | 'Frame'
  | 'Play'
  | 'Code2'
  | 'Smartphone'
  | 'Laptop'
  | 'Component'
  | 'Cpu'
  | 'GitBranch'
  | 'ShoppingCart'
  | 'Terminal'
  | 'Cloud'
  | 'Database'
  | 'UserCheck'
  | 'Search'
  | 'FileText'
  | 'Megaphone'
  | 'Mail'
  | 'Settings2'
  | 'ShieldCheck'
  | 'LineChart'
  | 'MessagesSquare';

export interface ServiceCardSubItem {
  name: string;
  href: string;
}

export interface ServiceCardItem {
  number: string;
  name: string;
  href: string;
  shortDesc: string;
  tags: string[];
  icon: ServiceIconName;
  featured?: boolean;
  children?: ServiceCardSubItem[];
}

export interface ServicePillarOverview {
  id: 'design' | 'develop' | 'marketing' | 'support';
  number: string;
  title: string;
  bgWord: string;
  tagline: string;
  description: string;
  hubHref?: string;
  hubLabel?: string;
  previewImage: string;
  previewAlt: string;
  highlights: string[];
  services: ServiceCardItem[];
}

export interface ServicesProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const SERVICES_HERO_CONTENT = {
  eyebrow: 'Our Capabilities',
  headline: 'End-to-end digital systems built with',
  headlineHighlight: 'uncompromising precision.',
  description:
    'From brand identity and interactive interfaces to full-stack platforms, AI automation, and ongoing operations — every discipline under one roof.',
  primaryCta: { label: 'Start a Project', href: '/contact' },
  secondaryCta: { label: 'Explore All Services', href: '#services-catalog' },
  stats: [
    { label: 'Disciplines', value: '04' },
    { label: 'Core Services', value: '27' },
    { label: 'Delivery Model', value: 'End-to-End' },
  ],
} as const;

export const SERVICE_PILLARS: ServicePillarOverview[] = [
  {
    id: 'design',
    number: '01',
    title: 'Design',
    bgWord: 'DESIGN',
    tagline: 'Brand systems, UI architecture & motion craft',
    description:
      'In-house brand and product designers crafting distinctive visual languages, intuitive interfaces, and interactive motion systems.',
    hubHref: '/design',
    hubLabel: 'Explore Design Studio',
    previewImage:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80',
    previewAlt: 'Visual design system workspace and interface composition',
    highlights: ['Brand Systems', 'Figma Component Kits', 'Interactive Motion'],
    services: [
      {
        number: '01',
        name: 'Brand Identity',
        href: '/services/branding',
        shortDesc:
          'Cohesive visual identities, logo marks, typography systems, and brand guidelines engineered for recognition.',
        tags: ['Logo Systems', 'Guidelines', 'Visual Identity'],
        icon: 'Shapes',
        featured: true,
      },
      {
        number: '02',
        name: 'Web Design',
        href: '/services/web-design',
        shortDesc:
          'Editorial layouts, conversion-focused landing pages, and responsive marketing websites tailored to your audience.',
        tags: ['Responsive', 'Landing Pages', 'Design Systems'],
        icon: 'LayoutGrid',
      },
      {
        number: '03',
        name: 'UI/UX Design',
        href: '/services/ui-ux',
        shortDesc:
          'Research-backed user flows, interactive prototypes, and accessible component libraries for web and mobile apps.',
        tags: ['Prototyping', 'User Flows', 'Accessibility'],
        icon: 'MousePointerClick',
        featured: true,
      },
      {
        number: '04',
        name: 'Graphic Design',
        href: '/services/graphic-design',
        shortDesc:
          'High-impact campaign visuals, pitch decks, packaging, and digital brand collateral built for clarity.',
        tags: ['Campaign Art', 'Decks', 'Collateral'],
        icon: 'Frame',
      },
      {
        number: '05',
        name: 'Motion Design',
        href: '/services/motion-design',
        shortDesc:
          'Micro-interactions, scroll choreography, and kinetic product storytelling that bring interfaces to life.',
        tags: ['Micro-interactions', 'Framer Motion', 'Lottie'],
        icon: 'Play',
      },
    ],
  },
  {
    id: 'develop',
    number: '02',
    title: 'Develop',
    bgWord: 'DEVELOP',
    tagline: 'Full-stack apps, AI integration & enterprise platforms',
    description:
      'Production-grade websites, mobile apps, custom SaaS MVPs, AI workflows, and enterprise portals engineered for speed and scale.',
    previewImage:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    previewAlt: 'Software engineering architecture and collaborative product build',
    highlights: ['Next.js & TypeScript', 'iOS & Android', 'Cloud & AI Systems'],
    services: [
      {
        number: '01',
        name: 'Web Development',
        href: '/services/web-development',
        shortDesc:
          'Fast, SEO-ready web applications and custom portals built on modern React, Next.js, and edge infrastructure.',
        tags: ['Next.js', 'TypeScript', 'Full-Stack'],
        icon: 'Code2',
        featured: true,
      },
      {
        number: '02',
        name: 'Mobile Application Development',
        href: '/services/mobile-app-development',
        shortDesc:
          'Smooth cross-platform and native mobile apps featuring offline sync, push workflows, and biometric security.',
        tags: ['React Native', 'Flutter', 'Native APIs'],
        icon: 'Smartphone',
        featured: true,
        children: [
          {
            name: 'Android Application Development',
            href: '/services/android-app-development',
          },
          {
            name: 'iOS Application Development',
            href: '/services/ios-app-development',
          },
        ],
      },
      {
        number: '03',
        name: 'Desktop Application Development',
        href: '/services/desktop-app-development',
        shortDesc:
          'Cross-platform desktop tools and internal operations software tailored for Windows and macOS workflows.',
        tags: ['Cross-Platform', 'Offline-First', 'Desktop UI'],
        icon: 'Laptop',
      },
      {
        number: '04',
        name: 'UI / UX Engineering Services',
        href: '/services/ui-ux',
        shortDesc:
          'Design-to-code implementation translating Figma tokens into reusable, accessible UI component systems.',
        tags: ['Design Tokens', 'Component Kit', 'WCAG'],
        icon: 'Component',
      },
      {
        number: '05',
        name: 'Artificial Intelligence (AI) Integration',
        href: '/services/ai-integration',
        shortDesc:
          'Practical LLM workflows, document intelligence, and semantic search embedded directly into your product.',
        tags: ['LLM APIs', 'RAG Pipelines', 'Automation'],
        icon: 'Cpu',
        featured: true,
      },
      {
        number: '06',
        name: 'E-commerce Application & Management',
        href: '/services/ecommerce',
        shortDesc:
          'High-converting storefronts, custom checkout flows, and live inventory management built for online retail.',
        tags: ['Storefronts', 'Payments', 'Inventory'],
        icon: 'ShoppingCart',
      },
      {
        number: '07',
        name: 'AI Chatbot & Audio Bot Solutions',
        href: '/services/ai-chatbot',
        shortDesc:
          'Conversational support and voice-assisted agents integrated with your knowledge base and CRM tools.',
        tags: ['Support Bots', 'Voice Agents', 'CRM Sync'],
        icon: 'Terminal',
      },
      {
        number: '08',
        name: 'Cloud-Based Solutions & Deployment',
        href: '/services/cloud-deployment',
        shortDesc:
          'Resilient cloud architecture, automated CI/CD pipelines, and scalable container deployments.',
        tags: ['AWS / Vercel', 'CI/CD', 'Auto-Scaling'],
        icon: 'Cloud',
      },
      {
        number: '09',
        name: 'Enterprise Resource Planning (ERP)',
        href: '/services/erp',
        shortDesc:
          'Custom ERP modules unifying finance, procurement, warehousing, and multi-branch operations.',
        tags: ['Operations', 'Procurement', 'Reporting'],
        icon: 'Database',
      },
      {
        number: '10',
        name: 'Customer Relationship Management (CRM)',
        href: '/services/crm',
        shortDesc:
          'Tailored lead pipelines, automated follow-ups, and role-based client portals built around your sales cycle.',
        tags: ['Pipelines', 'Lead Tracking', 'Custom Portals'],
        icon: 'UserCheck',
      },
      {
        number: '11',
        name: 'Custom Software Development',
        href: '/services/custom-software-development',
        shortDesc:
          'Bespoke core software systems engineered around your exact domain logic, security, and scalability targets.',
        tags: ['Domain Driven', 'Microservices', 'Full IP Ownership'],
        icon: 'Code2',
        featured: true,
      },
      {
        number: '12',
        name: 'SaaS & MVP Development',
        href: '/services/saas-mvp-development',
        shortDesc:
          'Multi-tenant SaaS products and rapid 4–6 week startup MVPs with subscription billing and analytics.',
        tags: ['Multi-Tenant', 'Stripe Billing', 'Fast Launch'],
        icon: 'LayoutGrid',
        featured: true,
      },
      {
        number: '13',
        name: 'WordPress & WooCommerce Development',
        href: '/services/wordpress-woocommerce',
        shortDesc:
          'Lightweight custom Gutenberg themes, tailored plugins, and high-converting WooCommerce storefronts.',
        tags: ['Gutenberg', 'WooCommerce', 'Custom Plugins'],
        icon: 'ShoppingCart',
      },
      {
        number: '14',
        name: 'Cyber Security Solutions',
        href: '/services/cyber-security',
        shortDesc:
          'OWASP hardening, Edge WAF/DDoS protection, Zero-Trust IAM, encryption, and automated DevSecOps audits.',
        tags: ['OWASP Audits', 'Zero Trust', 'Cloudflare WAF'],
        icon: 'ShieldCheck',
        featured: true,
      },
    ],
  },
  {
    id: 'marketing',
    number: '03',
    title: 'Marketing',
    bgWord: 'MARKETING',
    tagline: 'Search visibility, content authority & conversion funnels',
    description:
      'Data-driven acquisition and retention strategies engineered to compound organic demand and turn traffic into pipeline.',
    hubHref: '/marketing',
    hubLabel: 'Explore Growth Hub',
    previewImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    previewAlt: 'Digital marketing analytics and campaign performance interface',
    highlights: ['Technical SEO', 'Content Funnels', 'Lifecycle Automation'],
    services: [
      {
        number: '01',
        name: 'SEO & Organic Growth',
        href: '/services/seo',
        shortDesc:
          'Technical site audits, structured schema, and search-intent content architecture built for sustainable rankings.',
        tags: ['Technical SEO', 'Core Vitals', 'Schema'],
        icon: 'Search',
        featured: true,
      },
      {
        number: '02',
        name: 'Content Strategy',
        href: '/services/content-strategy',
        shortDesc:
          'Editorial roadmaps, high-converting case studies, and authoritative landing copy tailored to buyer intent.',
        tags: ['Copywriting', 'Editorial', 'Case Studies'],
        icon: 'FileText',
      },
      {
        number: '03',
        name: 'Social Media Marketing',
        href: '/services/social-media',
        shortDesc:
          'Consistent creative direction, platform-native campaigns, and brand storytelling across key social channels.',
        tags: ['Campaigns', 'Brand Voice', 'Creative Assets'],
        icon: 'Megaphone',
      },
      {
        number: '04',
        name: 'Email Marketing',
        href: '/services/email-marketing',
        shortDesc:
          'Segmented onboarding flows, lifecycle campaigns, and retention sequences with clean deliverability.',
        tags: ['Lifecycle Flows', 'Segmentation', 'Retention'],
        icon: 'Mail',
      },
    ],
  },
  {
    id: 'support',
    number: '04',
    title: 'Support',
    bgWord: 'SUPPORT',
    tagline: 'Proactive maintenance, security, analytics & strategy',
    description:
      'Dedicated ongoing partnership keeping your digital infrastructure fast, protected, measured, and continuously evolving.',
    hubHref: '/support',
    hubLabel: 'Explore Support Hub',
    previewImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    previewAlt: 'Website telemetry, uptime monitoring, and analytics interface',
    highlights: ['Ongoing Maintenance', 'Hosting & SSL', 'Technical Advisory'],
    services: [
      {
        number: '01',
        name: 'Website Management',
        href: '/support/website-management',
        shortDesc:
          'Continuous updates, bug fixes, content refreshes, backups, and performance tuning without the overhead.',
        tags: ['Updates', 'Backups', 'Optimization'],
        icon: 'Settings2',
        featured: true,
      },
      {
        number: '02',
        name: 'Hosting & Security',
        href: '/support/hosting-security',
        shortDesc:
          'Managed server configuration, DNS/SSL orchestration, vulnerability patching, and smooth migrations.',
        tags: ['Infrastructure', 'SSL / DNS', 'Hardening'],
        icon: 'ShieldCheck',
      },
      {
        number: '03',
        name: 'Analytics & Reporting',
        href: '/support/analytics-reporting',
        shortDesc:
          'Actionable traffic, funnel, and SEO dashboards transforming raw telemetry into clear product decisions.',
        tags: ['Conversion Tracking', 'Dashboards', 'Insights'],
        icon: 'LineChart',
      },
      {
        number: '04',
        name: 'Consultation',
        href: '/support/consultation',
        shortDesc:
          'Focused technical architecture reviews, stack selection, and practical roadmaps before you build or scale.',
        tags: ['Architecture', 'Roadmapping', 'Tech Advisory'],
        icon: 'MessagesSquare',
      },
    ],
  },
];

export const SERVICES_PROCESS: ServicesProcessStep[] = [
  {
    step: '01',
    phase: 'Align',
    title: 'Discovery & Strategy',
    description:
      'Deep-dive into your business goals, user journeys, and technical constraints so we architect the right system from day one.',
    deliverables: ['Scope Architecture', 'User Flows', 'Tech Stack Plan'],
  },
  {
    step: '02',
    phase: 'Craft',
    title: 'Design & Prototype',
    description:
      'High-clarity interfaces, design systems, and interactive prototypes validated before writing production code.',
    deliverables: ['Visual Direction', 'UI System', 'Interactive Prototype'],
  },
  {
    step: '03',
    phase: 'Engineer',
    title: 'Develop & Build',
    description:
      'Clean TypeScript architecture, scalable APIs, automated testing, and responsive implementation tuned for Core Web Vitals.',
    deliverables: ['Production Build', 'API Integration', 'QA & Performance'],
  },
  {
    step: '04',
    phase: 'Scale',
    title: 'Launch & Grow',
    description:
      'Continuous monitoring, analytics instrumentation, SEO refinement, and iterative improvements after deployment.',
    deliverables: ['Deployment', 'Telemetry', 'Ongoing Support'],
  },
];

export const SERVICES_CTA_CONTENT = {
  badge: 'Need Guidance?',
  headline: 'Not sure which combination fits your roadmap?',
  description:
    'Book a focused strategy consultation or tell us what you are building — we will help scope the cleanest path forward.',
  primaryCta: { label: 'Start a Project', href: '/contact' },
  secondaryCta: { label: 'Book a Consultation', href: '/support/consultation' },
} as const;
