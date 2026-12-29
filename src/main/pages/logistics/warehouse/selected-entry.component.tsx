import { Move, Package, PackageOpen, Trash2 } from 'lucide-react';
import LevelStepper from './level-stepper.component';
import { fillRack, formatWeight, getPalletWeight } from './pallet';
import PalletManager from './pallet-manager.component';
import { getEntryId, getEntryName, type PlanEntry } from './plan-entry';
import { countPalletSlots, formatSize, resizeRack, WALL_NAMES, type Rack } from './warehouse';

interface SelectedEntryProps {
    entry: PlanEntry;
    warehouseHeight: number;
    nextPalletId: number;
    removalIssue: string | null;
    onChangeRack: (rack: Rack) => void;
    onMove: () => void;
    onRemove: () => void;
}

const describeEntry = (entry: PlanEntry) => {
    switch (entry.kind) {
        case 'rack': {
            const { pallets } = entry.rack;
            const totalWeight = pallets.reduce((total, pallet) => total + getPalletWeight(pallet), 0);
            return `팔레트 ${countPalletSlots([entry.rack])}칸 중 ${pallets.length}칸이 찼습니다. 모두 ${formatWeight(totalWeight)}입니다.`;
        }
        case 'door':
            return WALL_NAMES[entry.door.wall];
        case 'obstacle':
            return formatSize(entry.obstacle);
    }
};

export default function SelectedEntry({
    entry,
    warehouseHeight,
    nextPalletId,
    removalIssue,
    onChangeRack,
    onMove,
    onRemove,
}: SelectedEntryProps) {
    return (
        <section className="p-4 rounded-2xl bg-[#eaf2fc]" aria-labelledby="selected-entry-title">
            <h2 id="selected-entry-title" className="text-xl font-bold">
                {getEntryName(entry)} {getEntryId(entry)}
            </h2>
            <p className="mt-1 text-base leading-relaxed">{describeEntry(entry)}</p>

            {entry.kind === 'rack' && (
                <div className="mt-3 flex flex-col gap-3">
                    <LevelStepper
                        levelCount={entry.rack.levelCount}
                        warehouseHeight={warehouseHeight}
                        onChangeLevelCount={(levelCount) => onChangeRack(resizeRack(entry.rack, { levelCount }))}
                    />
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            className="h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-white cursor-pointer transition-colors hover:bg-[#f3f8ff] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:text-[#6b7888] disabled:cursor-not-allowed motion-reduce:transition-none"
                            type="button"
                            disabled={entry.rack.pallets.length === countPalletSlots([entry.rack])}
                            onClick={() => onChangeRack(fillRack(entry.rack, nextPalletId))}
                        >
                            <Package className="size-5" aria-hidden="true" />
                            모두 채우기
                        </button>
                        <button
                            className="h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-white cursor-pointer transition-colors hover:bg-[#f3f8ff] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:text-[#6b7888] disabled:cursor-not-allowed motion-reduce:transition-none"
                            type="button"
                            disabled={entry.rack.pallets.length === 0}
                            onClick={() => onChangeRack({ ...entry.rack, pallets: [] })}
                        >
                            <PackageOpen className="size-5" aria-hidden="true" />
                            모두 비우기
                        </button>
                    </div>
                    <PalletManager
                        key={entry.rack.id}
                        rack={entry.rack}
                        nextPalletId={nextPalletId}
                        onChangeRack={onChangeRack}
                    />
                </div>
            )}

            <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                    className="h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-white cursor-pointer transition-colors hover:bg-[#f3f8ff] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                    type="button"
                    onClick={onMove}
                >
                    <Move className="size-5" aria-hidden="true" />
                    {entry.kind === 'obstacle' ? '크기·위치' : '옮기기'}
                </button>
                <button
                    className="h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold text-[#a02823] bg-white cursor-pointer transition-colors hover:bg-[#fdeceb] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:text-[#6b7888] disabled:cursor-not-allowed motion-reduce:transition-none"
                    type="button"
                    disabled={removalIssue !== null}
                    onClick={onRemove}
                >
                    <Trash2 className="size-5" aria-hidden="true" />
                    지우기
                </button>
            </div>
            {removalIssue && <p className="mt-2 text-sm leading-relaxed text-[#3d4c5e] break-keep">{removalIssue}</p>}
        </section>
    );
}
