import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const FORMATS = [
    { label: 'PNG', y: 22 },
    { label: 'JPG', y: 68 },
    { label: 'WebP', y: 114 },
];

/** 그림 한 장이 여러 형식의 이름표로 이어지는 그림입니다. */
export default function FormatIllustration() {
    const illustrationRef = useRef<SVGSVGElement>(null);

    useGSAP(
        () => {
            const media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.timeline({ delay: 0.2 })
                    .from('[data-picture]', { y: 14, opacity: 0, duration: 0.5, ease: 'power2.out' })
                    .from('[data-format]', { x: -120, opacity: 0, duration: 0.7, stagger: 0.14, ease: 'power3.out' })
                    .from('[data-sun]', { y: 34, duration: 0.8, ease: 'power2.out' }, 0.3);
            });
        },
        { scope: illustrationRef },
    );

    return (
        <svg
            ref={illustrationRef}
            className="w-full max-w-120 aspect-[460/170]"
            viewBox="0 0 460 170"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="picture-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#d6e6fb" />
                    <stop offset="1" stopColor="#ffe3ea" />
                </linearGradient>
                <linearGradient id="format-tag" x1="0" x2="1">
                    <stop offset="0" stopColor="#ffc4d6" />
                    <stop offset="1" stopColor="#cdbcf5" />
                </linearGradient>
                <clipPath id="picture-frame">
                    <rect x="46" y="22" width="176" height="126" rx="12" />
                </clipPath>
            </defs>
            <g data-picture>
                <rect x="36" y="12" width="196" height="146" rx="20" fill="#fff" />
                <g clipPath="url(#picture-frame)">
                    <rect x="46" y="22" width="176" height="126" fill="url(#picture-sky)" />
                    <circle data-sun cx="176" cy="58" r="16" fill="#ffc98a" />
                    <path d="M30 150l58-66 44 48 26-26 78 60H30z" fill="#a9d9c8" />
                    <path d="M30 156l40-36 36 30H30z" fill="#7cbfaa" />
                </g>
            </g>
            {FORMATS.map(({ label, y }) => (
                <g key={label} data-format>
                    <rect x="286" y={y} width="118" height="36" rx="18" fill="url(#format-tag)" />
                    <text x="345" y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill="#2f2640">
                        {label}
                    </text>
                </g>
            ))}
        </svg>
    );
}
