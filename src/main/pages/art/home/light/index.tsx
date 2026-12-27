import { lg, md } from '@css/container';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import ClosingStroke from './closing-stroke.component';
import CompanyFooter from './company-footer.component';
import LightBox from './light-box.component';
import PressedHeart from './pressed-heart.component';
import SupportRequest from './support-request';

const LINE_INTERVAL_SECONDS = 0.45;

const MESSAGE_VARIANTS = {
    hidden: {},
    shown: { transition: { staggerChildren: LINE_INTERVAL_SECONDS } },
};

const LINE_VARIANTS = {
    hidden: { opacity: 0, y: 20 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const } },
};

const SUPPORT_LINES = [
    { text: '작품이 판매되면 수익금의 일부가', isStrong: true },
    { text: '신입 작가, 학생, 또는 예술을 꿈꾸는 이웃에게 전해집니다.', isStrong: true },
    { text: '우리는 지금도 도움이 필요한 곳을 찾고 있어요.', isStrong: false },
];

export default function LightPartial() {
    const heartRef = useRef<HTMLDivElement>(null);
    const [isHeartPressed, setIsHeartPressed] = useState(false);
    const [hasStrokePassed, setHasStrokePassed] = useState(false);
    const [isBoxSettled, setIsBoxSettled] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const isGlowing = isBoxSettled || Boolean(shouldReduceMotion);
    // 느린 기기에서 획이 늦게 지나가더라도 조명이 켜질 때는 글귀가 보이게 합니다.
    const isMessageVisible = hasStrokePassed || isGlowing;

    const handleSettle = useCallback(() => setIsBoxSettled(true), []);

    return (
        <section
            data-scene
            className="relative isolate w-full min-h-svh flex flex-col overflow-hidden text-white bg-linear-to-br from-[#9dbcc4] via-[#6b97a6] to-[#46697a]"
            aria-labelledby="light-title"
        >
            <div
                className={clsx(
                    'w-full pt-[7svh] flex-1 flex flex-col items-center justify-evenly',
                    lg('pt-[5svh] grid grid-cols-[46%_54%] items-center justify-items-center'),
                )}
            >
                <LightBox
                    className={clsx(
                        'shrink-0 w-[min(52vw,32svh)] self-start ml-[7vw]',
                        lg('w-[min(60svh,37vw)] self-center ml-0'),
                    )}
                    isGlowing={isGlowing}
                    onSettle={handleSettle}
                />
                <div className={clsx('px-6 flex flex-col items-start gap-3', lg('px-0 gap-[2.5svh]'))}>
                    <div
                        ref={heartRef}
                        className={clsx(
                            'relative shrink-0 w-[17.5vw] aspect-square self-end',
                            lg('w-[7.6vw] self-start'),
                        )}
                    >
                        <PressedHeart isPressed={isHeartPressed || Boolean(shouldReduceMotion)} isGlowing={isGlowing} />
                    </div>
                    <motion.div
                        className="relative flex flex-col items-start gap-[inherit]"
                        variants={MESSAGE_VARIANTS}
                        initial={shouldReduceMotion ? false : 'hidden'}
                        animate={isMessageVisible ? 'shown' : 'hidden'}
                    >
                        <h2
                            id="light-title"
                            className={clsx(
                                "font-['Nanum_Myeongjo',serif] text-[clamp(1.25rem,5.4vw,2.25rem)] font-extrabold leading-normal whitespace-nowrap",
                                lg('text-[clamp(1.75rem,min(2.6vw,4.4svh),3.5rem)] leading-normal'),
                            )}
                        >
                            <motion.span className="block" variants={LINE_VARIANTS}>
                                우리는 여러분의 작품이{' '}
                            </motion.span>
                            <motion.span className="block" variants={LINE_VARIANTS}>
                                세상을{' '}
                                <span
                                    className={clsx(
                                        'transition-colors duration-1000 motion-reduce:transition-none',
                                        isGlowing && 'text-[#ffe39a]',
                                    )}
                                >
                                    더 밝게
                                </span>{' '}
                                비출 수 있게 합니다.
                            </motion.span>
                        </h2>
                        <p className={clsx('text-sm leading-relaxed break-keep', md('text-lg'))}>
                            {SUPPORT_LINES.map(({ text, isStrong }) => (
                                <motion.span
                                    key={text}
                                    className={clsx('block', isStrong && 'font-bold')}
                                    variants={LINE_VARIANTS}
                                >
                                    {text}{' '}
                                </motion.span>
                            ))}
                        </p>
                        <motion.div variants={LINE_VARIANTS}>
                            <SupportRequest />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
            <ClosingStroke
                className="absolute inset-0 -z-10 w-full h-full"
                heartRef={heartRef}
                onPressHeart={() => setIsHeartPressed(true)}
                onPass={() => setHasStrokePassed(true)}
            />

            <div
                className={clsx(
                    'relative w-full px-6 pt-8 pb-5 bg-linear-to-b from-transparent via-[#1f3f4b]/25 via-45% to-[#17323d]',
                    md('pt-16 pb-6'),
                )}
            >
                <CompanyFooter />
            </div>
        </section>
    );
}
