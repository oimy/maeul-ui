import { TRAIL_END_COLOR } from '../gallery/trails';
import { motion, useReducedMotion } from 'motion/react';
import { useId } from 'react';

const HEART_PATH =
    'M 50 87 C 31 71 6 56 6 35.5 C 6 23 15.5 14 27.5 14 C 37 14 45.5 19 50 27.5 C 54.5 19 63 14 72.5 14 C 84.5 14 94 23 94 35.5 C 94 56 69 71 50 87 Z';

interface InnerEdgeProps {
    name: string;
    offsetX: number;
    offsetY: number;
    blur: number;
    color: string;
    opacity: number;
}

/** 도형 안쪽 가장자리의 한 방향에만 명암을 넣는 필터 조각입니다. 양수 방향이면 왼쪽 위에 생깁니다. */
function InnerEdge({ name, offsetX, offsetY, blur, color, opacity }: InnerEdgeProps) {
    return (
        <>
            <feOffset in="SourceAlpha" dx={offsetX} dy={offsetY} />
            <feGaussianBlur stdDeviation={blur} result={`${name}Blur`} />
            <feComposite in="SourceAlpha" in2={`${name}Blur`} operator="out" result={`${name}Shape`} />
            <feFlood floodColor={color} floodOpacity={opacity} />
            <feComposite in2={`${name}Shape`} operator="in" result={name} />
        </>
    );
}

interface PressedHeartProps {
    isPressed: boolean;
    isGlowing: boolean;
}

/** 획이 누르고 지나간 자리에 움푹 들어간 하트입니다. 조명이 켜지면 따뜻하게 빛나며 볼록하게 솟아오릅니다. */
export default function PressedHeart({ isPressed, isGlowing }: PressedHeartProps) {
    const shouldReduceMotion = useReducedMotion();
    const sunkenId = useId();
    const raisedId = useId();
    const glowTransition = { duration: shouldReduceMotion ? 0 : 1.2 };

    return (
        <motion.svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 100 100"
            initial={false}
            animate={{ opacity: isPressed || isGlowing ? 1 : 0, scale: isGlowing ? 1.16 : 1 }}
            transition={
                shouldReduceMotion
                    ? { duration: 0 }
                    : { opacity: { duration: 0.5 }, scale: { type: 'spring', stiffness: 90, damping: 9 } }
            }
            aria-hidden="true"
        >
            <defs>
                <filter id={sunkenId} x="-20%" y="-20%" width="140%" height="140%">
                    <InnerEdge name="shade" offsetX={4} offsetY={6} blur={4} color="#17424d" opacity={0.75} />
                    <InnerEdge name="light" offsetX={-1.5} offsetY={-2} blur={1} color="white" opacity={0.8} />
                    <feMerge>
                        <feMergeNode in="SourceGraphic" />
                        <feMergeNode in="shade" />
                        <feMergeNode in="light" />
                    </feMerge>
                </filter>
                <filter id={raisedId} x="-40%" y="-40%" width="180%" height="190%">
                    <InnerEdge name="shade" offsetX={-4} offsetY={-6} blur={5} color="#e08a4a" opacity={0.7} />
                    <InnerEdge name="light" offsetX={3} offsetY={4} blur={2.5} color="white" opacity={1} />
                    <feDropShadow
                        in="SourceAlpha"
                        dx="4"
                        dy="8"
                        stdDeviation="5"
                        floodColor="#0f2b35"
                        floodOpacity="0.55"
                        result="ground"
                    />
                    <feMerge>
                        <feMergeNode in="ground" />
                        <feMergeNode in="SourceGraphic" />
                        <feMergeNode in="shade" />
                        <feMergeNode in="light" />
                    </feMerge>
                </filter>
            </defs>
            <motion.path
                className="blur-[10px]"
                d={HEART_PATH}
                fill="#ffe3ab"
                initial={false}
                animate={{ opacity: isGlowing ? 0.9 : 0 }}
                transition={glowTransition}
            />
            <path d={HEART_PATH} fill={TRAIL_END_COLOR} filter={`url(#${sunkenId})`} />
            <motion.g initial={false} animate={{ opacity: isGlowing ? 1 : 0 }} transition={glowTransition}>
                <path d={HEART_PATH} fill="#ffedc2" filter={`url(#${raisedId})`} />
            </motion.g>
        </motion.svg>
    );
}
