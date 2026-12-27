import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useId, useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STROKE_LENGTH = 1000;
const STROKE_PATH = 'M70 300 C110 190 170 170 190 235 C208 295 130 330 150 255 C172 175 270 150 330 205';

export default function BlankCanvas() {
    const canvasRef = useRef<SVGSVGElement>(null);
    const gradientId = useId();

    useGSAP(
        () => {
            gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
                gsap.fromTo(
                    '[data-first-stroke]',
                    { strokeDashoffset: STROKE_LENGTH + 1 },
                    {
                        strokeDashoffset: 0,
                        duration: 1.8,
                        delay: 0.4,
                        ease: 'power2.inOut',
                        scrollTrigger: {
                            trigger: canvasRef.current,
                            scroller: canvasRef.current?.closest('main'),
                            start: 'center bottom',
                            toggleActions: 'restart none none reset',
                        },
                    },
                );
            });
        },
        { scope: canvasRef },
    );

    return (
        <svg
            ref={canvasRef}
            className="w-[min(58%,14svh)] md:w-[min(74%,33svh,calc(62svh-18.5rem))] h-auto rotate-2 drop-shadow-[0_18px_26px_rgb(20_12_8/34%)] transition-transform duration-500 group-hover/entrance:rotate-0 group-hover/entrance:scale-105 motion-reduce:transition-none"
            viewBox="0 0 400 500"
            fill="none"
        >
            <defs>
                <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="330" y2="0">
                    <stop offset="0" stopColor="#f59b3a" />
                    <stop offset="0.5" stopColor="#d13d6c" />
                    <stop offset="1" stopColor="#8a4cc0" />
                </linearGradient>
            </defs>
            <rect width="400" height="500" fill="#fffaf1" />
            <rect x="22" y="22" width="356" height="456" stroke="#d9c9b8" strokeWidth="2" strokeDasharray="9 9" />
            <path
                data-first-stroke
                d={STROKE_PATH}
                pathLength={STROKE_LENGTH}
                strokeDasharray={`${STROKE_LENGTH} ${STROKE_LENGTH * 2}`}
                stroke={`url(#${gradientId})`}
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
