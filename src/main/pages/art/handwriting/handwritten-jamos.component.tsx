import { useId } from 'react';
import { getPositionedJamos } from './handwritten-letters';
import { STROKE_LENGTH } from './write-letters';

const BRUSH_WIDTH = 120;

/** 글자를 자모별로 그립니다. 마스크의 획을 `addWritingStrokes`로 움직이면 손으로 쓰는 것처럼 나타납니다. */
export default function HandwrittenJamos({ text, jamoColors }: { text: string; jamoColors?: string[] }) {
    const maskId = useId();

    return getPositionedJamos(text).map((jamo, jamoIndex) => (
        <g key={`${maskId}-${jamoIndex}`} transform={`translate(${jamo.left} 0)`}>
            <mask id={`${maskId}-${jamoIndex}`} maskUnits="userSpaceOnUse" x={-100} y={0} width={900} height={1200}>
                {jamo.strokes.map((stroke) => (
                    <path
                        key={stroke}
                        data-letter-stroke
                        d={stroke}
                        pathLength={STROKE_LENGTH}
                        strokeDasharray={`${STROKE_LENGTH} ${STROKE_LENGTH * 2}`}
                        stroke="white"
                        strokeWidth={BRUSH_WIDTH}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                ))}
            </mask>
            <path
                d={jamo.outline}
                fill={jamoColors?.[jamoIndex] ?? 'currentColor'}
                mask={`url(#${maskId}-${jamoIndex})`}
            />
        </g>
    ));
}
