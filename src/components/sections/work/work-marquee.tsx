'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Magnetic } from '@/components/shared/magnetic';

export function LetWorkMarquee() {
    return (
        <section className="relative w-full overflow-hidden bg-primary py-8 sm:py-10 lg:py-12 mt-8 lg:mt-14 mb-0 flex flex-col items-center justify-center cursor-pointer">
            <Link href="/contact" className="w-full relative z-10 flex">
                <motion.div
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: 'linear',
                        repeatType: 'loop',
                    }}
                    className="flex shrink-0 w-max whitespace-nowrap items-center"
                >
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="group/item flex items-center mx-5 sm:mx-6">
                            <span className="text-[34px] sm:text-[48px] lg:text-[64px] xl:text-[76px] font-heading font-medium tracking-tight text-white leading-none group-hover/item:italic transition-all duration-300">
                                Let&apos;s work together.
                            </span>
                            <Magnetic>
                                <div className="w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20 rounded-full border border-white/30 flex items-center justify-center ml-5 sm:ml-6 lg:ml-8 group-hover/item:bg-white group-hover/item:border-white group-hover/item:scale-105 transition-all duration-300">
                                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white group-hover/item:text-primary transition-colors" />
                                </div>
                            </Magnetic>
                        </div>
                    ))}
                </motion.div>
            </Link>
            
            {/* Subtle floating glow effect behind text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] mix-blend-overlay pointer-events-none" />
        </section>
    );
}
