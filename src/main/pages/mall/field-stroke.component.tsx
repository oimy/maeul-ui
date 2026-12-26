import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useId, useRef } from 'react';

gsap.registerPlugin(useGSAP);

const BRISTLE_COUNT = 24;

/** 붓털마다 시작과 끝, 굵기를 조금씩 다르게 해 획의 양 끝이 갈라지게 합니다. */
const BRISTLES = Array.from({ length: BRISTLE_COUNT }, (_, bristleIndex) => {
    const distanceFromCenter = Math.abs(bristleIndex / (BRISTLE_COUNT - 1) - 0.5) * 2;
    const unevenness = (Math.sin(bristleIndex * 12.9) + 1) / 2;
    return {
        y: 16 + bristleIndex * 4.2,
        width: 3.4 + unevenness * 3,
        startX: 6 + distanceFromCenter ** 3 * 60 + unevenness * 24,
        endX: 1194 - distanceFromCenter ** 2 * 90 - unevenness * 110,
        opacity: 1 - distanceFromCenter * 0.35 - unevenness * 0.25,
    };
});

/** 분야를 바꿀 때마다 그 분야의 색으로 한 획을 새로 긋습니다. */
export default function FieldStroke({ className, colors }: { className: string; colors: [string, string] }) {
    const strokeRef = useRef<SVGSVGElement>(null);
    const gradientId = useId();

    useGSAP(
        () => {
            const media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.fromTo(
                    'path',
                    { strokeDashoffset: 1 },
                    { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out', stagger: { each: 0.012, from: 'center' } },
                );
            });
        },
        { scope: strokeRef, dependencies: colors, revertOnUpdate: true },
    );

    return (
        <svg
            ref={strokeRef}
            className={className}
            viewBox="0 0 1200 130"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
                    <stop stopColor={colors[0]} />
                    <stop offset="1" stopColor={colors[1]} />
                </linearGradient>
            </defs>
            {BRISTLES.map(({ y, width, startX, endX, opacity }) => (
                <path
                    key={y}
                    d={`M${startX} ${y + 8}C${startX + 260} ${y - 14} ${endX - 420} ${y + 18} ${endX} ${y - 6}`}
                    stroke={`url(#${gradientId})`}
                    strokeWidth={width}
                    strokeOpacity={opacity}
                    pathLength={1}
                    strokeDasharray="1 2"
                />
            ))}
        </svg>
    );
}
