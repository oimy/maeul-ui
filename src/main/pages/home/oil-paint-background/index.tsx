import { useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { createPaintFlow, type PaintPoint } from './paint-flow';
import { createPaintRenderer } from './paint-renderer';

const MAX_FRAME_SECONDS = 0.01;
// 화면이 커도 움직임이 끊기지 않도록 한 번에 그리는 픽셀 수를 제한합니다.
const MAX_RENDER_PIXELS = 1_400_000;
const INITIAL_PAINT_SECONDS = 20;

/** 연한 유화 물감이 천천히 흐르고, 포인터가 지나간 자리는 물감이 밀리는 배경입니다. */
export default function OilPaintBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        const renderer = canvas && createPaintRenderer(canvas);
        if (!renderer) return;

        const flow = createPaintFlow();
        let paintSeconds = INITIAL_PAINT_SECONDS;
        let previousTime: number | undefined;
        let previousPoint: PaintPoint | undefined;
        let frameId = 0;

        const getAspectRatio = () => canvas.width / canvas.height;
        const renderPaint = () => renderer.render(paintSeconds, flow.getPushes());

        const renderFrame = (time: number) => {
            const elapsedSeconds = Math.min((time - (previousTime ?? time)) / 1000, MAX_FRAME_SECONDS);
            previousTime = time;
            paintSeconds += elapsedSeconds;
            flow.advance(elapsedSeconds, getAspectRatio());
            renderPaint();
            frameId = requestAnimationFrame(renderFrame);
        };

        const handlePointerMove = (event: PointerEvent) => {
            const bounds = canvas.getBoundingClientRect();
            const point = {
                x: (event.clientX - bounds.left) / bounds.height,
                y: 1 - (event.clientY - bounds.top) / bounds.height,
            };
            if (previousPoint) flow.push(previousPoint, point, getAspectRatio());
            previousPoint = point;
        };

        // 포인터가 떠났다가 다른 곳으로 들어올 때 두 지점이 이어지지 않게 합니다.
        const handlePointerEnd = () => {
            previousPoint = undefined;
        };

        const resizeObserver = new ResizeObserver(() => {
            const displayPixels = Math.max(1, canvas.clientWidth * canvas.clientHeight);
            const pixelRatio = Math.min(window.devicePixelRatio, Math.sqrt(MAX_RENDER_PIXELS / displayPixels));
            canvas.width = Math.max(1, Math.round(canvas.clientWidth * pixelRatio));
            canvas.height = Math.max(1, Math.round(canvas.clientHeight * pixelRatio));
            renderPaint();
        });
        resizeObserver.observe(canvas);

        if (!shouldReduceMotion) {
            frameId = requestAnimationFrame(renderFrame);
            window.addEventListener('pointermove', handlePointerMove);
            window.addEventListener('pointerup', handlePointerEnd);
            window.addEventListener('pointercancel', handlePointerEnd);
            document.documentElement.addEventListener('pointerleave', handlePointerEnd);
        }

        return () => {
            cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerEnd);
            window.removeEventListener('pointercancel', handlePointerEnd);
            document.documentElement.removeEventListener('pointerleave', handlePointerEnd);
            renderer.dispose();
        };
    }, [shouldReduceMotion]);

    return (
        <div className="sticky top-0 -z-10 h-dvh mb-[-100dvh] pointer-events-none" aria-hidden="true">
            <canvas className="block w-full h-full" ref={canvasRef} />
        </div>
    );
}
