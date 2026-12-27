const SCROLL_DURATION_MS = 600;
/** 터치한 손가락이 살짝 움직인 정도로는 이동을 멈추지 않습니다. */
const SWIPE_DISTANCE_PX = 30;

const easeInOut = (progress: number) => (progress < 0.5 ? 2 * progress ** 2 : 1 - (2 - 2 * progress) ** 2 / 2);

const getTargetTop = (element: Element, scroller: Element, block: 'start' | 'center') => {
    const elementBounds = element.getBoundingClientRect();
    const elementTop = elementBounds.top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    return block === 'start'
        ? elementTop - parseFloat(getComputedStyle(element).scrollMarginTop)
        : elementTop - (scroller.clientHeight - elementBounds.height) / 2;
};

/**
 * 브라우저의 smooth 스크롤은 모바일 기기에서 도중에 취소될 수 있어 직접 움직입니다.
 * 움직이는 동안 화면 배치가 바뀌어도 맞는 자리에 멈추도록 목표 위치를 매번 다시 계산합니다.
 */
export const scrollToElement = (element: Element, block: 'start' | 'center') => {
    const scroller = element.closest('main');
    if (!scroller) return () => {};

    const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startTop = scroller.scrollTop;
    const startTime = performance.now();
    let touchStartY: number | null = null;
    let frameId = 0;

    const stopScroll = () => {
        cancelAnimationFrame(frameId);
        scroller.removeEventListener('wheel', stopScroll);
        scroller.removeEventListener('touchmove', handleTouchMove);
    };

    // 사용자가 직접 스크롤하기 시작하면 화면을 붙잡지 않습니다.
    const handleTouchMove = (event: TouchEvent) => {
        const touchY = event.touches[0].clientY;
        touchStartY ??= touchY;
        if (Math.abs(touchY - touchStartY) > SWIPE_DISTANCE_PX) stopScroll();
    };

    // 지난 시간으로 위치를 정해, 느린 기기에서 화면이 몇 번 건너뛰어도 제시간에 도착합니다.
    const moveScroller = () => {
        const progress = shouldReduceMotion ? 1 : Math.min((performance.now() - startTime) / SCROLL_DURATION_MS, 1);
        scroller.scrollTop = startTop + (getTargetTop(element, scroller, block) - startTop) * easeInOut(progress);
        if (progress < 1) frameId = requestAnimationFrame(moveScroller);
        else stopScroll();
    };

    scroller.addEventListener('wheel', stopScroll, { passive: true });
    scroller.addEventListener('touchmove', handleTouchMove, { passive: true });
    frameId = requestAnimationFrame(moveScroller);
    return stopScroll;
};
