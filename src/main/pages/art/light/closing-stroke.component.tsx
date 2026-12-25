import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type RefObject, useId, useRef } from 'react';
import { BRISTLES, NARROW_TRAIL, TRAIL_END_COLOR, WIDE_TRAIL } from '../gallery/trails';
import { createBristlePath, createPassingStroke, type PassingStroke, POINT_GAP_PX } from './closing-stroke-path';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PASS_SECONDS = 2.4;
/** 획의 앞이 출발하고 나서 뒤가 따라오기까지의 시간입니다. */
const TAIL_DELAY_SECONDS = 1.2;
const OVER_HEART_SPEED = 0.7;

interface ClosingStrokeProps {
    className: string;
    /** 획이 지나가며 하트를 누를 자리입니다. */
    heartRef: RefObject<HTMLDivElement | null>;
    onPressHeart: () => void;
    onPass: () => void;
}

/** 전시를 따라 내려온 획이 하트 자리를 누르고 지나가 화면 밖으로 사라집니다. */
export default function ClosingStroke({ className, heartRef, onPressHeart, onPass }: ClosingStrokeProps) {
    const strokeRef = useRef<SVGSVGElement>(null);
    const gradientRef = useRef<SVGLinearGradientElement>(null);
    const gradientId = useId();

    useGSAP(
        () => {
            const stroke = strokeRef.current;
            const heartElement = heartRef.current;
            const scroller = stroke?.closest('main');
            if (!stroke || !heartElement || !scroller) return;

            const bristles = gsap.utils.toArray<SVGPathElement>('path', stroke);
            const progress = { head: 0, tail: 0 };
            let passingStroke: PassingStroke = { points: [], brushWidth: 0, heartIndex: 0 };

            const drawStroke = () => {
                const { points } = passingStroke;
                const visiblePoints = points.slice(
                    Math.floor(points.length * progress.tail),
                    Math.ceil(points.length * progress.head),
                );
                BRISTLES.forEach(({ offsetRatio, widthRatio }, bristleIndex) =>
                    bristles[bristleIndex].setAttribute('d', createBristlePath(visiblePoints, offsetRatio, widthRatio)),
                );
            };

            const resizeObserver = new ResizeObserver(() => {
                const strokeBox = stroke.getBoundingClientRect();
                const heartBox = heartElement.getBoundingClientRect();
                const isWide = window.matchMedia(WIDE_TRAIL.mediaQuery).matches;
                const heartCenter = {
                    x: heartBox.left - strokeBox.left + heartBox.width / 2,
                    y: heartBox.top - strokeBox.top + heartBox.height / 2,
                };
                // 넓은 화면에서는 오른쪽으로, 좁은 화면에서는 아래로 빠져나갑니다.
                const end = isWide
                    ? { x: strokeBox.width * 1.1, y: heartCenter.y + strokeBox.height * 0.45 }
                    : { x: heartCenter.x - strokeBox.width * 0.1, y: strokeBox.height * 1.1 };
                gsap.set(gradientRef.current, {
                    attr: { x1: heartCenter.x, y1: heartCenter.y, x2: end.x, y2: end.y },
                });
                passingStroke = createPassingStroke(
                    isWide ? WIDE_TRAIL : NARROW_TRAIL,
                    strokeBox.width,
                    scroller.clientHeight,
                    heartCenter,
                    end,
                );
                drawStroke();
            });
            resizeObserver.observe(stroke);
            resizeObserver.observe(heartElement);

            gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
                let isOverHeart = false;

                const timeline = gsap.timeline({
                    scrollTrigger: { trigger: stroke, scroller, start: 'top 60%', once: true },
                    onUpdate: () => {
                        drawStroke();

                        const { points, brushWidth, heartIndex } = passingStroke;
                        const heartReach = brushWidth / 2 / POINT_GAP_PX;
                        const headIndex = points.length * progress.head;
                        const tailIndex = points.length * progress.tail;
                        // 획이 하트 자리를 완전히 덮은 뒤에 눌러야 획 위에 자국이 생깁니다.
                        if (headIndex > heartIndex + heartReach) onPressHeart();

                        const isOverHeartNow =
                            headIndex > heartIndex - heartReach && tailIndex < heartIndex + heartReach;
                        if (isOverHeartNow === isOverHeart) return;
                        isOverHeart = isOverHeartNow;
                        gsap.to(timeline, {
                            timeScale: isOverHeart ? OVER_HEART_SPEED : 1,
                            duration: 0.2,
                            overwrite: true,
                        });
                    },
                });

                timeline
                    .fromTo(progress, { head: 0 }, { head: 1, duration: PASS_SECONDS, ease: 'sine.inOut' })
                    .fromTo(
                        progress,
                        { tail: 0 },
                        { tail: 1, duration: PASS_SECONDS, ease: 'sine.inOut' },
                        TAIL_DELAY_SECONDS,
                    )
                    .add(() => onPass(), '-=0.6');

                return () => gsap.killTweensOf(timeline);
            });

            return () => resizeObserver.disconnect();
        },
        { scope: strokeRef },
    );

    return (
        <svg ref={strokeRef} className={className} fill="none" aria-hidden="true">
            <defs>
                <linearGradient ref={gradientRef} id={gradientId} gradientUnits="userSpaceOnUse">
                    <stop offset="0.1" stopColor={TRAIL_END_COLOR} />
                    <stop offset="0.5" stopColor="#c9c3f2" />
                    <stop offset="0.9" stopColor="#ffb3c1" />
                </linearGradient>
            </defs>
            {BRISTLES.map(({ offsetRatio, opacity, stroke }) => (
                <path key={offsetRatio} fill={stroke ?? `url(#${gradientId})`} opacity={opacity} />
            ))}
        </svg>
    );
}
