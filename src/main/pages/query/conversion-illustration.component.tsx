import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const ROWS = [
    { y: 62, nameWidth: 46, lineWidth: 128 },
    { y: 90, nameWidth: 66, lineWidth: 150 },
    { y: 118, nameWidth: 54, lineWidth: 116 },
    { y: 146, nameWidth: 72, lineWidth: 140 },
];

/** 표의 줄이 하나씩 건너가 쿼리의 줄이 되는 그림입니다. */
export default function ConversionIllustration() {
    const illustrationRef = useRef<SVGSVGElement>(null);

    useGSAP(
        () => {
            const media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.timeline({ delay: 0.3 })
                    .from('[data-row]', { x: -16, opacity: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' })
                    .from('[data-line]', { x: -190, opacity: 0, duration: 0.8, stagger: 0.18, ease: 'power3.inOut' })
                    .from('[data-bracket]', { opacity: 0, duration: 0.4 }, '-=0.3');
            });
        },
        { scope: illustrationRef },
    );

    return (
        <svg ref={illustrationRef} className="w-full aspect-[440/210]" viewBox="0 0 440 210" aria-hidden="true">
            <defs>
                <linearGradient id="diagram-header" x1="0" x2="1">
                    <stop offset="0" stopColor="#ffbd7a" />
                    <stop offset="1" stopColor="#ffd9a8" />
                </linearGradient>
                <linearGradient id="query-line" x1="0" x2="1">
                    <stop offset="0" stopColor="#7fc0de" />
                    <stop offset="1" stopColor="#b9e0f1" />
                </linearGradient>
            </defs>
            <rect x="8" y="14" width="180" height="162" rx="14" fill="#fff" />
            <path d="M8 28a14 14 0 0 1 14-14h152a14 14 0 0 1 14 14v18H8z" fill="url(#diagram-header)" />
            {ROWS.map(({ y, nameWidth }) => (
                <g key={y} data-row>
                    <rect x="22" y={y} width="24" height="12" rx="6" fill="#ffd9a8" />
                    <rect x="58" y={y} width={nameWidth} height="12" rx="6" fill="#d5dee6" />
                    <rect x="142" y={y} width="32" height="12" rx="6" fill="#e6ecf1" />
                </g>
            ))}
            <g data-bracket fill="none" stroke="#5a9dbd" strokeWidth="5" strokeLinecap="round">
                <path d="M242 32c-12 18-12 118 0 136" />
                <path d="M422 32c12 18 12 118 0 136" />
            </g>
            {ROWS.map(({ y, lineWidth }) => (
                <rect key={y} data-line x="256" y={y} width={lineWidth} height="12" rx="6" fill="url(#query-line)" />
            ))}
        </svg>
    );
}
