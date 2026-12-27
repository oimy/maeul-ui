import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect } from 'react';

interface CountUpProps {
    count: number;
    isCounting: boolean;
    delaySeconds: number;
    durationSeconds: number;
}

export default function CountUp({ count, isCounting, delaySeconds, durationSeconds }: CountUpProps) {
    const shouldReduceMotion = useReducedMotion();
    const currentCount = useMotionValue(0);
    const countText = useTransform(currentCount, (value) => Math.round(value).toLocaleString('ko-KR'));

    useEffect(() => {
        if (shouldReduceMotion) {
            currentCount.set(count);
            return;
        }
        if (!isCounting) return;

        currentCount.set(0);
        const countAnimation = animate(currentCount, count, {
            delay: delaySeconds,
            duration: durationSeconds,
            ease: [0.2, 0.7, 0.2, 1],
        });
        return () => countAnimation.stop();
    }, [count, currentCount, delaySeconds, durationSeconds, isCounting, shouldReduceMotion]);

    return (
        <>
            <span className="sr-only">{count.toLocaleString('ko-KR')}</span>
            <motion.span aria-hidden="true">{countText}</motion.span>
        </>
    );
}
