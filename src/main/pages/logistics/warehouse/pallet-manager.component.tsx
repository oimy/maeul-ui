import clsx from 'clsx';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { createSampleCargo, formatWeight, getPalletWeight, type Pallet } from './pallet';
import PalletForm from './pallet-form.component';
import { getSlotKey, type Rack } from './warehouse';

interface PalletManagerProps {
    rack: Rack;
    nextPalletId: number;
    onChangeRack: (rack: Rack) => void;
}

/** 랙을 정면에서 본 모습 그대로 칸을 늘어놓고, 고른 칸의 팔레트를 관리합니다. */
export default function PalletManager({ rack, nextPalletId, onChangeRack }: PalletManagerProps) {
    const { palletCount, levelCount, pallets } = rack;
    const [selectedSlot, setSelectedSlot] = useState<Pick<Pallet, 'level' | 'slot'> | null>(null);
    const palletsBySlot = new Map(pallets.map((pallet) => [getSlotKey(pallet), pallet]));
    const levelsFromTop = Array.from({ length: levelCount }, (_, index) => levelCount - 1 - index);
    const slots = Array.from({ length: palletCount }, (_, slot) => slot);
    // 단수를 줄이면 고른 칸이 없어질 수 있습니다.
    const openedSlot = selectedSlot && selectedSlot.level < levelCount ? selectedSlot : null;
    const openedPallet = openedSlot && palletsBySlot.get(getSlotKey(openedSlot));

    const addPallet = () => {
        if (!openedSlot) return;
        const pallet = { ...createSampleCargo(nextPalletId), ...openedSlot, id: nextPalletId };
        onChangeRack({ ...rack, pallets: [...pallets, pallet] });
    };
    const savePallet = (savedPallet: Pallet) =>
        onChangeRack({
            ...rack,
            pallets: pallets.map((pallet) => (pallet.id === savedPallet.id ? savedPallet : pallet)),
        });

    return (
        <section aria-labelledby="pallet-manager-title">
            <h3 id="pallet-manager-title" className="text-base font-semibold">
                팔레트
            </h3>
            <p className="text-sm leading-relaxed text-[#3d4c5e] break-keep">
                랙을 앞에서 본 모습입니다. 칸을 누르면 물건을 관리할 수 있습니다.
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
                {levelsFromTop.map((level) => (
                    <div key={level} className="flex items-center gap-1.5">
                        <span className="shrink-0 w-8 text-sm tabular-nums">{level + 1}단</span>
                        {slots.map((slot) => {
                            const pallet = palletsBySlot.get(getSlotKey({ level, slot }));
                            const isOpened = openedSlot?.level === level && openedSlot.slot === slot;
                            return (
                                <button
                                    key={slot}
                                    className={clsx(
                                        'min-w-0 flex-1 h-13 px-2 rounded-lg text-left text-sm cursor-pointer transition-colors focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none',
                                        isOpened ? 'ring-2 ring-[#2f6fc4]' : 'ring-1 ring-[#b4c3d4]',
                                        pallet ? 'bg-[#fdf1e0] hover:bg-[#fbe6c8]' : 'bg-white hover:bg-[#f3f8ff]',
                                    )}
                                    type="button"
                                    aria-pressed={isOpened}
                                    aria-label={`${level + 1}단 ${slot + 1}번 칸, ${pallet ? `${pallet.productName} ${pallet.quantity}개` : '비어 있음'}`}
                                    onClick={() => setSelectedSlot(isOpened ? null : { level, slot })}
                                >
                                    {pallet ? (
                                        <>
                                            <span className="block truncate">{pallet.productName}</span>
                                            <span className="block font-bold tabular-nums">
                                                {pallet.quantity.toLocaleString()}개
                                            </span>
                                        </>
                                    ) : (
                                        <span className="block text-center text-[#56657a]">비어 있음</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>

            {openedSlot && (
                <div className="mt-3 p-3 rounded-xl bg-white">
                    <div className="mb-2 min-h-11 flex items-center justify-between gap-2">
                        <h4 className="text-base font-bold">
                            {openedSlot.level + 1}단 {openedSlot.slot + 1}번 칸
                            {openedPallet && (
                                <span className="block text-sm font-normal text-[#3d4c5e] tabular-nums">
                                    {openedPallet.id}번 팔레트 · 지금 {formatWeight(getPalletWeight(openedPallet))}
                                </span>
                            )}
                        </h4>
                        {openedPallet ? (
                            <button
                                className="shrink-0 h-11 px-3 flex items-center gap-1.5 rounded-xl text-base text-[#a02823] cursor-pointer transition-colors hover:bg-[#fdeceb] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                                type="button"
                                onClick={() =>
                                    onChangeRack({
                                        ...rack,
                                        pallets: pallets.filter(({ id }) => id !== openedPallet.id),
                                    })
                                }
                            >
                                <Trash2 className="size-4" aria-hidden="true" />
                                팔레트 빼기
                            </button>
                        ) : (
                            <button
                                className="shrink-0 h-11 px-3 flex items-center gap-1.5 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                                type="button"
                                onClick={addPallet}
                            >
                                <Plus className="size-4" aria-hidden="true" />
                                팔레트 놓기
                            </button>
                        )}
                    </div>
                    {openedPallet && <PalletForm key={openedPallet.id} pallet={openedPallet} onSave={savePallet} />}
                </div>
            )}
        </section>
    );
}
