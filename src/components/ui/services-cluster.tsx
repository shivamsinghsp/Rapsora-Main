'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Cloud,
  Code2,
  Component,
  Cpu,
  Database,
  FileText,
  Frame,
  Globe,
  Laptop,
  LayoutGrid,
  LineChart,
  Mail,
  Megaphone,
  MessagesSquare,
  MousePointerClick,
  Play,
  Rocket,
  Search,
  Settings2,
  Shapes,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ServiceChildItem {
  id: string;
  name: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  href: string;
  image: string;
  alt: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
  isNew?: boolean;
  children?: ServiceChildItem[];
}

export interface CategoryData {
  id: 'design' | 'develop' | 'marketing' | 'support';
  heading: string;
  bgWord: string;
  description: string;
  hubHref: string;
  hubLabel: string;
  services: ServiceItem[];
}

export const CATEGORIES: CategoryData[] = [
  {
    id: 'design',
    heading: 'Design',
    bgWord: 'DESIGN',
    description:
      'Brand designers and web designers in-house crafting visuals to match your brand values.',
    hubHref: '/design',
    hubLabel: 'Explore Design Studio',
    services: [
      {
        id: 'brand-identity',
        number: '01',
        name: 'Brand Identity',
        shortDesc:
          'Cohesive visual identities, logo systems, typography, and brand guidelines built for instant recognition.',
        href: '/services/branding',
        image:
          'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1000&q=80',
        alt: 'Brand identity design palette, typography grid, and visual marks',
        tags: ['Logo Systems', 'Guidelines', 'Brand Voice'],
        icon: Shapes,
      },
      {
        id: 'web-design',
        number: '02',
        name: 'Web Design',
        shortDesc:
          'Editorial layouts, high-converting landing pages, and responsive marketing sites tailored to your brand.',
        href: '/services/web-design',
        image:
          'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80',
        alt: 'Modern responsive web design showcase with clean layout hierarchy',
        tags: ['Landing Pages', 'Responsive', 'Design Systems'],
        icon: LayoutGrid,
      },
      {
        id: 'ui-ux-design',
        number: '03',
        name: 'UI/UX Design',
        shortDesc:
          'Research-backed user flows, clickable Figma prototypes, and accessible interface systems for web and mobile.',
        href: '/services/ui-ux',
        image:
          'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80',
        alt: 'UI/UX product design wireframes and component systems workspace',
        tags: ['Prototyping', 'User Flows', 'Figma Kits'],
        icon: MousePointerClick,
      },
      {
        id: 'graphic-design',
        number: '04',
        name: 'Graphic Design',
        shortDesc:
          'High-impact campaign visuals, investor pitch decks, packaging, and crisp digital collateral.',
        href: '/services/graphic-design',
        image:
          'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80',
        alt: 'Bold creative graphic design composition with layered color gradients',
        tags: ['Campaign Art', 'Pitch Decks', 'Collateral'],
        icon: Frame,
      },
      {
        id: 'motion-design',
        number: '05',
        name: 'Motion Design',
        shortDesc:
          'Micro-interactions, scroll choreography, and kinetic product storytelling that make interfaces feel alive.',
        href: '/services/motion-design',
        image:
          'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
        alt: 'Kinetic 3D and motion design workspace highlighting smooth animation frames',
        tags: ['Micro-Interactions', 'Framer Motion', 'Lottie'],
        icon: Play,
      },
    ],
  },
  {
    id: 'develop',
    heading: 'Develop',
    bgWord: 'DEVELOP',
    description:
      'Our engineers build blazing-fast websites, custom software, SaaS MVPs, AI workflows, and enterprise apps engineered for growth.',
    hubHref: '/services#services-catalog',
    hubLabel: 'Explore All Engineering Services',
    services: [
      {
        id: 'web-development',
        number: '01',
        name: 'Web Development',
        shortDesc:
          'Sub-second Next.js applications, custom WordPress/CMS builds, and scalable backends built for high conversion and global performance.',
        href: '/services/web-development',
        image:
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
        alt: 'Full-stack TypeScript and Next.js web application development in editor',
        tags: ['Next.js 16', 'React 19', 'WordPress & APIs'],
        icon: Code2,
      },
      {
        id: 'mobile-app-development',
        number: '02',
        name: 'Mobile Application Development',
        shortDesc:
          'Smooth native and cross-platform mobile apps with offline sync, push workflows, and biometric security.',
        href: '/services/mobile-app-development',
        image:
          'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
        alt: 'Native Android and iOS mobile application interfaces',
        tags: ['React Native', 'Flutter', 'Native APIs'],
        icon: Smartphone,
        children: [
          {
            id: 'android-app',
            name: 'Android App Development',
            href: '/services/android-app-development',
          },
          {
            id: 'ios-app',
            name: 'iOS App Development',
            href: '/services/ios-app-development',
          },
        ],
      },
      {
        id: 'desktop-app',
        number: '03',
        name: 'Desktop Application Development',
        shortDesc:
          'Cross-platform desktop applications and internal tools crafted for Windows and macOS operations.',
        href: '/services/desktop-app-development',
        image:
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
        alt: 'Desktop workstation running native cross-platform software tools',
        tags: ['Electron / Tauri', 'Offline-First', 'Win & macOS'],
        icon: Laptop,
      },
      {
        id: 'ui-ux-services',
        number: '04',
        name: 'UI / UX Design Services',
        shortDesc:
          'Design-to-code implementation translating Figma tokens into reusable, accessible UI component kits.',
        href: '/services/ui-ux',
        image:
          'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1000&q=80',
        alt: 'Design system component engineering translating UI tokens to clean code',
        tags: ['Design Tokens', 'Component Kit', 'WCAG'],
        icon: Component,
      },
      {
        id: 'ai-integration',
        number: '05',
        name: 'Artificial Intelligence (AI) Integration Services',
        shortDesc:
          'Production LLM workflows, hybrid RAG knowledge bases, and intelligent automation embedded cleanly.',
        href: '/services/ai-integration',
        image:
          'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
        alt: 'AI model routing, RAG retrieval, and intelligent automation network',
        tags: ['OpenAI / Claude', 'RAG Pipelines', 'Automation'],
        icon: Cpu,
      },
      {
        id: 'ecommerce',
        number: '06',
        name: 'E-commerce Application and Website Management',
        shortDesc:
          'High-converting storefronts, custom checkout flows, payment gateways, and live omnichannel SKU sync.',
        href: '/services/ecommerce',
        image:
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
        alt: 'High-velocity e-commerce storefront and seamless payment checkout',
        tags: ['Headless Stores', 'Stripe / Razorpay', 'OMS Sync'],
        icon: ShoppingCart,
      },
      {
        id: 'ai-chatbot',
        number: '07',
        name: 'AI Chatbot and Audio Bot Solutions',
        shortDesc:
          'Sub-second conversational chat and WebRTC voice bots connected directly with your CRM and support.',
        href: '/services/ai-chatbot',
        image:
          'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80',
        alt: 'Real-time voice AI agent and conversational chatbot studio',
        tags: ['Voice Agents', 'WhatsApp & Web', 'CRM Sync'],
        icon: Bot,
      },
      {
        id: 'cloud-deployment',
        number: '08',
        name: 'Cloud-Based Solutions and Deployment Services',
        shortDesc:
          'Resilient AWS & GCP cloud infrastructure, Terraform IaC, Docker/Kubernetes, and zero-downtime CI/CD.',
        href: '/services/cloud-deployment',
        image:
          'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
        alt: 'Cloud server clusters and automated CI/CD deployment architecture',
        tags: ['AWS / GCP', 'Terraform', 'Zero Downtime'],
        icon: Cloud,
      },
      {
        id: 'erp',
        number: '09',
        name: 'Enterprise Resource Planning (ERP) Solutions',
        shortDesc:
          'Custom ERP platforms unifying double-entry finance, procurement, warehousing, and branch operations.',
        href: '/services/erp',
        image:
          'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80',
        alt: 'Enterprise ERP financial ledger, inventory, and supply chain operations',
        tags: ['Operations', 'Procurement', 'Multi-Branch'],
        icon: Database,
      },
      {
        id: 'crm',
        number: '10',
        name: 'Customer Relationship Management (CRM) Solutions',
        shortDesc:
          'Tailored sales pipelines, automated follow-ups, and role-based partner portals built around your funnel.',
        href: '/services/crm',
        image:
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sales team collaborating on custom CRM pipelines and client portals',
        tags: ['Lead Scoring', 'Automated Flows', 'Client Portals'],
        icon: UserCheck,
      },
      {
        id: 'custom-software-development',
        number: '11',
        name: 'Custom Software Development',
        shortDesc:
          'Bespoke domain-driven core software systems, workflow engines, and legacy modernizations built for 100% IP ownership.',
        href: '/services/custom-software-development',
        image:
          'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1000&q=80',
        alt: 'Bespoke custom software systems architecture and code engineering',
        tags: ['Domain Driven', 'Microservices', 'Full IP'],
        icon: Code2,
        isNew: true,
      },
      {
        id: 'saas-mvp-development',
        number: '12',
        name: 'SaaS & MVP Development',
        shortDesc:
          'Multi-tenant SaaS platforms and fast 4–6 week startup MVPs featuring subscription billing, roles, and live telemetry.',
        href: '/services/saas-mvp-development',
        image:
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
        alt: 'Multi-tenant SaaS analytics dashboard tracking subscriptions and activation',
        tags: ['Multi-Tenant', 'Stripe Billing', '4–6 Wk MVP'],
        icon: Rocket,
        isNew: true,
      },
      {
        id: 'wordpress-woocommerce',
        number: '13',
        name: 'WordPress & WooCommerce Development',
        shortDesc:
          'Lightweight custom Gutenberg block themes, tailored plugins, and fast WooCommerce storefronts built for conversion.',
        href: '/services/wordpress-woocommerce',
        image:
          'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=80',
        alt: 'Custom WordPress block theme and WooCommerce storefront engineering',
        tags: ['Block Themes', 'WooCommerce', 'Custom Plugins'],
        icon: Globe,
        isNew: true,
      },
      {
        id: 'cyber-security',
        number: '14',
        name: 'Cyber Security Solutions',
        shortDesc:
          'OWASP application hardening, Cloudflare WAF/DDoS protection, Zero-Trust IAM, encryption, and DevSecOps audits.',
        href: '/services/cyber-security',
        image:
          'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
        alt: 'Cyber security digital defense shield and zero-trust infrastructure protection',
        tags: ['OWASP Audits', 'Zero Trust', 'WAF & DDoS'],
        icon: ShieldCheck,
        isNew: true,
      },
    ],
  },
  {
    id: 'marketing',
    heading: 'Marketing',
    bgWord: 'MARKETING',
    description:
      'Data-driven growth strategies that compound over time to engineer sustainable revenue systems.',
    hubHref: '/marketing',
    hubLabel: 'Explore Growth Hub',
    services: [
      {
        id: 'seo-growth',
        number: '01',
        name: 'SEO & Organic Growth',
        shortDesc:
          'Technical audits, structured schema, and high-intent search architectures built to compound organic traffic.',
        href: '/services/seo',
        image:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
        alt: 'SEO search rankings and organic acquisition telemetry dashboard',
        tags: ['Technical SEO', 'Core Vitals', 'Schema'],
        icon: Search,
      },
      {
        id: 'content-strategy',
        number: '02',
        name: 'Content Strategy',
        shortDesc:
          'Editorial roadmaps, high-converting case studies, and authoritative copy crafted around buyer intent.',
        href: '/services/content-strategy',
        image:
          'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80',
        alt: 'Editorial content strategy planning and persuasive brand copywriting',
        tags: ['Copywriting', 'Editorial', 'Case Studies'],
        icon: FileText,
      },
      {
        id: 'social-media',
        number: '03',
        name: 'Social Media Marketing',
        shortDesc:
          'Platform-native creative direction, consistent brand storytelling, and performance campaign management.',
        href: '/services/social-media',
        image:
          'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80',
        alt: 'Multi-channel social media campaign visuals and engagement strategy',
        tags: ['Campaigns', 'Brand Voice', 'Creative Assets'],
        icon: Megaphone,
      },
      {
        id: 'email-marketing',
        number: '04',
        name: 'Email Marketing',
        shortDesc:
          'Segmented onboarding drips, lifecycle automation, and high-deliverability retention sequences.',
        href: '/services/email-marketing',
        image:
          'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1000&q=80',
        alt: 'Automated email lifecycle sequences and customer retention analytics',
        tags: ['Lifecycle Flows', 'Segmentation', 'Retention'],
        icon: Mail,
      },
    ],
  },
  {
    id: 'support',
    heading: 'Support',
    bgWord: 'SUPPORT',
    description:
      'Lean on our in-house team for ongoing support with your design, development, and growth needs.',
    hubHref: '/support',
    hubLabel: 'Explore Support Hub',
    services: [
      {
        id: 'website-management',
        number: '01',
        name: 'Website Management',
        shortDesc:
          'Continuous updates, bug fixes, content refreshes, backups, and performance tuning without overhead.',
        href: '/support/website-management',
        image:
          'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
        alt: 'Dedicated engineering operations team managing live websites and SLAs',
        tags: ['Updates', 'Backups', 'Optimization'],
        icon: Settings2,
      },
      {
        id: 'hosting-security',
        number: '02',
        name: 'Hosting & Security',
        shortDesc:
          'Managed server orchestration, DNS/SSL hardening, WAF protection, and seamless zero-downtime migrations.',
        href: '/support/hosting-security',
        image:
          'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Hardened cloud hosting security shield and SSL firewall protection',
        tags: ['Infrastructure', 'SSL / WAF', 'Hardening'],
        icon: ShieldCheck,
      },
      {
        id: 'analytics-reporting',
        number: '03',
        name: 'Analytics & Reporting',
        shortDesc:
          'Actionable traffic, funnel, and revenue telemetry transforming raw metrics into clear product decisions.',
        href: '/support/analytics-reporting',
        image:
          'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Executive analytics reporting charts tracking conversion and ROI',
        tags: ['Conversion Data', 'Dashboards', 'Insights'],
        icon: LineChart,
      },
      {
        id: 'consultation',
        number: '04',
        name: 'Consultation',
        shortDesc:
          'Focused technical architecture reviews, stack selection, and pragmatic roadmaps before you build or scale.',
        href: '/support/consultation',
        image:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Technical strategy consultation reviewing architecture roadmaps',
        tags: ['Architecture', 'Roadmapping', 'Tech Advisory'],
        icon: MessagesSquare,
      },
    ],
  },
];

