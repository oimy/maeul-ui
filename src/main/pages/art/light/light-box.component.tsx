import firstFrameImage from '@assets/previews/love-light-first.jpg';
import lastFrameImage from '@assets/previews/love-light-last.jpg';
import clsx from 'clsx';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useId, useRef, useState } from 'react';

const LIGHT_BOX_VIDEO_URL = 'https://file.soia.asia/videos/love-light.mp4';

/** 영상(1920x1012)에서 이 요소가 차지하는 자리입니다. */
const BOX_VIEW_BOX = '580 268 710 515';

/** 영상 마지막 장면에 놓인 라이트박스의 외곽선입니다. 살짝 기울고 아래가 좁아 반듯한 사각형으로는 틈이 생깁니다. */
const BOX_OUTLINE =
    'M 588 271.5 L 1277 267 Q 1287 267 1287 277 L 1283 769 Q 1283 781.5 1271 781.5 L 595 785 Q 586 785 586 776 L 578.5 281 Q 578.5 271.5 588 271.5 Z';

const SURROUNDINGS = 'M -5000 -5000 H 7000 V 6000 H -5000 Z';

interface LightBoxProps {
    className: string;
    isGlowing: boolean;
    /** 영상이 끝나 라이트박스가 제자리에 놓이면 알립니다. */
    onSettle: () => void;
}

/** 이 요소의 자리가 영상 마지막 장면의 라이트박스와 겹치도록 영상을 둘레로 넓게 펼칩니다. */
export default function LightBox({ className, isGlowing, onSettle }: LightBoxProps) {
    const boxRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const outsideId = useId();
    const [canPlay, setCanPlay] = useState(true);
    const isInView = useInView(boxRef, { amount: 0.5, once: true });
    const shouldReduceMotion = useReducedMotion();
    const isStill = shouldReduceMotion || !canPlay;

    useEffect(() => {
        if (!isInView) return;
        videoRef.current?.play().catch((error: unknown) => {
            // 자동 재생이 막힌 기기에서는 마지막 장면을 바로 보여줍니다.
            if (error instanceof DOMException && error.name === 'NotAllowedError') {
                setCanPlay(false);
                onSettle();
            }
        });
    }, [isInView, onSettle]);

    const handleVideoError = () => {
        setCanPlay(false);
        onSettle();
    };

    const frameClassName = clsx(
        'absolute left-[-81.7%] top-[-52%] -z-40 w-[270.4%] max-w-none aspect-[1920/1012]',
        'mask-[linear-gradient(to_right,transparent,black_12%,black_76%,transparent),linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)] mask-intersect',
    );

    return (
        <div ref={boxRef} className={clsx('relative aspect-[710/515]', className)}>
            {isStill ? (
                <img
                    className={frameClassName}
                    src={lastFrameImage}
                    alt="LOVE라고 적힌 라이트박스"
                    width={1440}
                    height={758}
                />
            ) : (
                <video
                    ref={videoRef}
                    className={frameClassName}
                    src={LIGHT_BOX_VIDEO_URL}
                    poster={firstFrameImage}
                    preload="auto"
                    muted
                    playsInline
                    aria-label="LOVE라고 적힌 라이트박스를 두 손으로 바르게 놓는 영상"
                    tabIndex={-1}
                    onEnded={onSettle}
                    onError={handleVideoError}
                />
            )}
            {/* 조명이 켜지면 라이트박스 바깥만 조금 어두워지고, 둘레로 따뜻한 빛이 번집니다. */}
            <motion.svg
                className="absolute inset-0 -z-20 w-full h-full overflow-visible"
                viewBox={BOX_VIEW_BOX}
                initial={false}
                animate={{ opacity: isGlowing ? 1 : 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.6 }}
                aria-hidden="true"
            >
                <path d={`${SURROUNDINGS} ${BOX_OUTLINE}`} fill="#10262e" fillOpacity={0.32} fillRule="evenodd" />
            </motion.svg>
            <motion.div
                className="absolute inset-0 -z-20"
                initial={false}
                animate={{ opacity: isGlowing ? (shouldReduceMotion ? 1 : [0, 0.6, 0.35, 1]) : 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 1.6, times: [0, 0.25, 0.4, 1] }}
                aria-hidden="true"
            >
                <motion.svg
                    className="w-full h-full overflow-visible"
                    viewBox={BOX_VIEW_BOX}
                    animate={isGlowing && !shouldReduceMotion ? { opacity: [1, 0.7, 1] } : { opacity: 1 }}
                    transition={
                        isGlowing && !shouldReduceMotion
                            ? { duration: 4, delay: 1.6, ease: 'easeInOut', repeat: Infinity }
                            : { duration: 0 }
                    }
                >
                    <defs>
                        <mask id={outsideId} maskUnits="userSpaceOnUse" x="-200" y="-500" width="2300" height="2100">
                            <path d={`${SURROUNDINGS} ${BOX_OUTLINE}`} fill="white" fillRule="evenodd" />
                        </mask>
                    </defs>
                    <g mask={`url(#${outsideId})`}>
                        <path
                            className="blur-[95px]"
                            d={BOX_OUTLINE}
                            fill="#ffdda0"
                            stroke="#ffdda0"
                            strokeWidth={150}
                            opacity={0.5}
                        />
                        <path
                            className="blur-[25px]"
                            d={BOX_OUTLINE}
                            fill="#fff6dc"
                            stroke="#fff6dc"
                            strokeWidth={26}
                            opacity={0.85}
                        />
                    </g>
                </motion.svg>
            </motion.div>
        </div>
    );
}
