import clsx from 'clsx';
import { CLIP_STEP_SECONDS, type Clip } from './gif-settings';

interface ClipSliderProps {
    clip: Clip;
    durationSeconds: number;
    onMoveStart: (seconds: number) => void;
    onMoveEnd: (seconds: number) => void;
}

const THUMB_CLASS_NAME = clsx(
    'absolute inset-0 w-full h-11 appearance-none bg-transparent pointer-events-none focus-visible:outline-none',
    '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#5b3a94] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-grab',
    '[&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#5b3a94] [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-grab',
    'focus-visible:[&::-webkit-slider-thumb]:outline-3 focus-visible:[&::-webkit-slider-thumb]:outline-[#6a45a8] focus-visible:[&::-moz-range-thumb]:outline-3 focus-visible:[&::-moz-range-thumb]:outline-[#6a45a8]',
);

export default function ClipSlider({ clip, durationSeconds, onMoveStart, onMoveEnd }: ClipSliderProps) {
    const startRatio = clip.startSeconds / durationSeconds;
    const endRatio = clip.endSeconds / durationSeconds;

    return (
        <div className="relative h-11">
            {/* 손잡이의 중심이 움직이는 범위에 맞춰 양쪽을 손잡이 반지름만큼 비웁니다. */}
            <div className="absolute inset-x-3.5 top-1/2 h-2 -translate-y-1/2 rounded-full overflow-hidden bg-[#ddd2ee]">
                <div
                    className="w-full h-full origin-left bg-linear-to-r from-[#f08bab] to-[#8d6bd0]"
                    style={{ transform: `translateX(${startRatio * 100}%) scaleX(${endRatio - startRatio})` }}
                />
            </div>
            <input
                // 두 손잡이가 오른쪽 끝에서 겹치면 시작 손잡이만 움직일 수 있으므로 위로 올립니다.
                className={clsx(THUMB_CLASS_NAME, startRatio > 0.5 && 'z-1')}
                type="range"
                aria-label="구간 시작"
                aria-valuetext={`${clip.startSeconds.toFixed(1)}초`}
                min={0}
                max={durationSeconds}
                step={CLIP_STEP_SECONDS}
                value={clip.startSeconds}
                onChange={(event) => onMoveStart(event.target.valueAsNumber)}
            />
            <input
                className={THUMB_CLASS_NAME}
                type="range"
                aria-label="구간 끝"
                aria-valuetext={`${clip.endSeconds.toFixed(1)}초`}
                min={0}
                max={durationSeconds}
                step={CLIP_STEP_SECONDS}
                value={clip.endSeconds}
                onChange={(event) => onMoveEnd(event.target.valueAsNumber)}
            />
        </div>
    );
}
