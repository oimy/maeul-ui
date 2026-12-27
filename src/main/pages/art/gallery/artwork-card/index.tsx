import { lg, md } from '@css/container';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import ArtworkBack from './artwork-back.component';
import type { Artwork } from '../artworks';

export default function ArtworkCard({ artwork }: { artwork: Artwork }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isDescriptionOpen, setIsDescriptionOpen] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const aspectRatio = `${artwork.imageWidth} / ${artwork.imageHeight}`;

    const handleFlip = () => {
        if (!isFlipped) setIsDescriptionOpen(false);
        setIsFlipped(!isFlipped);
    };

    return (
        <article>
            <motion.div
                className={clsx(
                    'relative w-full h-[max(17rem,31svh)] perspective-[90rem]',
                    md('h-[36.5svh]'),
                    lg('h-auto'),
                )}
                style={{ aspectRatio }}
                initial={false}
                animate={{ rotate: isFlipped ? 0 : artwork.tiltDegrees }}
                whileHover={shouldReduceMotion ? undefined : { rotate: 0, scale: 1.02 }}
                transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 18 }}
            >
                <motion.div
                    className="relative w-full h-full transform-3d"
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.8, ease: [0.4, 0, 0.2, 1] }}
                >
                    <div
                        className="absolute inset-0 flex group-even/artwork:justify-end backface-hidden"
                        aria-hidden={isFlipped}
                    >
                        <div className="relative h-full max-w-full" style={{ aspectRatio }}>
                            <img
                                className="w-full h-full object-cover shadow-[0_2px_4px_rgb(32_48_47/20%),0_22px_44px_rgb(32_48_47/22%)]"
                                src={artwork.image}
                                alt={artwork.imageAlt}
                                width={artwork.imageWidth}
                                height={artwork.imageHeight}
                                loading="lazy"
                            />
                        </div>
                    </div>
                    <div className="absolute inset-0 rotate-y-180 backface-hidden" inert={!isFlipped}>
                        <ArtworkBack
                            artwork={artwork}
                            isVisible={isFlipped}
                            isDescriptionOpen={isDescriptionOpen}
                            onToggleDescription={() => setIsDescriptionOpen(!isDescriptionOpen)}
                        />
                    </div>
                </motion.div>
                <button
                    className={clsx(
                        'absolute top-0 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-art-ink',
                        // 앞면에서는 그림만 덮고, 뒷면에서는 아래쪽의 작품 설명 버튼을 가리지 않게 합니다.
                        isFlipped
                            ? 'inset-x-0 bottom-12'
                            : 'h-full max-w-full group-odd/artwork:left-0 group-even/artwork:right-0',
                    )}
                    style={isFlipped ? undefined : { aspectRatio }}
                    type="button"
                    aria-label={`${artwork.title} 뒷면의 기부 이야기 보기`}
                    aria-pressed={isFlipped}
                    onClick={handleFlip}
                />
            </motion.div>

            <div className="mt-3 md:max-lg:mt-4 max-lg:group-even/artwork:text-right">
                <h3 className={clsx('text-lg font-bold leading-snug break-keep', md('text-xl leading-snug'))}>
                    {artwork.title}
                </h3>
                <p className="text-art-muted text-base leading-snug">
                    {artwork.artistName}, {artwork.field.name}
                </p>
            </div>
        </article>
    );
}
