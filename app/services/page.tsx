import type { Metadata } from 'next';
import { ServicesOverviewClient } from '@/components/services/services-overview-client';

export const metadata: Metadata = {
  title: 'Services | Design, Development, Marketing & Support',
  description:
    'Explore RapSora Technologies services across brand & UI/UX design, full-stack web & mobile engineering, AI integration, SEO marketing, and ongoing support.',
};

export default function ServicesPage() {
  return <ServicesOverviewClient />;
}
