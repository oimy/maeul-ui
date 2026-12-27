import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState } from 'react';
import { countJamos } from '../../handwriting/handwritten-letters';
import { addWritingStrokes, STROKE_LENGTH } from '../../handwriting/write-letters';
import HandwrittenLine from './handwritten-line.component';

gsap.registerPlugin(useGSAP);

const TITLE_LINES = ['알려지지 않은', '예술을 전합니다.'];
const TITLE = TITLE_LINES.join(' ');

const PALETTE_COLORS = ['#ffd84d', '#ff9fc6', '#7fd6ff', '#ffb066', '#86e6bd', '#ffa195', '#cfbcff', '#d8ec74'];

const WRITING_START_SECONDS = 0.5;
const SWEEP_PAUSE_SECONDS = 0.35;
const SWEEP_SECONDS = 1.1;

/** 팔레트에서 무작위로 고르되, 이웃한 자모가 구분되도록 바로 앞과 같은 색은 피합니다. */
const pickRandomColors = (colorCount: number) => {
    const colors: string[] = [];
    while (colors.length < colorCount) {
        colors.push(gsap.utils.random(PALETTE_COLORS.filter((color) => color !== colors.at(-1))));
    }
    return colors;
};

/** 붓 가운데가 조금 앞서고 붓털마다 살짝 어긋나도록, 가로 띠마다 출발을 늦춥니다. */
const getBristleDelay = (bristleIndex: number, _bristle: Element, bristles: Element[]) => {
    const centerDistance = Math.abs((bristleIndex / (bristles.length - 1)) * 2 - 1);
    return centerDistance ** 2 * 0.05 + gsap.utils.random(0, 0.025);
};

const writeTitle = (layout: Element) => {
    const timeline = gsap.timeline({ delay: WRITING_START_SECONDS });

    addWritingStrokes(timeline, layout);

    layout.querySelectorAll('[data-brush-sweep]').forEach((sweep, sweepIndex) => {
        timeline.fromTo(
            sweep.children,
            { strokeDashoffset: STROKE_LENGTH + 1 },
            {
                strokeDashoffset: 0,
                duration: SWEEP_SECONDS,
                ease: 'power2.inOut',
                stagger: getBristleDelay,
            },
            sweepIndex === 0 ? `>${SWEEP_PAUSE_SECONDS}` : '>',
        );
    });

    return timeline;
};

interface HeroTitleProps {
    /** true가 되면 남은 과정을 건너뛰고 완성된 제목을 보여줍니다. */
    isSkipped: boolean;
    onFinish: () => void;
}

export default function HeroTitle({ isSkipped, onFinish }: HeroTitleProps) {
    const titleRef = useRef<HTMLHeadingElement>(null);
    const timelinesRef = useRef<gsap.core.Timeline[]>([]);
    const [jamoColors] = useState(() => pickRandomColors(countJamos(TITLE)));

    useGSAP(
        () => {
            gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
                const layouts = gsap.utils.toArray<HTMLElement>('[data-title-layout]');
                timelinesRef.current = layouts.map((layout) => {
                    const timeline = writeTitle(layout);
                    // 화면 너비에 따라 한쪽만 보이므로, 보이는 제목이 끝났을 때 알립니다.
                    return timeline.eventCallback('onComplete', () => {
                        const isEveryLayoutFinished = timelinesRef.current.every((other) => other.progress() === 1);
                        if (layout.offsetWidth > 0 || isEveryLayoutFinished) onFinish();
                    });
                });
                return () => {
                    timelinesRef.current = [];
                };
            });
        },
        { scope: titleRef },
    );

    useGSAP(
        () => {
            if (isSkipped) timelinesRef.current.forEach((timeline) => timeline.progress(1));
        },
        { dependencies: [isSkipped] },
    );

    return (
        <h1
            ref={titleRef}
            className="absolute inset-0 flex items-center justify-center bg-radial-[ellipse_60%_38%_at_center] from-[#1d1512]/60 via-[#1d1512]/50 via-55% to-transparent pointer-events-none"
        >
            <span className="sr-only">{TITLE}</span>

            {/* 넓은 화면은 한 줄을 한 번에 덮고, 좁은 화면은 두 줄을 차례로 덮습니다. */}
            <div data-title-layout className="max-lg:hidden">
                <HandwrittenLine className="h-[7.54vw] w-auto" text={TITLE} jamoColors={jamoColors} />
            </div>
            <div data-title-layout className="flex flex-col items-center gap-[4vw] lg:hidden">
                {TITLE_LINES.map((line, lineIndex) => (
                    <HandwrittenLine
                        key={line}
                        className="h-[14vw] w-auto"
                        text={line}
                        jamoColors={jamoColors.slice(countJamos(TITLE_LINES.slice(0, lineIndex).join('')))}
                    />
                ))}
            </div>
        </h1>
    );
}
