import Image from 'next/image';
import { cn } from '@/lib/utils';

/**
 * CSS-drawn device frames. Pass a plain screenshot; the frame, bezel,
 * glare and shadow are added here, so projects never need pre-composed
 * mockup images.
 */

interface MockupProps {
    src: string;
    alt: string;
    priority?: boolean;
    className?: string;
}

export function LaptopMockup({ src, alt, priority, className }: MockupProps) {
    return (
        <div className={cn('relative w-full', className)}>
            {/* Lid */}
            <div className="relative mx-auto w-[84%] rounded-t-[clamp(10px,1.4vw,20px)] bg-[#111217] p-[1.3%] pb-[1.5%] shadow-[0_30px_60px_-25px_rgba(20,20,40,0.55)] ring-1 ring-black/40">
                <span className="absolute left-1/2 top-[0.55%] size-[0.45%] min-h-1 min-w-1 -translate-x-1/2 rounded-full bg-white/25" />
                <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-white">
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        priority={priority}
                        sizes="(min-width: 1024px) 46vw, 92vw"
                        className="object-cover object-top"
                    />
                    {/* Glass glare */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_38%)]" />
                </div>
            </div>
            {/* Base */}
            <div className="relative mx-auto h-[clamp(9px,1.25vw,17px)] w-full rounded-b-[clamp(8px,1vw,16px)] rounded-t-[2px] bg-[linear-gradient(180deg,#f4f5f8_0%,#c9cbd3_55%,#8f929c_100%)] shadow-[0_18px_30px_-12px_rgba(20,20,40,0.45)]">
                <span className="absolute left-1/2 top-0 h-[45%] w-[13%] -translate-x-1/2 rounded-b-md bg-[#b4b7c0]" />
            </div>
            {/* Contact shadow */}
            <div className="mx-auto mt-1 h-3 w-[92%] rounded-[50%] bg-black/20 blur-md" />
        </div>
    );
}

export function PhoneMockup({ src, alt, priority, className }: MockupProps) {
    return (
        <div
            className={cn(
                'relative aspect-[9/19] rounded-[clamp(14px,2.2vw,30px)] bg-[#111217] p-[4.5%] shadow-[0_30px_50px_-18px_rgba(20,20,40,0.6)] ring-1 ring-black/40',
                className,
            )}
        >
            <div className="relative h-full w-full overflow-hidden rounded-[clamp(10px,1.6vw,22px)] bg-white">
                <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 12vw, 26vw" className="object-cover object-top" />
            </div>
            <span className="absolute left-1/2 top-[3.2%] h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        </div>
    );
}
