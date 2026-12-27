import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useId, useRef } from 'react';
import { BRISTLES, BRISTLE_SHIFT_X_RATIO, TRAIL_END_COLOR, type Trail } from './trails';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TRAIL_LENGTH = 10000;
const TRAIL_DRAW_SPEED = 0.5;
const TRAIL_SCENE_SECONDS = 1.6;

interface BrushTrailProps {
    className: string;
    /** `mediaQuery`에 맞지 않아 보이지 않는 붓질은 움직이지 않습니다. */
    trail: Trail;
    sceneCount: number;
    /** 붓끝이 `data-trail-landmark` 요소 곁을 지날 때 그 값을 알립니다. */
    onPassLandmark: (landmarkId: string) => void;
}

interface Landmark {
    id: string;
    trailLength: number;
}

const getSceneEndLengths = (path: SVGPathElement, viewBoxHeight: number, brushWidth: number, sceneCount: number) => {
    const totalLength = path.getTotalLength();
    const sampleCount = 600;
    const heights = Array.from(
        { length: sampleCount + 1 },
        (_, sampleIndex) => path.getPointAtLength((totalLength * sampleIndex) / sampleCount).y,
    );

    return Array.from({ length: sceneCount }, (_, sceneIndex) => {
        const sceneBottom = (viewBoxHeight * (sceneIndex + 1)) / sceneCount + brushWidth;
        const endSample = heights.findIndex((height) => height > sceneBottom);
        const isLastScene = sceneIndex === sceneCount - 1;
        return isLastScene || endSample === -1 ? TRAIL_LENGTH : (TRAIL_LENGTH * endSample) / sampleCount;
    });
};

/** 한 장면의 붓질에서 각 요소와 가장 가까워지는 길이를 구합니다. */
const getSceneLandmarks = (
    trail: SVGSVGElement,
    path: SVGPathElement,
    scene: Element | undefined,
    startLength: number,
    endLength: number,
): Landmark[] => {
    const trailBox = trail.getBoundingClientRect();
    const { width: viewBoxWidth, height: viewBoxHeight } = trail.viewBox.baseVal;
    const totalLength = path.getTotalLength();
    const sampleCount = 120;
    const samples = Array.from({ length: sampleCount + 1 }, (_, sampleIndex) => {
        const trailLength = startLength + ((endLength - startLength) * sampleIndex) / sampleCount;
        const point = path.getPointAtLength((totalLength * trailLength) / TRAIL_LENGTH);
        return {
            trailLength,
            x: trailBox.left + (point.x / viewBoxWidth) * trailBox.width,
            y: trailBox.top + (point.y / viewBoxHeight) * trailBox.height,
        };
    });

    return [...(scene?.querySelectorAll<HTMLElement>('[data-trail-landmark]') ?? [])].map((element) => {
        const box = element.getBoundingClientRect();
        const distances = samples.map(({ x, y }) =>
            Math.hypot(x - (box.left + box.width / 2), y - (box.top + box.height / 2)),
        );
        const nearestSample = samples[distances.indexOf(Math.min(...distances))];
        return { id: element.dataset.trailLandmark ?? '', trailLength: nearestSample.trailLength };
    });
};

export default function BrushTrail({ className, trail, sceneCount, onPassLandmark }: BrushTrailProps) {
    const { path, viewBoxWidth, viewBoxHeight, brushWidth, mediaQuery } = trail;
    const trailRef = useRef<SVGSVGElement>(null);
    const gradientId = useId();

    useGSAP(
        () => {
            const trailElement = trailRef.current;
            if (!trailElement) return;

            gsap.matchMedia().add(`${mediaQuery} and (prefers-reduced-motion: no-preference)`, () => {
                const bristles = gsap.utils.toArray<SVGPathElement>('path', trailElement);
                const sceneEndLengths = getSceneEndLengths(bristles[0], viewBoxHeight, brushWidth, sceneCount);
                const scenes = trailElement.parentElement?.querySelectorAll('[data-scene]');
                let drawnLength = 0;
                let waitingLandmarks: Landmark[] = [];

                gsap.set(bristles, { strokeDashoffset: TRAIL_LENGTH });

                const getCurrentLength = () => TRAIL_LENGTH - Number(gsap.getProperty(bristles[0], 'strokeDashoffset'));

                const reportPassedLandmarks = () => {
                    const currentLength = getCurrentLength();
                    const passedLandmarks = waitingLandmarks.filter(({ trailLength }) => trailLength <= currentLength);
                    if (passedLandmarks.length === 0) return;
                    waitingLandmarks = waitingLandmarks.filter((landmark) => !passedLandmarks.includes(landmark));
                    passedLandmarks.forEach(({ id }) => onPassLandmark(id));
                };

                const drawScene = (sceneIndex: number) => {
                    const sceneEndLength = sceneEndLengths[sceneIndex];
                    if (sceneEndLength <= drawnLength) return;

                    // 장면을 건너뛰면 지나친 구간은 바로 채우고, 들어온 장면부터 그립니다.
                    const skippedLength = sceneEndLengths[sceneIndex - 1] ?? 0;
                    const currentLength = getCurrentLength();
                    waitingLandmarks.push(
                        ...getSceneLandmarks(
                            trailElement,
                            bristles[0],
                            scenes?.[sceneIndex],
                            skippedLength,
                            sceneEndLength,
                        ),
                    );
                    drawnLength = sceneEndLength;
                    gsap.fromTo(
                        bristles,
                        { strokeDashoffset: TRAIL_LENGTH - Math.max(currentLength, skippedLength) },
                        {
                            strokeDashoffset: TRAIL_LENGTH - sceneEndLength,
                            duration: TRAIL_SCENE_SECONDS / TRAIL_DRAW_SPEED,
                            ease: 'power1.out',
                            overwrite: true,
                            onUpdate: reportPassedLandmarks,
                        },
                    );
                };

                sceneEndLengths.forEach((_, sceneIndex) => {
                    ScrollTrigger.create({
                        trigger: trailElement,
                        scroller: trailElement.closest('main'),
                        start: () =>
                            `top+=${(trailElement.getBoundingClientRect().height * sceneIndex) / sceneCount} 60%`,
                        onEnter: () => drawScene(sceneIndex),
                    });
                });

                return () => gsap.killTweensOf(bristles);
            });
        },
        { scope: trailRef },
    );

    return (
        <svg
            ref={trailRef}
            className={className}
            viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={viewBoxHeight}>
                    <stop offset="0" stopColor="#ffd08a" />
                    <stop offset="0.3" stopColor="#ffb3c1" />
                    <stop offset="0.55" stopColor="#c9c3f2" />
                    <stop offset="0.8" stopColor="#9fdcd8" />
                    <stop offset="1" stopColor={TRAIL_END_COLOR} />
                </linearGradient>
            </defs>
            {BRISTLES.map(({ offsetRatio, widthRatio, opacity, stroke }) => (
                <path
                    key={offsetRatio}
                    d={path}
                    pathLength={TRAIL_LENGTH}
                    strokeDasharray={TRAIL_LENGTH}
                    transform={`translate(${offsetRatio * brushWidth * BRISTLE_SHIFT_X_RATIO} ${offsetRatio * brushWidth})`}
                    stroke={stroke ?? `url(#${gradientId})`}
                    strokeWidth={brushWidth * widthRatio}
                    strokeLinejoin="round"
                    opacity={opacity}
                />
            ))}
        </svg>
    );
}
