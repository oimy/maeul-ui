import clsx from 'clsx';
import { ArrowDown, ArrowUp, ChevronsDown, ChevronsUp, Redo2, Undo2 } from 'lucide-react';
import type { DriveDirection } from './drive-forklift';
import { formatWeight, getPalletWeight, type CarriedPallet } from './pallet';

interface DrivingPanelProps {
    carriedPallet: CarriedPallet | null;
    pressedDirections: DriveDirection[];
    onPress: (direction: DriveDirection) => void;
    onRelease: (direction: DriveDirection) => void;
    forkLevel: number;
    maxForkLevel: number;
    workName: string;
    canWork: boolean;
    onChangeForkLevel: (forkLevel: number) => void;
    onWork: () => void;
    onFinish: () => void;
}

const DRIVE_BUTTONS: { direction: DriveDirection; label: string; Icon: typeof ArrowUp; className: string }[] = [
    { direction: 'forward', label: '앞으로', Icon: ArrowUp, className: 'col-start-2 row-start-1' },
    { direction: 'left', label: '왼쪽으로 돌기', Icon: Undo2, className: 'col-start-1 row-start-2' },
    { direction: 'backward', label: '뒤로', Icon: ArrowDown, className: 'col-start-2 row-start-2' },
    { direction: 'right', label: '오른쪽으로 돌기', Icon: Redo2, className: 'col-start-3 row-start-2' },
];

const isPressKey = (key: string) => key === ' ' || key === 'Enter';

export default function DrivingPanel({
    carriedPallet,
    pressedDirections,
    onPress,
    onRelease,
    forkLevel,
    maxForkLevel,
    workName,
    canWork,
    onChangeForkLevel,
    onWork,
    onFinish,
}: DrivingPanelProps) {
    const forkButtons = [
        { label: '포크 내리기', Icon: ChevronsDown, nextLevel: forkLevel - 1, className: 'col-start-1 row-start-1' },
        { label: '포크 올리기', Icon: ChevronsUp, nextLevel: forkLevel + 1, className: 'col-start-3 row-start-1' },
    ];

    return (
        <div className="min-h-0 flex-1 flex flex-col">
            <div className="min-h-0 flex-1 px-5 py-3 flex flex-col items-center justify-center gap-3 overflow-y-auto landscape:justify-start landscape:pt-6">
                <p className="text-center text-base leading-relaxed text-[#3d4c5e] break-keep">
                    매뉴얼 모드입니다. 운전을 끝내면 계획 모드로 돌아갑니다.
                </p>
                <p className="text-lg font-bold tabular-nums" aria-live="polite">
                    포크 {forkLevel + 1}단
                </p>
                {carriedPallet && (
                    <p className="text-center text-base leading-relaxed break-keep">
                        {carriedPallet.productName} {carriedPallet.quantity.toLocaleString()}개 ·{' '}
                        <strong className="tabular-nums">{formatWeight(getPalletWeight(carriedPallet))}</strong>
                    </p>
                )}
                <div className="w-full max-w-72 grid grid-cols-3 gap-2">
                    {DRIVE_BUTTONS.map(({ direction, label, Icon, className }) => (
                        <button
                            key={direction}
                            className={clsx(
                                'h-16 flex items-center justify-center rounded-2xl cursor-pointer select-none touch-none [-webkit-touch-callout:none] transition-colors focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none',
                                pressedDirections.includes(direction) ? 'bg-[#ffd08a]' : 'bg-[#e6eef8]',
                                className,
                            )}
                            type="button"
                            aria-label={label}
                            onPointerDown={() => onPress(direction)}
                            onPointerUp={() => onRelease(direction)}
                            onPointerLeave={() => onRelease(direction)}
                            onPointerCancel={() => onRelease(direction)}
                            onContextMenu={(event) => event.preventDefault()}
                            onKeyDown={(event) => isPressKey(event.key) && onPress(direction)}
                            onKeyUp={(event) => isPressKey(event.key) && onRelease(direction)}
                            onBlur={() => onRelease(direction)}
                        >
                            <Icon className="size-7" aria-hidden="true" />
                        </button>
                    ))}
                    {forkButtons.map(({ label, Icon, nextLevel, className }) => (
                        <button
                            key={label}
                            className={clsx(
                                'h-16 flex flex-col items-center justify-center rounded-2xl text-sm font-semibold bg-[#fdebd9] cursor-pointer select-none touch-manipulation transition-colors hover:bg-[#fbdfc4] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:text-[#6b7888] disabled:bg-[#eef1f5] disabled:cursor-not-allowed motion-reduce:transition-none',
                                className,
                            )}
                            type="button"
                            disabled={nextLevel < 0 || nextLevel > maxForkLevel}
                            onClick={() => onChangeForkLevel(nextLevel)}
                        >
                            <Icon className="size-6" aria-hidden="true" />
                            {label}
                        </button>
                    ))}
                </div>
                <p className="hidden text-base leading-relaxed break-keep landscape:block">
                    키보드로는 방향키로 움직이고, A로 포크를 내리고 Z로 올립니다. 숫자 키로 단을 바로 고르고, 스페이스로
                    팔레트를 싣거나 놓습니다.
                </p>
            </div>
            <div className="px-5 py-3 flex gap-2 border-t border-[#d5dfea]">
                <button
                    className="shrink-0 h-13 px-5 rounded-full text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                    type="button"
                    onClick={onFinish}
                >
                    운전 끝내기
                </button>
                <button
                    className={clsx(
                        'min-w-0 flex-1 h-13 rounded-full text-base font-bold focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]',
                        canWork
                            ? 'bg-linear-to-r from-[#ffc08f] to-[#ffdc92] cursor-pointer transition-transform active:scale-98 motion-reduce:transition-none'
                            : 'text-[#56657a] bg-[#e3e8ee] cursor-not-allowed',
                    )}
                    type="button"
                    disabled={!canWork}
                    onClick={onWork}
                >
                    {workName}
                </button>
            </div>
        </div>
    );
}
