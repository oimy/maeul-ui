import { ChevronDown, DoorOpen, Minus, Plus, WandSparkles } from 'lucide-react';
import PickerTaskForm from './picker-task-form.component';
import { createSamplePickerTasks, getPickerTaskStatus, isPickable, type PickerTaskStatus } from './simulate-pickers';
import TaskList from './task-list.component';
import { getDoorsOfKind, MAX_PICKER_COUNT, type WarehousePlan } from './warehouse';
import { listAvailableProducts, sortTasks, type PickerTask } from './work-schedule';

interface PickerSectionProps {
    plan: WarehousePlan;
    shippedQuantity: number;
    onChangePickerCount: (pickerCount: number) => void;
    onAddPickerDoor: () => void;
    minute: number;
    onAddTasks: (tasks: Omit<PickerTask, 'id'>[]) => void;
    onRemoveTask: (taskId: number) => void;
}

const TASK_STATUS_NAMES: Record<PickerTaskStatus, string> = {
    scheduled: '예정',
    working: '진행 중이거나 차례를 기다리는 중',
    waitingForProduct: '1단에 물건이 놓이기를 기다리는 중',
};

export default function PickerSection({
    plan,
    shippedQuantity,
    onChangePickerCount,
    onAddPickerDoor,
    minute,
    onAddTasks,
    onRemoveTask,
}: PickerSectionProps) {
    const { pickerCount, racks } = plan;
    const hasPickerDoor = getDoorsOfKind(plan, 'picker').length > 0;
    const hasItems = racks.some(({ pallets }) => pallets.some(isPickable));

    const productNames = listAvailableProducts(plan).map(({ productName }) => productName);
    const tasks = sortTasks(plan.pickerTasks);

    const getGuide = () => {
        if (!hasPickerDoor) return '피커는 전용 문으로만 드나듭니다. 먼저 피커 문을 놓아 주세요.';
        if (pickerCount === 0) return '피커를 추가하고, 언제 어떤 물건을 가져갈지 계획을 만들어 주세요.';
        if (!hasItems) return '랙 1단에 물건이 담긴 팔레트가 있어야 피커가 일합니다.';
        return '시각이 되면 피커 문으로 들어와 랙 1단의 물건을 가져가고, 다 가져가면 나갑니다.';
    };

    return (
        <section aria-labelledby="picker-section-title">
            <div className="flex items-center justify-between gap-3">
                <h2 id="picker-section-title" className="text-lg font-bold">
                    피커
                </h2>
                <div className="flex items-center gap-2">
                    <button
                        className="size-11 flex items-center justify-center rounded-xl bg-[#e6eef8] cursor-pointer hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:opacity-40 disabled:cursor-not-allowed"
                        type="button"
                        aria-label="피커 빼기"
                        disabled={pickerCount === 0}
                        onClick={() => onChangePickerCount(pickerCount - 1)}
                    >
                        <Minus className="size-5" aria-hidden="true" />
                    </button>
                    <span className="w-12 text-center text-lg font-bold tabular-nums" aria-live="polite">
                        {pickerCount}명
                    </span>
                    <button
                        className="size-11 flex items-center justify-center rounded-xl bg-[#e6eef8] cursor-pointer hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:opacity-40 disabled:cursor-not-allowed"
                        type="button"
                        aria-label="피커 추가"
                        aria-describedby="picker-section-guide"
                        disabled={!hasPickerDoor || pickerCount >= MAX_PICKER_COUNT}
                        onClick={() => onChangePickerCount(pickerCount + 1)}
                    >
                        <Plus className="size-5" aria-hidden="true" />
                    </button>
                </div>
            </div>
            <p id="picker-section-guide" className="mt-1 text-base leading-relaxed text-[#3d4c5e] break-keep">
                {getGuide()}
            </p>
            {(pickerCount > 0 || shippedQuantity > 0) && (
                <p className="mt-1 text-base">
                    지금까지 내보낸 물건 <strong className="tabular-nums">{shippedQuantity.toLocaleString()}개</strong>
                </p>
            )}
            {pickerCount > 0 && (
                <>
                    <TaskList
                        label="피커 계획"
                        emptyMessage="계획이 없어 피커가 창고 밖에 있습니다."
                        tasks={tasks.map((task) => ({
                            ...task,
                            description: `피커 ${task.pickerId} · ${task.productName} ${task.quantity.toLocaleString()}개`,
                            status: TASK_STATUS_NAMES[getPickerTaskStatus(task, plan, minute)],
                        }))}
                        onRemove={onRemoveTask}
                    />
                    {productNames.length > 0 && (
                        <details className="group mt-1">
                            <summary className="min-h-11 flex items-center justify-between text-base font-semibold list-none cursor-pointer rounded-lg focus-visible:outline-3 focus-visible:outline-[#2f6fc4] [&::-webkit-details-marker]:hidden">
                                피커 계획 만들기
                                <ChevronDown
                                    className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                                    aria-hidden="true"
                                />
                            </summary>
                            <PickerTaskForm
                                pickerCount={pickerCount}
                                productNames={productNames}
                                minute={minute}
                                onAdd={(task) => onAddTasks([task])}
                            />
                        </details>
                    )}
                    {hasItems && (
                        <button
                            className="mt-2 w-full h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer transition-colors hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                            type="button"
                            onClick={() => onAddTasks(createSamplePickerTasks(plan, minute))}
                        >
                            <WandSparkles className="size-5" aria-hidden="true" />
                            계획 자동으로 채우기
                        </button>
                    )}
                </>
            )}
            <button
                className="mt-2 w-full h-13 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#ebe6fa] cursor-pointer transition-colors hover:bg-[#ddd5f5] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                type="button"
                onClick={onAddPickerDoor}
            >
                <DoorOpen className="size-5" aria-hidden="true" />
                피커 문 놓기
            </button>
        </section>
    );
}
