import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const FRAMES = [
    { x: 24, ballX: 14, ballY: 58 },
    { x: 92, ballX: 24, ballY: 30 },
    { x: 160, ballX: 34, ballY: 22 },
    { x: 228, ballX: 44, ballY: 58 },
];
const FRAME_SECONDS = 0.28;

/** 필름의 장면을 차례로 넘기면 오른쪽 카드의 공이 튀는 그림입니다. */
export default function FlipbookIllustration() {
    const illustrationRef = useRef<SVGSVGElement>(null);

    useGSAP(
        () => {
            const media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', () => {
                const timeline = gsap.timeline({ repeat: 5 });
                FRAMES.forEach(({ ballX, ballY }, frameIndex) => {
                    const startSeconds = frameIndex * FRAME_SECONDS;
                    timeline
                        .set('[data-card-ball]', { x: ballX * 1.7, y: ballY * 1.7 }, startSeconds)
                        .set('[data-frame-light]', { opacity: 0 }, startSeconds)
                        .set(`[data-frame-light="${frameIndex}"]`, { opacity: 1 }, startSeconds);
                });
                timeline.set({}, {}, FRAMES.length * FRAME_SECONDS);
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
                <linearGradient id="film-strip" x1="0" x2="1">
                    <stop offset="0" stopColor="#ffc4d6" />
                    <stop offset="1" stopColor="#cdbcf5" />
                </linearGradient>
                <linearGradient id="gif-card" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#d8f1e8" />
                    <stop offset="1" stopColor="#d6e6fb" />
                </linearGradient>
            </defs>
            <rect x="8" y="28" width="292" height="114" rx="14" fill="url(#film-strip)" />
            <path d="M24 39h262M24 131h262" stroke="#fff" strokeWidth="8" strokeDasharray="10 10" />
            {FRAMES.map(({ x, ballX, ballY }, frameIndex) => (
                <g key={x} transform={`translate(${x} 49)`}>
                    <rect width="60" height="72" rx="8" fill="#fff" fillOpacity="0.6" />
                    <rect data-frame-light={frameIndex} width="60" height="72" rx="8" fill="#fff" opacity="0" />
                    <circle cx={ballX} cy={ballY} r="7" fill="#7a57ba" />
                </g>
            ))}
            <rect x="326" y="17" width="126" height="136" rx="18" fill="url(#gif-card)" />
            <path d="M344 133h90" stroke="#9cb9d8" strokeWidth="5" strokeLinecap="round" />
            <g transform="translate(338 20)">
                <circle data-card-ball r="12" fill="#7a57ba" transform="translate(57.8 37.4)" />
            </g>
        </svg>
    );
}
