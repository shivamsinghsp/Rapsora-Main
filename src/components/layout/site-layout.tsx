'use client';

import { motion } from 'framer-motion';
import { Header } from './header';
import { Footer } from './footer';
import { MouseGridSpotlight } from '@/components/shared/mouse-grid-spotlight';

interface SiteLayoutProps {
    children: React.ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
    return (
        <div className="relative isolate flex min-h-screen w-full flex-col bg-background">
            <MouseGridSpotlight />
            <Header />
            <motion.main
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex-1"
            >
                {children}
            </motion.main>
            <Footer />
        </div>
    );
}
