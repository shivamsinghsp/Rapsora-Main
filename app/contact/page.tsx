import { ContactGlobeSection } from '@/components/sections/contact/contact-globe-section';
import { StudioInfo } from '@/components/sections/contact/studio-info';
import { FaqAccordion } from '@/components/sections/contact/faq-accordion';

export const metadata = {
    title: 'Contact Us | RapSora',
    description: 'Get in touch to work on your next award-winning digital project.',
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-hidden">
            {/* 1. Contact hero, channels, globe + message form */}
            <ContactGlobeSection />

            {/* 2. Physical Studio Presence / Trust Builder */}
            <StudioInfo />

            {/* 3. Anticipatory FAQs */}
            <FaqAccordion />
        </main>
    );
}
