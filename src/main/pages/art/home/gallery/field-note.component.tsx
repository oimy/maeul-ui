import { lg, max_lg, md } from '@css/container';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import type { Artwork } from './artworks';
import CountUp from './count-up.component';

/** 붓질이 그림 곁을 지나가면 나타나는 분야 소개입니다. 좁은 화면에서 세로 그림은 옆 빈자리에, 가로 그림은 위에 놓입니다. */
export default function FieldNote({ artwork, isPassed }: { artwork: Artwork; isPassed: boolean }) {
    const shouldReduceMotion = useReducedMotion();
    const isVisible = isPassed || Boolean(shouldReduceMotion);
    const { name, creatorCount, soldArtworkCount, group } = artwork.field;
    const isPortrait = artwork.imageWidth < artwork.imageHeight;
    const lines = [
        { before: `${name} ${group.creatorLabel}`, count: creatorCount, after: ['명이'] },
        { before: null, count: soldArtworkCount, after: ['점을', group.activity] },
    ];

    return (
        <p
            className={clsx(
                "font-['Nanum_Myeongjo',serif] text-sm font-bold leading-tight whitespace-nowrap",
                md('text-base leading-tight'),
                lg('absolute', 'text-[clamp(1.125rem,2.2svh,1.5rem)] leading-tight'),
                isPortrait
                    ? max_lg(
                          'absolute top-0 h-[max(17rem,31svh)] flex flex-col justify-center',
                          'group-odd/artwork:right-0 group-odd/artwork:text-right',
                      )
                    : max_lg('mb-2 flex flex-wrap items-baseline gap-x-1.5 group-even/artwork:justify-end'),
                isPortrait && 'md:max-lg:h-[36.5svh]',
                artwork.notePlacementClassName,
            )}
            data-trail-landmark={artwork.id}
        >
            {lines.map(({ before, count, after }, lineIndex) => (
                <motion.span
                    key={after.join(' ')}
                    className="block"
                    initial={false}
                    animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 16 }}
                    transition={
                        shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.7, delay: lineIndex * 0.25, ease: [0.2, 0.8, 0.2, 1] }
                    }
                >
                    {before && <span className={clsx(isPortrait && 'max-lg:block')}>{before} </span>}
                    <strong
                        className={clsx(
                            'font-extrabold tabular-nums',
                            isPortrait ? 'text-3xl' : 'text-xl',
                            lg('text-[clamp(1.75rem,4.2svh,3rem)] leading-tight'),
                        )}
                    >
                        <CountUp
                            count={count}
                            isCounting={isVisible}
                            delaySeconds={lineIndex * 0.25}
                            durationSeconds={1.4}
                        />
                    </strong>
                    {after.map((word, wordIndex) => (
                        <span key={word} className={clsx(isPortrait && wordIndex > 0 && 'max-lg:block')}>
                            {wordIndex > 0 && ' '}
                            {word}
                        </span>
                    ))}
                </motion.span>
            ))}
        </p>
    );
}