const EASE_POWER4_OUT = [0.22, 1, 0.36, 1] as const;

interface ServicesClusterProps {
  categories?: CategoryData[];
  defaultCategoryId?: CategoryData['id'];
  className?: string;
}

export function ServicesCluster({
  categories = CATEGORIES,
  defaultCategoryId = 'design',
  className,
}: ServicesClusterProps) {
  const [activeCategoryId, setActiveCategoryId] =
    React.useState<CategoryData['id']>(defaultCategoryId);

  const activeCategory = React.useMemo(() => {
    return categories.find((c) => c.id === activeCategoryId) || categories[0];
  }, [categories, activeCategoryId]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      nextIndex = (index + 1) % categories.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = categories.length - 1;
    }
    if (nextIndex !== index) {
      setActiveCategoryId(categories[nextIndex].id);
      document.getElementById(`service-tab-${categories[nextIndex].id}`)?.focus();
    }
  };

  // Balanced grid configuration per card count so zero orphan slots appear:
  // - 14 cards (Develop): top 2 flagship cards (lg:col-span-3) + 12 grid cards (4x3 lg:col-span-2)
  // - 5 cards (Design): top 2 (lg:col-span-3) + bottom 3 (lg:col-span-2)
  // - 4 cards (Marketing / Support): clean 2x2 grid on sm+
  const serviceCount = activeCategory.services.length;
  const isBentoSixLayout = serviceCount === 14 || serviceCount === 5;
  const gridClass = isBentoSixLayout
    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-6'
    : 'grid-cols-1 sm:grid-cols-2';

  return (
    <section
      id="services"
      aria-label="Services and Capabilities"
      className={cn(
        'relative w-full py-20 lg:py-28 px-5 sm:px-8 lg:px-14 overflow-x-clip',
        className
      )}
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_POWER4_OUT }}
            className="flex items-center gap-3.5"
          >
            <div className="relative flex h-3 w-3 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_12px_#9061F9]" />
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground">
              Our Services
            </h2>
          </motion.div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-surface px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 w-fit"
          >
            <span>Explore Full Services Directory</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ── 4 Discipline Selector Tabs (Design / Develop / Marketing / Support) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: EASE_POWER4_OUT }}
          className="mb-10 lg:mb-14"
        >
          <div
            role="tablist"
            aria-label="Service categories"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {categories.map((cat, idx) => {
              const isActive = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  id={`service-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-tabpanel-${cat.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCategoryId(cat.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    'relative group flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 rounded-2xl border text-left transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer',
                    isActive
                      ? 'border-primary/40 text-primary-foreground shadow-[0_12px_30px_rgba(144,97,249,0.22)]'
                      : 'border-foreground/10 bg-surface text-foreground/75 hover:border-primary/30 hover:text-foreground'
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-primary rounded-2xl z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <div className="relative z-10 min-w-0">
                    <span
                      className={cn(
                        'block font-mono text-[10px] sm:text-[11px] uppercase tracking-wider mb-1',
                        isActive ? 'text-white/75' : 'text-muted-foreground'
                      )}
                    >
                      0{idx + 1} / Pillar
                    </span>
                    <span className="block font-heading text-lg sm:text-2xl lg:text-[1.65rem] font-bold tracking-tight truncate">
                      {cat.heading}
                    </span>
                  </div>

                  <span
                    className={cn(
                      'relative z-10 font-mono text-xs font-bold px-2.5 py-1 rounded-full shrink-0',
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-secondary text-foreground/75'
                    )}
                  >
                    {String(cat.services.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Active Section Banner & Card Grid ── */}
        <div
          id={`service-tabpanel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeCategory.id}`}
          className="relative w-full"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: EASE_POWER4_OUT }}
            >
              {/* Discipline Intro Header with Watermark */}
              <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-surface/80 p-6 sm:p-8 lg:p-10 mb-6 sm:mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute right-6 top-1/2 -translate-y-1/2 font-heading text-[4.5rem] sm:text-[7rem] lg:text-[9rem] font-black uppercase tracking-tighter text-foreground/[0.04] leading-none"
                >
                  {activeCategory.bgWord}
                </span>

                <div className="relative z-10 max-w-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                      {activeCategory.heading}
                    </h3>
                    <span className="rounded-full bg-primary/10 border border-primary/25 px-3 py-1 font-mono text-xs font-semibold text-primary">
                      {activeCategory.services.length} Services
                    </span>
                  </div>
                  <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed">
                    {activeCategory.description}
                  </p>
                </div>

                <Link
                  href={activeCategory.hubHref}
                  className="relative z-10 group inline-flex items-center gap-2.5 rounded-full bg-foreground text-background px-5 py-3 text-xs sm:text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors duration-300 w-fit shrink-0"
                >
                  <span>{activeCategory.hubLabel}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              {/* Responsive Service Cards Grid */}
              <div className={cn('grid gap-5 sm:gap-6', gridClass)}>
                {activeCategory.services.map((service, idx) => {
                  const Icon = service.icon;
                  const isWideBentoCard = isBentoSixLayout && idx < 2;
                  const spanClass = isBentoSixLayout
                    ? isWideBentoCard
                      ? 'lg:col-span-3'
                      : 'lg:col-span-2'
                    : '';

                  return (
                    <motion.article
                      key={service.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(idx * 0.04, 0.36),
                        ease: EASE_POWER4_OUT,
                      }}
                      className={cn(
                        'group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-[0_20px_48px_rgba(144,97,249,0.12)]',
                        spanClass
                      )}
                    >
                      {/* Clickable Card Image */}
                      <Link
                        href={service.href}
                        aria-label={`Open ${service.name}`}
                        className={cn(
                          'relative block w-full overflow-hidden bg-neutral-900 shrink-0 focus-visible:outline-none',
                          isWideBentoCard ? 'aspect-[16/9]' : 'aspect-[16/10]'
                        )}
                      >
                        <Image
                          src={service.image}
                          alt={service.alt}
                          fill
                          sizes={
                            isWideBentoCard
                              ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw'
                              : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                          }
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15" />

                        {/* Card Top Badges */}
                        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2 z-10">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-mono font-bold text-white">
                              <span className="text-primary">{service.number}</span>
                              <span className="text-white/35" aria-hidden="true">
                                /
                              </span>
                              <span className="font-sans font-medium text-white/90">
                                {activeCategory.heading}
                              </span>
                            </span>
                            {service.isNew && (
                              <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
                                New
                              </span>
                            )}
                          </div>

                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black/50 backdrop-blur-md border border-white/15 text-white transition-all duration-300 group-hover:bg-primary group-hover:border-primary">
                            <Icon className="w-4 h-4" />
                          </span>
                        </div>
                      </Link>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <Link
                            href={service.href}
                            className="block focus-visible:outline-none"
                          >
                            <h4
                              className={cn(
                                'font-heading font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300 leading-snug mb-2.5',
                                isWideBentoCard
                                  ? 'text-xl sm:text-2xl'
                                  : 'text-lg sm:text-xl'
                              )}
                            >
                              {service.name}
                            </h4>
                          </Link>

                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                            {service.shortDesc}
                          </p>

                          {/* Sub-links (e.g., Android & iOS under Mobile Application Development) */}
                          {service.children && service.children.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {service.children.map((child) => (
                                <Link
                                  key={child.id}
                                  href={child.href}
                                  className="inline-flex items-center gap-1 rounded-full bg-primary/10 border border-primary/25 px-3 py-1 text-[11px] font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                                >
                                  <span>{child.name}</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>

                        <div>
                          {/* Capability Chips */}
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-secondary/80 border border-border/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Card Footer Link */}
                          <Link
                            href={service.href}
                            className="flex items-center justify-between pt-3.5 border-t border-foreground/[0.07] focus-visible:outline-none"
                          >
                            <span className="text-xs sm:text-sm font-semibold text-foreground/80 group-hover:text-primary transition-colors">
                              Explore service
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground group-hover:rotate-45">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
