'use client';

import { useState, useId } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Magnetic } from './magnetic';

interface GooeyCTAProps {
    href?: string;
    text?: string;
    className?: string;
    pillColorClass?: string;
    textColorClass?: string;
    as?: 'link' | 'button';
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    disabled?: boolean;
    magnetic?: boolean;
}

export function GooeyCTA({
    href = '/contact',
    text = 'Start a project',
    className,
    pillColorClass = "bg-primary",
    textColorClass = "text-primary-foreground",
    as = 'link',
    type = 'button',
    onClick,
    disabled = false,
    magnetic = true
}: GooeyCTAProps) {
    const [isHovered, setIsHovered] = useState(false);
    const filterId = useId();

    const baseClasses = cn(
        "relative flex items-center h-[56px] w-fit min-w-[220px] rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
        disabled ? "opacity-70 cursor-not-allowed" : "cursor-pointer",
        className
    );

    const content = (
        <>
            {/* SVG Filter Definition — keep mounted (not display:none) so url(#filterId) stays active */}
            <svg width="0" height="0" aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
                <filter id={filterId}>
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="blur" />
                    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
            </svg>

            {/* Gooey Layer */}
            <div className="absolute -inset-6 p-6 flex items-center pointer-events-none z-0" style={{ filter: `url(#${filterId})` }}>
                <div className="relative w-full h-full flex items-center">
                    {/* Base Pill */}
                    <div className={cn("absolute left-0 right-[48px] h-full rounded-full transition-transform", pillColorClass)} />

                    {/* Ejecting Circle */}
                    <motion.div
                        initial={false}
                        animate={{
                            right: isHovered && !disabled ? 0 : 36
                        }}
                        transition={{ type: "spring", stiffness: 450, damping: 20 }}
                        className={cn("absolute w-[56px] h-[56px] rounded-full", pillColorClass)}
                    />
                </div>
            </div>

            {/* Sharp Foreground Layer */}
            <div className="relative z-10 flex w-full h-full items-center">
                <span className={cn("inline-flex h-full w-full items-center justify-center pl-[22px] pr-[88px] text-center text-[18px] font-bold leading-none tracking-tight pointer-events-none selection:bg-transparent whitespace-nowrap", textColorClass)}>
                    {text}
                </span>

                <motion.div
                    initial={false}
                    animate={{
                        right: isHovered && !disabled ? 0 : 36,
                        rotate: isHovered && !disabled ? 45 : 0
                    }}
                    transition={{ type: "spring", stiffness: 450, damping: 20 }}
                    className={cn("absolute z-10 w-[56px] h-[56px] flex items-center justify-center pointer-events-none", textColorClass)}
                >
                    <ArrowUpRight className="w-[22px] h-[22px] stroke-[2.5]" />
                </motion.div>
            </div>
        </>
    );

    const buttonOrLink = as === 'button' ? (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={baseClasses}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {content}
        </button>
    ) : (
        <Link
            href={href}
            className={baseClasses}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {content}
        </Link>
    );

    return magnetic ? (
        <Magnetic>
            {buttonOrLink}
        </Magnetic>
    ) : (
        buttonOrLink
    );
}
