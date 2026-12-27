import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import HandwrittenJamos from '../../handwriting/handwritten-jamos.component';
import { getTextWidth } from '../../handwriting/handwritten-letters';
import { addWritingStrokes } from '../../handwriting/write-letters';

gsap.registerPlugin(useGSAP);

const WRITING_START_SECONDS = 0.45;
const LETTER_TOP = 190;
const LETTER_HEIGHT = 840;

export default function FieldTitle({ name, isVisible }: { name: string; isVisible: boolean }) {
    const titleRef = useRef<HTMLParagraphElement>(null);

    useGSAP(
        () => {
            const title = titleRef.current;
            if (!title || !isVisible) return;

            gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
                addWritingStrokes(gsap.timeline({ delay: WRITING_START_SECONDS }), title);
            });
        },
        { scope: titleRef, dependencies: [isVisible], revertOnUpdate: true },
    );

    return (
        <p ref={titleRef}>
            <span className="sr-only">{name}</span>
            <svg
                className="h-[clamp(3.5rem,24cqmin,8rem)] w-auto"
                viewBox={`0 ${LETTER_TOP} ${getTextWidth(name)} ${LETTER_HEIGHT}`}
                fill="none"
                overflow="visible"
                aria-hidden="true"
            >
                <HandwrittenJamos text={name} />
            </svg>
        </p>
    );
}
