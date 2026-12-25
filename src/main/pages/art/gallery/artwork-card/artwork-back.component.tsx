import { md } from '@css/container';
import clsx from 'clsx';
import { ChevronUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useId } from 'react';
import type { Artwork } from '../artworks';
import CharityMessage from './charity-message.component';
import FieldTitle from './field-title.component';

interface ArtworkBackProps {
    artwork: Artwork;
    isVisible: boolean;
    isDescriptionOpen: boolean;
    onToggleDescription: () => void;
}

export default function ArtworkBack({ artwork, isVisible, isDescriptionOpen, onToggleDescription }: ArtworkBackProps) {
    const descriptionId = useId();
    const shouldReduceMotion = useReducedMotion();
    const slideTransition = { duration: shouldReduceMotion ? 0 : 0.6, ease: [0.3, 0.7, 0.2, 1] as const };

    return (
        <div className="@container-size relative w-full h-full bg-linear-to-br from-[#fffaf1] via-[#fdf0ec] to-[#e6f3f0] shadow-[0_2px_4px_rgb(32_48_47/20%),0_22px_44px_rgb(32_48_47/22%)]">
            <img
                className="absolute inset-0 w-full h-full object-cover opacity-10"
                src={artwork.image}
                alt=""
                loading="lazy"
            />
            <div className="absolute inset-x-0 top-0 bottom-12 overflow-hidden">
                <motion.div
                    className="absolute inset-0 px-4 pt-3 flex flex-col items-center justify-center gap-[clamp(0.5rem,6cqh,2.5rem)]"
                    aria-hidden={isDescriptionOpen}
                    initial={false}
                    animate={{ y: isDescriptionOpen ? '-100%' : '0%', opacity: isDescriptionOpen ? 0 : 1 }}
                    transition={slideTransition}
                >
                    <FieldTitle name={artwork.field.name} isVisible={isVisible} />
                    <CharityMessage artwork={artwork} isVisible={isVisible} />
                </motion.div>
                <motion.div
                    id={descriptionId}
                    className="absolute inset-0 px-5 pt-3 flex items-center justify-center"
                    aria-hidden={!isDescriptionOpen}
                    initial={false}
                    animate={{ y: isDescriptionOpen ? '0%' : '40%', opacity: isDescriptionOpen ? 1 : 0 }}
                    transition={slideTransition}
                >
                    <p className="max-w-136 font-['Nanum_Myeongjo',serif] text-[clamp(1.125rem,5.5cqmin,2rem)] leading-relaxed break-keep">
                        {artwork.description}
                    </p>
                </motion.div>
            </div>
            <button
                className={clsx(
                    'absolute inset-x-0 bottom-0 h-fit pb-5 flex-col flex items-center justify-center gap-0',
                    'text-base font-semibold cursor-pointer hover:underline underline-offset-4 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-art-ink',
                    md('text-xl'),
                )}
                type="button"
                aria-label={`${artwork.title} 작품 설명`}
                aria-expanded={isDescriptionOpen}
                aria-controls={descriptionId}
                onClick={onToggleDescription}
            >
                <ChevronUp
                    className={clsx(
                        'w-30 transition-transform duration-300 motion-reduce:transition-none',
                        isDescriptionOpen && 'rotate-180',
                    )}
                />
                <p>작품 설명 보기</p>
            </button>
        </div>
    );
}
