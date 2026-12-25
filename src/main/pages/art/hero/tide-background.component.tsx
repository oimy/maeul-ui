import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** 물결이 한 바퀴 도는 시간입니다. 클수록 천천히 흔들립니다. */
const TIDE_CYCLE_SECONDS = 24;
/** 화면 높이를 1로 볼 때 위아래로 흔들리는 폭입니다. */
const TIDE_HEIGHT = { mobile: 0.05, desktop: 0.08 };

const TIDE_COLORS = ['#1d1512', '#2b1f1b', '#4d3831', '#83665b', '#bd9f92', '#e9d9d0', '#ffffff'];
/** 각 색이 놓이는 높이입니다. 모바일은 글자가 더 아래까지 놓여 어두운 구간을 길게 둡니다. */
const COLOR_POSITIONS = {
    mobile: [0.5, 0.62, 0.73, 0.81, 0.88, 0.94, 0.99],
    desktop: [0.38, 0.5, 0.61, 0.72, 0.82, 0.91, 0.99],
};

// 작게 그린 뒤 화면 크기로 늘리면 브라우저가 부드럽게 이어 줍니다.
const CANVAS_WIDTH = 48;
const CANVAS_HEIGHT = 256;

/** 물결을 따라 그리는 가로선의 색과 간격(화면 높이 1 기준)입니다. */
const WAVE_LINE_COLOR = '#cdcac8';
const WAVE_LINE_GAP = 0.03;
const WAVE_LINE_OPACITY = 0.4;
const WAVE_LINE_STEP_PX = 16;
/** 배경이 밝아지기 시작하는 이 색에서 가로선이 끝나, 흰 부분에는 선이 없습니다. */
const WAVE_LINE_END_COLOR_INDEX = 4;
const MAX_PIXEL_RATIO = 2;

type ScreenSize = keyof typeof COLOR_POSITIONS;

const getSwell = (across: number, phase: number) =>
    0.6 * Math.sin(phase * 2 + across * 4.2) + 0.4 * Math.sin(phase * 3 - across * 2.6);

/** 잔잔할 때의 높이를 물결에 흔들린 높이로 바꿉니다. 양 끝은 고정해 위쪽 어두운 화면과 아래쪽 흰 갤러리에 그대로 이어집니다. */
const getTidePosition = (position: number, across: number, screenSize: ScreenSize, phase: number) => {
    const positions = COLOR_POSITIONS[screenSize];
    const tideStart = positions[0];
    const tideLength = positions[positions.length - 1] - tideStart;
    const looseness = Math.sin((Math.PI * (position - tideStart)) / tideLength);
    return position + getSwell(across, phase) * looseness * TIDE_HEIGHT[screenSize];
};

const drawTide = (context: CanvasRenderingContext2D, screenSize: ScreenSize, phase: number) => {
    for (let column = 0; column < CANVAS_WIDTH; column++) {
        const across = column / (CANVAS_WIDTH - 1);
        const gradient = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);

        COLOR_POSITIONS[screenSize].forEach((position, colorIndex) => {
            gradient.addColorStop(getTidePosition(position, across, screenSize, phase), TIDE_COLORS[colorIndex]);
        });
        context.fillStyle = gradient;
        context.fillRect(column, 0, 1, CANVAS_HEIGHT);
    }
};

const drawWaveLines = (context: CanvasRenderingContext2D, screenSize: ScreenSize, phase: number) => {
    const pixelRatio = context.getTransform().a;
    const width = context.canvas.width / pixelRatio;
    const height = context.canvas.height / pixelRatio;
    const lineStart = COLOR_POSITIONS[screenSize][0];
    const lineEnd = COLOR_POSITIONS[screenSize][WAVE_LINE_END_COLOR_INDEX];

    context.clearRect(0, 0, width, height);
    context.strokeStyle = WAVE_LINE_COLOR;
    context.lineWidth = 1;

    for (let position = lineStart + WAVE_LINE_GAP; position < lineEnd; position += WAVE_LINE_GAP) {
        const depth = (position - lineStart) / (lineEnd - lineStart);
        // 위에서는 서서히 나타나고, 밝은 곳에 닿기 전에 서서히 사라집니다.
        context.globalAlpha = WAVE_LINE_OPACITY * Math.min(1, depth * 2, (1 - depth) * 4);
        context.beginPath();
        for (let x = 0; x < width + WAVE_LINE_STEP_PX; x += WAVE_LINE_STEP_PX) {
            context.lineTo(x, getTidePosition(position, x / width, screenSize, phase) * height);
        }
        context.stroke();
    }
};

/** 어두운 색에서 흰색으로 이어지는 그라데이션과 가로선이 파도처럼 천천히 오르내립니다. */
export default function TideBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const lineCanvasRef = useRef<HTMLCanvasElement>(null);

    useGSAP(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        const lineCanvas = lineCanvasRef.current;
        const lineContext = lineCanvas?.getContext('2d');
        if (!canvas || !context || !lineCanvas || !lineContext) return;

        gsap.matchMedia().add(
            {
                isMobile: '(width < 48rem)',
                isDesktop: '(width >= 48rem)',
                shouldReduceMotion: '(prefers-reduced-motion: reduce)',
            },
            ({ conditions }) => {
                const screenSize = conditions?.isDesktop ? 'desktop' : 'mobile';
                const tide = { phase: 0 };
                const draw = () => {
                    drawTide(context, screenSize, tide.phase);
                    drawWaveLines(lineContext, screenSize, tide.phase);
                };

                const fitLineCanvas = () => {
                    const { clientWidth, clientHeight } = lineCanvas;
                    const pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
                    lineCanvas.width = clientWidth * pixelRatio;
                    lineCanvas.height = clientHeight * pixelRatio;
                    lineContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
                    draw();
                };
                fitLineCanvas();
                const resizeObserver = new ResizeObserver(fitLineCanvas);
                resizeObserver.observe(lineCanvas);
                const stopObserving = () => resizeObserver.disconnect();
                if (conditions?.shouldReduceMotion) return stopObserving;

                gsap.to(tide, {
                    phase: Math.PI * 2,
                    duration: TIDE_CYCLE_SECONDS,
                    ease: 'none',
                    repeat: -1,
                    onUpdate: draw,
                    scrollTrigger: {
                        trigger: canvas,
                        scroller: canvas.closest('main'),
                        start: 'top bottom',
                        end: 'bottom top',
                        toggleActions: 'play pause resume pause',
                    },
                });
                return stopObserving;
            },
        );
    });

    return (
        <>
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
            />
            <canvas ref={lineCanvasRef} className="absolute inset-0 w-full h-full" />
        </>
    );
}
