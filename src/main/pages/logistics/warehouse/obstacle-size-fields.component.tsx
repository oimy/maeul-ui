import clsx from 'clsx';
import { useId, useState } from 'react';
import { formatMeters, GRID_STEP, type Obstacle, type WarehouseSize } from './warehouse';

interface LengthFieldProps {
    label: string;
    length: number;
    maxLength: number;
    onChangeLength: (length: number) => void;
}

function LengthField({ label, length, maxLength, onChangeLength }: LengthFieldProps) {
    const id = useId();
    // 입력하는 동안에는 적은 글자를 그대로 두고, 벗어나면 실제로 적용된 크기를 보여 줍니다.
    const [typedText, setTypedText] = useState<string | null>(null);
    const parseLength = (text: string) => Math.round((Number(text) * 100) / GRID_STEP) * GRID_STEP;
    const isAllowed = (nextLength: number) => nextLength >= GRID_STEP && nextLength <= maxLength;
    const hasError = typedText !== null && !isAllowed(parseLength(typedText));

    return (
        <div className="min-w-0">
            <label className="block text-base" htmlFor={id}>
                {label}
            </label>
            <div
                className={clsx(
                    'mt-1 h-13 px-3 flex items-center gap-1 rounded-xl border bg-white focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-[#2f6fc4]',
                    hasError ? 'border-[#b3302b]' : 'border-[#b4c3d4]',
                )}
            >
                <input
                    id={id}
                    className="w-full min-w-0 text-lg font-semibold tabular-nums bg-transparent outline-none"
                    type="number"
                    inputMode="decimal"
                    step={0.1}
                    value={typedText ?? length / 100}
                    aria-invalid={hasError || undefined}
                    aria-describedby={hasError ? `${id}-error` : undefined}
                    onChange={(event) => {
                        setTypedText(event.target.value);
                        const nextLength = parseLength(event.target.value);
                        if (isAllowed(nextLength)) onChangeLength(nextLength);
                    }}
                    onBlur={() => setTypedText(null)}
                />
                <span className="text-base text-[#4a5a6c]">m</span>
            </div>
            {hasError && (
                <p id={`${id}-error`} className="mt-1 text-sm leading-relaxed text-[#a02823] break-keep" role="alert">
                    {formatMeters(GRID_STEP)}부터 {formatMeters(maxLength)}까지
                </p>
            )}
        </div>
    );
}

interface ObstacleSizeFieldsProps {
    obstacle: Obstacle;
    warehouseSize: WarehouseSize;
    onChangeObstacle: (obstacle: Obstacle) => void;
}

export default function ObstacleSizeFields({ obstacle, warehouseSize, onChangeObstacle }: ObstacleSizeFieldsProps) {
    return (
        <fieldset>
            <legend className="text-base font-semibold">장애물 크기</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
                <LengthField
                    label="가로"
                    length={obstacle.width}
                    maxLength={warehouseSize.width}
                    onChangeLength={(width) => onChangeObstacle({ ...obstacle, width })}
                />
                <LengthField
                    label="세로"
                    length={obstacle.depth}
                    maxLength={warehouseSize.depth}
                    onChangeLength={(depth) => onChangeObstacle({ ...obstacle, depth })}
                />
                <LengthField
                    label="높이"
                    length={obstacle.height}
                    maxLength={warehouseSize.height}
                    onChangeLength={(height) => onChangeObstacle({ ...obstacle, height })}
                />
            </div>
        </fieldset>
    );
}
