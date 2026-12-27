import gsap from 'gsap';

/** 모든 획의 pathLength를 같은 값으로 맞춰, 길이가 다른 획도 같은 방법으로 그립니다. */
export const STROKE_LENGTH = 800;

const WRITING_UNITS_PER_SECOND = 5200;
const PEN_LIFT_SECONDS = 0.03;

/** 손글씨의 획을 순서대로 긋는 동작을 타임라인에 더합니다. */
export const addWritingStrokes = (timeline: gsap.core.Timeline, container: Element) => {
    const strokes = container.querySelectorAll<SVGPathElement>('[data-letter-stroke]');
    gsap.set(strokes, { strokeDashoffset: STROKE_LENGTH + 1 });

    strokes.forEach((stroke) => {
        timeline.to(
            stroke,
            {
                strokeDashoffset: 0,
                duration: stroke.getTotalLength() / WRITING_UNITS_PER_SECOND,
                ease: 'sine.inOut',
            },
            `>${PEN_LIFT_SECONDS}`,
        );
    });
};
