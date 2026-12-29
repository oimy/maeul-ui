import { Minus, Plus } from 'lucide-react';
import { formatMeters, getMaxLevelCount, MAX_LEVEL_COUNT } from './warehouse';

interface LevelStepperProps {
    levelCount: number;
    warehouseHeight: number;
    onChangeLevelCount: (levelCount: number) => void;
}

export default function LevelStepper({ levelCount, warehouseHeight, onChangeLevelCount }: LevelStepperProps) {
    const maxLevelCount = getMaxLevelCount(warehouseHeight);

    return (
        <div>
            <div className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold">단수</span>
                <div className="flex items-center gap-2">
                    <button
                        className="size-11 flex items-center justify-center rounded-xl bg-[#d9e5f4] cursor-pointer hover:bg-[#c9daee] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:opacity-40 disabled:cursor-not-allowed"
                        type="button"
                        aria-label="단수 줄이기"
                        disabled={levelCount <= 1}
                        onClick={() => onChangeLevelCount(levelCount - 1)}
                    >
                        <Minus className="size-5" aria-hidden="true" />
                    </button>
                    <span className="w-12 text-center text-lg font-bold tabular-nums" aria-live="polite">
                        {levelCount}단
                    </span>
                    <button
                        className="size-11 flex items-center justify-center rounded-xl bg-[#d9e5f4] cursor-pointer hover:bg-[#c9daee] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:opacity-40 disabled:cursor-not-allowed"
                        type="button"
                        aria-label="단수 늘리기"
                        disabled={levelCount >= maxLevelCount}
                        onClick={() => onChangeLevelCount(levelCount + 1)}
                    >
                        <Plus className="size-5" aria-hidden="true" />
                    </button>
                </div>
            </div>
            {levelCount >= maxLevelCount && maxLevelCount < MAX_LEVEL_COUNT && (
                <p className="mt-1 text-sm leading-relaxed text-[#3d4c5e] break-keep">
                    천장이 {formatMeters(warehouseHeight)}라서 {maxLevelCount}단까지 쌓을 수 있습니다.
                </p>
            )}
        </div>
    );
}
