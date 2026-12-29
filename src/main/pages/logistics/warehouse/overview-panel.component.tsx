import clsx from 'clsx';
import { ChevronDown, DoorOpen, Download, Plus, ShelvingUnit, TrafficCone } from 'lucide-react';
import type { ReactNode } from 'react';
import { getEntryId, getEntryName, listEntries, type PlanEntry, type PlanEntryKey } from './plan-entry';
import { downloadPlan } from './plan-file';
import ClockSection from './clock-section.component';
import ForkliftSection from './forklift-section.component';
import PickerSection from './picker-section.component';
import PlanUploadButton from './plan-upload-button.component';
import SizeForm from './size-form.component';
import type { WarehouseClock } from './use-warehouse-clock';
import type { AddableKind, WarehouseDesign } from './use-warehouse-design';
import {
    countPalletSlots,
    FORKLIFT_KINDS,
    FORKLIFTS,
    formatMeters,
    getRackArea,
    getTravelWidth,
    type ForkliftKind,
    type WarehousePlan,
    type WarehouseSize,
} from './warehouse';

interface OverviewPanelProps {
    plan: WarehousePlan;
    selectedEntry: PlanEntry | null;
    /** 고른 것이 있을 때 맨 위에 보여 줄 내용입니다. */
    children?: ReactNode;
    shippedQuantity: number;
    clock: WarehouseClock;
    forkliftActivity: string | null;
    onAddPickerTasks: WarehouseDesign['addPickerTasks'];
    onRemovePickerTask: WarehouseDesign['removePickerTask'];
    onAddForkliftTask: WarehouseDesign['addForkliftTask'];
    onRemoveForkliftTask: WarehouseDesign['removeForkliftTask'];
    onAdd: (kind: AddableKind) => void;
    onChangePickerCount: (pickerCount: number) => void;
    onSelect: (key: PlanEntryKey) => void;
    onChangeForklift: (forkliftKind: ForkliftKind) => void;
    onChangeSize: (size: WarehouseSize) => void;
    onUploadPlan: (file: File) => void;
}

const ENTRY_ICONS = { rack: ShelvingUnit, door: DoorOpen, obstacle: TrafficCone };
const SECONDARY_ADDITIONS: { kind: AddableKind; name: string }[] = [
    { kind: 'door', name: '문' },
    { kind: 'obstacle', name: '장애물' },
];

