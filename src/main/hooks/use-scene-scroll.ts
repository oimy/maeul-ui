import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState } from 'react';

gsap.registerPlugin(useGSAP);

const SCENE_SELECTOR = '[data-scene]';
const CLICKABLE_SCENE_SELECTOR = '[data-scene-clickable]';
const INTERACTIVE_SELECTOR = 'button, a';
const SCENE_TRANSITION_SECONDS = 1;
const SWIPE_DISTANCE_PX = 36;
const WHEEL_GESTURE_GAP_MS = 140;
const WHEEL_NOTCH_DELTA = 50;
const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

type ScrollDirection = 1 | -1;

const getSceneTop = (scene: Element, scroller: Element) =>
    Math.round(scene.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop);

const getStopPositions = (scenes: Element[], scroller: Element) =>
    scenes.flatMap((scene) => {
        const sceneTop = getSceneTop(scene, scroller);
        const overflowHeight = Math.max(0, Math.round(scene.clientHeight - scroller.clientHeight));
        const extraStopCount = Math.ceil(overflowHeight / scroller.clientHeight);
        return Array.from(
            { length: extraStopCount + 1 },
            (_, stopIndex) => sceneTop + (extraStopCount ? (overflowHeight * stopIndex) / extraStopCount : 0),
        );
    });

const scrollToPosition = (scroller: Element, position: number) => {
    const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(scroller, {
        scrollTop: position,
        duration: shouldReduceMotion ? 0 : SCENE_TRANSITION_SECONDS,
        ease: 'power3.inOut',
        overwrite: true,
    });
};

const getKeyDirection = (event: KeyboardEvent): ScrollDirection | null => {
    if (event.key === 'ArrowDown' || event.key === 'PageDown') return 1;
    if (event.key === 'ArrowUp' || event.key === 'PageUp') return -1;
    if (event.key === ' ') return event.shiftKey ? -1 : 1;
    return null;
};

/** 휠, 스와이프, 키보드 입력 한 번에 `data-scene` 장면을 하나씩 넘깁니다. `data-scene-clickable` 장면은 배경을 눌러도 다음으로 넘어갑니다. */
export default function useSceneScroll() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [activeScene, setActiveScene] = useState(0);

    useGSAP(
        () => {
            const scroller = pageRef.current?.closest('main');
            if (!scroller) return;

            const scenes = [...scroller.querySelectorAll(SCENE_SELECTOR)];
            let currentScene = 0;
            let previousWheelTime = 0;
            let previousWheelDistance = 0;
            let touchStartY: number | null = null;

            const moveByStep = (direction: ScrollDirection) => {
                if (gsap.isTweening(scroller)) return;

                const stops = getStopPositions(scenes, scroller);
                const nextStop =
                    direction === 1
                        ? stops.find((stop) => stop > scroller.scrollTop + 2)
                        : stops.findLast((stop) => stop < scroller.scrollTop - 2);
                if (nextStop !== undefined) scrollToPosition(scroller, nextStop);
            };

            const handleWheel = (event: WheelEvent) => {
                if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
                event.preventDefault();

                const wheelDistance = Math.abs(event.deltaY) * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 40 : 1);
                const isAfterPause = event.timeStamp - previousWheelTime > WHEEL_GESTURE_GAP_MS;
                const isPushedAgain = wheelDistance >= WHEEL_NOTCH_DELTA && wheelDistance >= previousWheelDistance;
                previousWheelTime = event.timeStamp;
                previousWheelDistance = wheelDistance;

                if (wheelDistance > 0 && (isAfterPause || isPushedAgain)) moveByStep(event.deltaY > 0 ? 1 : -1);
            };

            const handleTouchStart = (event: TouchEvent) => {
                touchStartY = event.touches.length === 1 ? event.touches[0].clientY : null;
            };

            const handleTouchMove = (event: TouchEvent) => {
                if (event.touches.length > 1) return;
                if (event.cancelable) event.preventDefault();
                if (touchStartY === null) return;

                const swipeDistance = touchStartY - event.touches[0].clientY;
                if (Math.abs(swipeDistance) < SWIPE_DISTANCE_PX) return;
                touchStartY = null;
                moveByStep(swipeDistance > 0 ? 1 : -1);
            };

            const handleClick = (event: MouseEvent) => {
                if (!(event.target instanceof Element)) return;
                if (!event.target.closest(CLICKABLE_SCENE_SELECTOR)) return;
                if (event.target.closest(INTERACTIVE_SELECTOR)) return;
                // 글자를 끌어서 선택한 뒤에 생기는 클릭으로는 넘기지 않습니다.
                if (window.getSelection()?.isCollapsed === false) return;
                moveByStep(1);
            };

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
                if (event.target instanceof Element) {
                    if (event.target.closest(EDITABLE_SELECTOR)) return;
                    if (event.key === ' ' && event.target.closest('button')) return;
                }

                if (event.key === 'Home' || event.key === 'End') {
                    event.preventDefault();
                    const stops = getStopPositions(scenes, scroller);
                    scrollToPosition(scroller, event.key === 'Home' ? 0 : stops[stops.length - 1]);
                    return;
                }

                const direction = getKeyDirection(event);
                if (!direction) return;
                event.preventDefault();
                if (!event.repeat) moveByStep(direction);
            };

            const handleScroll = () => {
                const viewportCenter = scroller.scrollTop + scroller.clientHeight / 2;
                currentScene = Math.max(
                    0,
                    scenes.findLastIndex((scene) => getSceneTop(scene, scroller) <= viewportCenter),
                );
                setActiveScene(currentScene);
            };

            let previousHeight = scroller.clientHeight;
            let previousWidth = scroller.clientWidth;
            const resizeObserver = new ResizeObserver(() => {
                if (scroller.clientHeight === previousHeight && scroller.clientWidth === previousWidth) return;
                previousHeight = scroller.clientHeight;
                previousWidth = scroller.clientWidth;
                gsap.killTweensOf(scroller);
                scroller.scrollTop = getSceneTop(scenes[currentScene], scroller);
            });

            resizeObserver.observe(scroller);
            scroller.addEventListener('wheel', handleWheel, { passive: false });
            scroller.addEventListener('touchstart', handleTouchStart, { passive: true });
            scroller.addEventListener('touchmove', handleTouchMove, { passive: false });
            scroller.addEventListener('click', handleClick);
            scroller.addEventListener('scroll', handleScroll, { passive: true });
            window.addEventListener('keydown', handleKeyDown);

            return () => {
                resizeObserver.disconnect();
                scroller.removeEventListener('wheel', handleWheel);
                scroller.removeEventListener('touchstart', handleTouchStart);
                scroller.removeEventListener('touchmove', handleTouchMove);
                scroller.removeEventListener('click', handleClick);
                scroller.removeEventListener('scroll', handleScroll);
                window.removeEventListener('keydown', handleKeyDown);
                gsap.killTweensOf(scroller);
            };
        },
        { scope: pageRef },
    );

    const goToScene = (sceneIndex: number) => {
        const scroller = pageRef.current?.closest('main');
        const scene = scroller?.querySelectorAll(SCENE_SELECTOR)[sceneIndex];
        if (scroller && scene) scrollToPosition(scroller, getSceneTop(scene, scroller));
    };

    return { pageRef, activeScene, goToScene };
}
