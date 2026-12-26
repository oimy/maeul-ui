import colorShapesImage from '@assets/artworks/color-shapes.jpg';
import sunsetSeaImage from '@assets/artworks/sunset-sea.jpg';
import whaleEveningImage from '@assets/artworks/whale-evening.jpg';
import { toast } from '@components/toast';
import { md } from '@css/container';
import clsx from 'clsx';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import BlankCanvas from './blank-canvas.component';

const PREVIEW_ARTWORKS = [
    { image: sunsetSeaImage, gathered: { x: '-6%', rotate: -4 }, spread: { x: '-34%', rotate: -13 } },
    { image: whaleEveningImage, gathered: { x: '6%', rotate: 4 }, spread: { x: '34%', rotate: 12 } },
    { image: colorShapesImage, gathered: { x: '0%', rotate: 0 }, spread: { x: '0%', rotate: -2 } },
];

interface EntranceDoorProps {
    title: string;
    description: string;
    children: ReactNode;
    /** 이동할 주소나 눌렀을 때 할 일 중 하나를 넘깁니다. */
    action: string | (() => void);
}

function EntranceDoor({ title, description, children, action }: EntranceDoorProps) {
    const className = clsx(
        'group/entrance w-full px-6 flex-1 flex items-center gap-10 text-left cursor-pointer',
        md('w-1/2 px-8 pt-[5svh] pb-[11svh] flex-none flex-col gap-0 text-center'),
        'focus-visible:outline-3 focus-visible:-outline-offset-8 focus-visible:outline-white',
    );
    const content = (
        <>
            <span className={clsx('relative z-10 min-w-0 flex flex-col items-start', md('items-center'))}>
                <span
                    className={clsx(
                        'flex items-center gap-1.5 text-xl font-bold leading-snug break-keep',
                        md('gap-3 text-4xl leading-snug'),
                    )}
                >
                    {title}
                    <ArrowRight
                        className="shrink-0 w-[1em] h-[1em] transition-transform duration-300 group-hover/entrance:translate-x-1.5 motion-reduce:transition-none"
                        aria-hidden="true"
                    />
                </span>
                <span className={clsx('mt-2 text-sm leading-relaxed break-keep text-balance', md('text-lg'))}>
                    {description}
                </span>
            </span>
            <span
                className={clsx(
                    'relative order-first shrink-0 w-[44%] h-full flex items-center justify-center',
                    md('order-0 w-full h-auto min-h-40 mt-6 flex-1'),
                )}
                aria-hidden="true"
            >
                {children}
            </span>
        </>
    );

    return typeof action === 'string' ? (
        <Link className={className} to={action}>
            {content}
        </Link>
    ) : (
        <button className={className} type="button" onClick={action}>
            {content}
        </button>
    );
}

export default function EntrancePartial({ onBrowse }: { onBrowse: () => void }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            className={clsx('relative w-full pt-10 pb-[16svh] flex-1 flex flex-col', md('pt-0 pb-0 flex-row'))}
            aria-label="작품 구경하기와 등록하기"
        >
            <EntranceDoor title="작품 구경하기" description="많은 작품을 만나보세요." action="/mall">
                {PREVIEW_ARTWORKS.map(({ image, gathered, spread }, artworkIndex) => (
                    <motion.span
                        key={image}
                        className="absolute w-[min(58%,14svh)] md:w-[min(40%,27svh,calc(62svh-20.5rem))] aspect-4/5"
                        initial={shouldReduceMotion ? spread : gathered}
                        whileInView={spread}
                        viewport={{ amount: 0.6 }}
                        transition={
                            shouldReduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 70, damping: 14, delay: artworkIndex * 0.08 }
                        }
                    >
                        <img
                            className={clsx(
                                'w-full h-full object-cover shadow-[0_18px_40px_rgb(20_12_8/38%)] transition-transform duration-500 group-hover/entrance:scale-105 motion-reduce:transition-none',
                            )}
                            src={image}
                            alt=""
                            width={400}
                            height={500}
                        />
                    </motion.span>
                ))}
            </EntranceDoor>
            <hr
                className={clsx(
                    'w-30 mt-12 shrink-0 h-px mx-6 border-0 bg-linear-to-r from-transparent via-white/60 to-transparent',
                    'self-center',
                    md('hidden'),
                )}
            />
            <EntranceDoor
                title="작품 등록하기"
                description="서랍 속 그림도 좋아요. 당신의 첫 획을 걸어보세요."
                action={() => toast.info('작품 등록은 아직 준비하고 있어요. 곧 열겠습니다.')}
            >
                <BlankCanvas />
            </EntranceDoor>
            <button
                className={clsx(
                    'absolute h-fit left-1/2 bottom-[1.5svh] -translate-x-1/2 px-4 py-1 flex flex-col items-center',
                    'text-art-ink text-base font-bold whitespace-nowrap cursor-pointer',
                    'underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-art-ink',
                    md('text-2xl'),
                )}
                type="button"
                onClick={onBrowse}
            >
                마을 전시회 방문하기
                <motion.span
                    animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
                    transition={{ duration: 1.6, ease: 'easeInOut', repeat: Infinity }}
                    aria-hidden="true"
                >
                    <ChevronDown className={clsx('w-5 h-5', md('w-10 h-10'))} />
                </motion.span>
            </button>
        </section>
    );
}
