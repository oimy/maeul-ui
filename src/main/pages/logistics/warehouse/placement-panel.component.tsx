import clsx from 'clsx';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCw } from 'lucide-react';
import LevelStepper from './level-stepper.component';
import ObstacleSizeFields from './obstacle-size-fields.component';
import { getEntryId, getEntryName, type PlanEntry } from './plan-entry';
import {
    formatMeters,
    GRID_STEP,
    isFacingAlongDepth,
    RACK_WIDTHS,
    resizeRack,
    WALL_NAMES,
    type PalletCount,
    type WarehouseSize,
} from './warehouse';

interface PlacementPanelProps {
    draft: PlanEntry;
    warehouseSize: WarehouseSize;
    isMoving: boolean;
    isPlaceable: boolean;
    onChangeDraft: (draft: PlanEntry) => void;
    onNudge: (stepX: number, stepZ: number) => void;
    onRotate: () => void;
    onPlace: () => void;
    onCancel: () => void;
}

const PALLET_COUNTS: PalletCount[] = [2, 3];
const NUDGES = [
    { label: '왼쪽', Icon: ArrowLeft, stepX: -GRID_STEP, stepZ: 0 },
    { label: '뒤쪽', Icon: ArrowUp, stepX: 0, stepZ: -GRID_STEP },
    { label: '앞쪽', Icon: ArrowDown, stepX: 0, stepZ: GRID_STEP },
    { label: '오른쪽', Icon: ArrowRight, stepX: GRID_STEP, stepZ: 0 },
];

export default function PlacementPanel({
    draft,
    warehouseSize,
    isMoving,
    isPlaceable,
    onChangeDraft,
    onNudge,
    onRotate,
    onPlace,
    onCancel,
}: PlacementPanelProps) {
    const name = getEntryName(draft);
    const nudges = NUDGES.filter(
        ({ stepX }) => draft.kind !== 'door' || isFacingAlongDepth(draft.door.wall) === (stepX !== 0),
    );

    return (
        <div className="min-h-0 flex-1 flex flex-col">
            <div className="min-h-0 flex-1 px-5 py-5 flex flex-col gap-5 overflow-y-auto">
                <h2 className="text-xl font-bold">
                    {isMoving ? `${name} ${getEntryId(draft)} 옮기기` : `새 ${name} 놓기`}
                </h2>

                {draft.kind === 'rack' && (
                    <LevelStepper
                        levelCount={draft.rack.levelCount}
                        warehouseHeight={warehouseSize.height}
                        onChangeLevelCount={(levelCount) =>
                            onChangeDraft({ kind: 'rack', rack: resizeRack(draft.rack, { levelCount }) })
                        }
                    />
                )}
                {draft.kind === 'obstacle' && (
                    <ObstacleSizeFields
                        obstacle={draft.obstacle}
                        warehouseSize={warehouseSize}
                        onChangeObstacle={(obstacle) => onChangeDraft({ kind: 'obstacle', obstacle })}
                    />
                )}

                <div className="flex items-center justify-between gap-3">
                    <span className="text-base font-semibold">{formatMeters(GRID_STEP)}씩 옮기기</span>
                    <div className="flex gap-1">
                        {nudges.map(({ label, Icon, stepX, stepZ }) => (
                            <button
                                key={label}
                                className="size-11 flex items-center justify-center rounded-xl bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                                type="button"
                                aria-label={`${label}으로 옮기기`}
                                onClick={() => onNudge(stepX, stepZ)}
                            >
                                <Icon className="size-5" aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    className="shrink-0 h-13 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                    type="button"
                    onClick={onRotate}
                >
                    <RotateCw className="size-5" aria-hidden="true" />
                    {draft.kind === 'door' ? `다음 벽으로 (지금 ${WALL_NAMES[draft.door.wall]})` : '90° 돌리기'}
                </button>

                {draft.kind === 'rack' && (
                    <fieldset>
                        <legend className="text-base font-semibold">한 단에 놓는 팔레트</legend>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            {PALLET_COUNTS.map((palletCount) => (
                                <label
                                    key={palletCount}
                                    className="h-13 flex items-center justify-center rounded-xl border border-[#b4c3d4] text-base cursor-pointer transition-colors has-checked:border-[#2f6fc4] has-checked:font-bold has-checked:bg-[#e1ecfa] has-focus-visible:outline-3 has-focus-visible:outline-offset-1 has-focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                                >
                                    <input
                                        className="sr-only"
                                        type="radio"
                                        name="pallet-count"
                                        checked={draft.rack.palletCount === palletCount}
                                        onChange={() =>
                                            onChangeDraft({
                                                kind: 'rack',
                                                rack: resizeRack(draft.rack, { palletCount }),
                                            })
                                        }
                                    />
                                    {palletCount}개 (폭 {formatMeters(RACK_WIDTHS[palletCount])})
                                </label>
                            ))}
                        </div>
                    </fieldset>
                )}
            </div>

            <div className="px-5 py-3 flex gap-2 border-t border-[#d5dfea]">
                <button
                    className="h-13 px-5 rounded-full text-base font-semibold cursor-pointer transition-colors hover:bg-[#e6eef8] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                    type="button"
                    onClick={onCancel}
                >
                    {!isMoving && draft.kind === 'rack' ? '그만 놓기' : '취소'}
                </button>
                <button
                    className={clsx(
                        'h-13 flex-1 rounded-full text-base font-bold focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]',
                        isPlaceable
                            ? 'bg-linear-to-r from-[#ffc08f] to-[#ffdc92] cursor-pointer transition-transform active:scale-98 motion-reduce:transition-none'
                            : 'text-[#56657a] bg-[#e3e8ee] cursor-not-allowed',
                    )}
                    type="button"
                    disabled={!isPlaceable}
                    onClick={onPlace}
                >
                    {isPlaceable ? '여기에 놓기' : '놓을 수 없는 자리'}
                </button>
            </div>
        </div>
    );
}
