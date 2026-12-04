'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import ContactWithGlobe, { type ContactLink } from '@/components/ui/contact-with-globe';
import { siteConfig } from '@/constants/site';

const { email, phone, address } = siteConfig;

const CONTACT_LINKS: ContactLink[] = [
    { icon: Mail, label: email, href: `mailto:${email}` },
    ...(phone ? [{ icon: Phone, label: phone, href: `tel:${phone.replace(/\s/g, '')}` }] : []),
    ...(address
        ? [
              {
                  icon: MapPin,
                  label: [address.city, address.state, address.country].filter(Boolean).join(', '),
                  href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      [address.line1, address.city, address.zip].filter(Boolean).join(', ')
                  )}`,
              },
          ]
        : []),
];

/**
 * Contact page hero + form, rendered in the dark theme to match the design.
 * The `dark` wrapper scopes Tailwind's `dark:` variants to this section only.
 */
export function ContactGlobeSection() {
    return (
        <div className="dark">
            <ContactWithGlobe
                contactLinks={CONTACT_LINKS}
                fallbackEmail={email}
                className="pt-40 lg:pt-44 pb-24"
            />
        </div>
    );
}
