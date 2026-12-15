'use client';

import { motion, useAnimation } from 'framer-motion';
import { Linkedin, Plus } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/constants/site';
import { useState, useEffect } from 'react';

const TEAM = [
    {
        hook: 'VIRAL ARCHITECT',
        name: 'Xxxx Xxxx',
        role: 'Co-Founder',
        image: '/images/blank-portrait.png',
    },
    {
        hook: 'RETENTION SURGEON',
        name: 'Xxxx Xxxx',
        role: 'Co-Founder',
        image: '/images/blank-portrait.png',
    },
    {
        hook: 'NEURAL NARRATIVE',
        name: 'Xxxx Xxxx',
        role: 'Lead Architect',
        image: '/images/blank-portrait.png',
    },
    {
        hook: 'GROWTH CATALYST',
        name: 'Xxxx Xxxx',
        role: 'Growth Lead',
        image: '/images/blank-portrait.png',
    },
    {
        hook: 'PATTERN BREAKER',
        name: 'Xxxx Xxxx',
        role: 'Behavioral Dev',
        image: '/images/blank-portrait.png',
    }
];

// Double the team for seamless infinite scroll
const INFINITE_TEAM = [...TEAM, ...TEAM, ...TEAM];

export function AboutTeam() {
    const controls = useAnimation();
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (isDragging) {
            controls.stop();
            return;
        }
        controls.start({
            x: ["0%", "-33.3333%"],
            transition: {
                duration: 22,
                repeat: Infinity,
                ease: "linear"
            }
        });
    }, [isDragging, controls]);

    return (
        <section id="team" className="w-full py-16 sm:py-20 lg:py-28 overflow-hidden border-t border-black/5">
            <div className="container mx-auto px-6">
                {/* Minimalist Header */}
                <div className="flex flex-col items-center text-center mb-10 sm:mb-12 lg:mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="px-4 py-1.5 rounded-full border border-black/5 bg-gray-50 mb-6"
                    >
                        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-foreground/60">THE ADVISORS</span>
                    </motion.div>

                    <motion.h3
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[0.95] tracking-tight"
                    >
                        Multiple personalities, <br />
                        <span className="text-[#9061F9] italic font-medium">Zero egos.</span>
                    </motion.h3>
                </div>
            </div>

            {/* Draggable Infinite Carousel */}
            <div className="relative w-full flex overflow-hidden py-12 sm:py-16 lg:py-20 px-4 cursor-grab active:cursor-grabbing">
                <motion.div
                    animate={controls}
                    drag="x"
                    dragConstraints={{ left: -1400, right: 0 }}
                    onDragStart={() => setIsDragging(true)}
                    onDragEnd={() => setIsDragging(false)}
                    className="flex w-max shrink-0 gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10"
                >
                    {INFINITE_TEAM.map((member, i) => (
                        <div
                            key={i}
                            className={`relative w-[200px] sm:w-[220px] md:w-[240px] lg:w-[260px] shrink-0 aspect-[1/1.25] rounded-[20px] lg:rounded-[24px] overflow-hidden group bg-white border border-black/5
                                ${i % 2 === 0 ? 'translate-y-6 sm:translate-y-8 lg:translate-y-12' : '-translate-y-6 sm:-translate-y-8 lg:-translate-y-12'} shadow-[0_30px_60px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_90px_rgba(144,97,249,0.12)] transition-all duration-700`}
                        >
                            {/* Portrait (No scale, high clarity) */}
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover transition-all duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                            />

                            {/* Hooky Micro-Copy (Always Visible) */}
                            <div className="absolute inset-0 p-4 lg:p-5 flex flex-col justify-between pointer-events-none z-10">
                                <div className="flex justify-between items-start pr-10">
                                    <span className="max-w-full truncate text-[8px] lg:text-[9px] font-black bg-[#9061F9] text-white px-2.5 py-1 rounded-sm tracking-[0.16em] shadow-lg uppercase">
                                        {member.hook}
                                    </span>
                                </div>
                            </div>

                            {/* Floating Social Icons (Visible & Brand-Aligned) */}
                            <div className="absolute top-4 right-4 lg:top-5 lg:right-5 flex flex-col gap-2 z-10">
                                <a
                                    href={siteConfig.socials.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${member.name} on LinkedIn`}
                                    className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-[#9061F9] flex items-center justify-center text-white hover:scale-110 transition-all pointer-events-auto shadow-lg"
                                >
                                    <Linkedin className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                </a>
                                <Link
                                    href="/contact"
                                    aria-label={`Connect with ${member.name}`}
                                    className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-[#9061F9] flex items-center justify-center text-white hover:scale-110 transition-all pointer-events-auto shadow-lg"
                                >
                                    <Plus className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                                </Link>
                            </div>

                            {/* Name & Role Label (The Smaller Blob) */}
                            <div className="absolute bottom-0 left-0 bg-white py-3 px-5 sm:py-3.5 sm:px-6 lg:py-4 lg:px-7 rounded-tr-[22px] lg:rounded-tr-[26px] shadow-[10px_-10px_30px_rgba(0,0,0,0.05)] border-r border-t border-black/5 z-20">
                                <h4 className="text-base sm:text-lg lg:text-xl font-black text-foreground leading-none mb-1 whitespace-nowrap tracking-tight">
                                    {member.name}
                                </h4>
                                <p className="text-[8px] lg:text-[9px] font-black tracking-[0.25em] uppercase text-muted-foreground/60 leading-none">
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

        </section>
    );
}