export default function OverviewPanel({
    plan,
    selectedEntry,
    shippedQuantity,
    clock,
    forkliftActivity,
    onAddPickerTasks,
    onRemovePickerTask,
    onAddForkliftTask,
    onRemoveForkliftTask,
    children,
    onAdd,
    onChangePickerCount,
    onSelect,
    onChangeForklift,
    onChangeSize,
    onUploadPlan,
}: OverviewPanelProps) {
    const { size, forkliftKind, racks } = plan;
    const rackFloorSpace = racks.map(getRackArea).reduce((total, { width, depth }) => total + width * depth, 0);
    const stats = [
        { label: '랙', content: `${racks.length}개` },
        {
            label: `팔레트 (최대 ${countPalletSlots(racks).toLocaleString()}개)`,
            content: `${racks.reduce((total, { pallets }) => total + pallets.length, 0).toLocaleString()}개`,
        },
        { label: '랙이 차지한 바닥', content: `${((rackFloorSpace / (size.width * size.depth)) * 100).toFixed(1)}%` },
    ];

    return (
        <div className="min-h-0 flex-1 flex flex-col">
            <div className="min-h-0 flex-1 px-5 py-5 flex flex-col gap-6 overflow-y-auto">
                {children}

                <dl className="grid grid-cols-3 gap-3">
                    {stats.map(({ label, content }) => (
                        <div key={label} className="flex flex-col justify-between">
                            <dt className="text-sm leading-relaxed text-[#4a5a6c] break-keep">{label}</dt>
                            <dd className="text-2xl font-bold tabular-nums">{content}</dd>
                        </div>
                    ))}
                </dl>

                <ClockSection
                    clock={clock}
                    upcomingMinutes={[...plan.pickerTasks, ...plan.forkliftTasks]
                        .map(({ startMinute }) => startMinute)
                        .filter((startMinute) => startMinute > clock.minute)}
                />

                <PickerSection
                    minute={clock.minute}
                    onAddTasks={onAddPickerTasks}
                    onRemoveTask={onRemovePickerTask}
                    plan={plan}
                    shippedQuantity={shippedQuantity}
                    onChangePickerCount={onChangePickerCount}
                    onAddPickerDoor={() => onAdd('pickerDoor')}
                />

                <ForkliftSection
                    plan={plan}
                    minute={clock.minute}
                    activity={forkliftActivity}
                    onAddTask={onAddForkliftTask}
                    onRemoveTask={onRemoveForkliftTask}
                />

                <fieldset>
                    <legend className="text-lg font-bold">사용할 지게차</legend>
                    <div className="mt-2 flex flex-col gap-2">
                        {FORKLIFT_KINDS.map((kind) => {
                            const forklift = FORKLIFTS[kind];
                            return (
                                <label
                                    key={kind}
                                    className="px-4 py-3 block rounded-xl border border-[#b4c3d4] cursor-pointer transition-colors has-checked:border-[#2f6fc4] has-checked:bg-[#e1ecfa] has-focus-visible:outline-3 has-focus-visible:outline-offset-1 has-focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                                >
                                    <input
                                        className="sr-only"
                                        type="radio"
                                        name="forklift-kind"
                                        checked={kind === forkliftKind}
                                        onChange={(event) => {
                                            onChangeForklift(kind);
                                            // 마우스로 고른 뒤 방향키를 누르면 종류가 바뀌지 않고 지게차가 움직이게 합니다.
                                            if (!event.target.matches(':focus-visible')) event.target.blur();
                                        }}
                                    />
                                    <span className="block text-base font-bold">{forklift.name}</span>
                                    <span className="block text-base leading-relaxed text-[#3d4c5e] break-keep">
                                        랙 앞 {formatMeters(forklift.loadingAisle)}, 지나는 길{' '}
                                        {formatMeters(getTravelWidth(forklift))} 이상
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a5a6c] break-keep">
                        일반적인 장비 치수입니다. 시공 전에는 실제 장비의 제원표를 확인해 주세요.
                    </p>
                </fieldset>

                <section aria-labelledby="plan-file-title">
                    <h2 id="plan-file-title" className="text-lg font-bold">
                        설계 파일
                    </h2>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                            className="h-13 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                            type="button"
                            onClick={() => downloadPlan(plan)}
                        >
                            <Download className="size-5" aria-hidden="true" />
                            내려받기
                        </button>
                        <PlanUploadButton
                            label="불러오기"
                            className="h-13 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                            onUpload={onUploadPlan}
                        />
                    </div>
                </section>

                <details className="group">
                    <summary className="min-h-11 flex items-center justify-between text-lg font-bold list-none cursor-pointer rounded-lg focus-visible:outline-3 focus-visible:outline-[#2f6fc4] [&::-webkit-details-marker]:hidden">
                        창고 크기 바꾸기
                        <ChevronDown
                            className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </summary>
                    <div className="pt-2 pb-1">
                        <SizeForm
                            key={`${size.width}-${size.depth}-${size.height}`}
                            defaultSize={size}
                            submitLabel="이 크기로 바꾸기"
                            submitClassName="mt-4 w-full h-13 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                            onSubmitSize={onChangeSize}
                        />
                    </div>
                </details>

                <details className="group">
                    <summary className="min-h-11 flex items-center justify-between text-lg font-bold list-none cursor-pointer rounded-lg focus-visible:outline-3 focus-visible:outline-[#2f6fc4] [&::-webkit-details-marker]:hidden">
                        놓은 것 목록
                        <ChevronDown
                            className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </summary>
                    <ul className="pt-2 grid grid-cols-3 gap-2">
                        {listEntries(plan).map((entry) => {
                            const key = { kind: entry.kind, id: getEntryId(entry) };
                            const Icon = ENTRY_ICONS[key.kind];
                            const isSelected = selectedEntry?.kind === key.kind && getEntryId(selectedEntry) === key.id;
                            return (
                                <li key={`${key.kind}-${key.id}`}>
                                    <button
                                        className={clsx(
                                            'w-full h-11 px-2 flex items-center justify-center gap-1.5 rounded-xl text-base cursor-pointer transition-colors focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none',
                                            isSelected ? 'font-bold bg-[#cfe0f6]' : 'bg-[#eef3f9] hover:bg-[#dde8f5]',
                                        )}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() => onSelect(key)}
                                    >
                                        <Icon className="shrink-0 size-4" aria-hidden="true" />
                                        {getEntryName(entry)} {key.id}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </details>
            </div>

            <div className="px-5 py-3 flex gap-2 border-t border-[#d5dfea]">
                {SECONDARY_ADDITIONS.map(({ kind, name }) => (
                    <button
                        key={kind}
                        className="shrink-0 h-13 px-3 flex items-center gap-1 rounded-full text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                        type="button"
                        aria-label={`${name} 놓기`}
                        onClick={() => onAdd(kind)}
                    >
                        <Plus className="size-4" aria-hidden="true" />
                        {name}
                    </button>
                ))}
                <button
                    className="min-w-0 flex-1 h-13 flex items-center justify-center gap-1 rounded-full text-base font-bold bg-linear-to-r from-[#ffc08f] to-[#ffdc92] cursor-pointer transition-transform active:scale-98 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                    type="button"
                    onClick={() => onAdd('rack')}
                >
                    <Plus className="size-5" aria-hidden="true" />랙 놓기
                </button>
            </div>
        </div>
    );
}
