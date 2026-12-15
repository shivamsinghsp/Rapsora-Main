'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WorkHero } from '@/components/sections/work/work-hero';
import { WorkGrid } from '@/components/sections/work/work-grid';
import { LetWorkMarquee } from '@/components/sections/work/work-marquee';
import type { WorkItem } from '@/types';

export function WorkClient({
    works = [],
}: {
    works?: WorkItem[];
    categories?: Record<string, number>;
}) {
    const safeWorks = useMemo(() => (Array.isArray(works) ? works : []), [works]);
    const [activeTag, setActiveTag] = useState<string>('All');
    const pendingProjectRef = useRef<string | null>(null);

    const tagOptions = useMemo(() => {
        const counts = new Map<string, number>();
        safeWorks.forEach((work) => {
            work.tags?.forEach((tag) => {
                counts.set(tag, (counts.get(tag) ?? 0) + 1);
            });
        });
        return Array.from(counts.entries()).map(([label, count]) => ({ label, count }));
    }, [safeWorks]);

    const filteredWorks = useMemo(() => {
        if (activeTag === 'All') {
            return safeWorks;
        }
        return safeWorks.filter((work) => work.tags?.includes(activeTag));
    }, [safeWorks, activeTag]);

    useEffect(() => {
        const projectId = pendingProjectRef.current;
        if (!projectId) return;
        const target = document.getElementById(`project-${projectId}`);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            pendingProjectRef.current = null;
        }
    }, [filteredWorks]);

    const handleInspectProject = (projectId: string) => {
        const isVisible = filteredWorks.some((item) => item._id === projectId);
        if (!isVisible) {
            pendingProjectRef.current = projectId;
            setActiveTag('All');
            return;
        }

        const target = document.getElementById(`project-${projectId}`);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="flex flex-col w-full relative">
            {/* Work Hero */}
            <WorkHero
                works={safeWorks}
                tags={tagOptions}
                activeTag={activeTag}
                onTagChange={setActiveTag}
                onInspectProject={handleInspectProject}
            />

            {/* Portfolio Grid */}
            <motion.div
                id="work-showcase-grid"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full scroll-mt-28 px-4 sm:px-6 lg:px-12 mx-auto max-w-[1920px] pb-12 lg:pb-24 pt-2 lg:pt-6"
            >
                {filteredWorks.length === 0 ? (
                    <div className="text-center py-20 text-foreground/40 font-medium">
                        No projects match this capability filter.
                    </div>
                ) : (
                    <WorkGrid works={filteredWorks} />
                )}
            </motion.div>

            {/* Let's work together Marquee */}
            <LetWorkMarquee />
        </div>
    );
}
