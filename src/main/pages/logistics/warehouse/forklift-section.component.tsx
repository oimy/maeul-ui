import { ChevronDown } from 'lucide-react';
import ForkliftTaskForm from './forklift-task-form.component';
import TaskList from './task-list.component';
import type { WarehousePlan } from './warehouse';
import { findShelvedPallet, formatPlace, sortTasks, type ForkliftTask } from './work-schedule';

interface ForkliftSectionProps {
    plan: WarehousePlan;
    minute: number;
    /** 계획 모드의 지게차가 지금 하는 일입니다. */
    activity: string | null;
    onAddTask: (task: Omit<ForkliftTask, 'id'>) => void;
    onRemoveTask: (taskId: number) => void;
}

const describeSource = ({ source }: ForkliftTask, { racks, carriedPallet }: WarehousePlan) => {
    if (source.kind === 'inbound') return `새 팔레트(${source.cargo.productName})`;
    const pallet =
        carriedPallet?.id === source.palletId ? carriedPallet : findShelvedPallet(racks, source.palletId)?.pallet;
    return `팔레트 ${source.palletId}번${pallet ? `(${pallet.productName})` : ''}`;
};

export default function ForkliftSection({ plan, minute, activity, onAddTask, onRemoveTask }: ForkliftSectionProps) {
    const tasks = sortTasks(plan.forkliftTasks);

    return (
        <section aria-labelledby="forklift-section-title">
            <h2 id="forklift-section-title" className="text-lg font-bold">
                지게차 계획
            </h2>
            <p className="mt-1 text-base leading-relaxed text-[#3d4c5e] break-keep">
                계획 모드입니다. {activity ?? '시각이 되면 스스로 운전해 팔레트를 옮깁니다.'}
            </p>
            <TaskList
                label="지게차 계획"
                emptyMessage="아직 계획이 없습니다."
                tasks={tasks.map((task) => ({
                    ...task,
                    description: `${describeSource(task, plan)} → ${formatPlace(task.destination)}`,
                    status: task.startMinute > minute ? '예정' : '진행 중이거나 차례를 기다리는 중',
                }))}
                onRemove={onRemoveTask}
            />
            {plan.racks.length === 0 ? (
                <p className="mt-1 text-base leading-relaxed text-[#4a5a6c] break-keep">
                    팔레트를 놓을 랙을 먼저 놓아 주세요.
                </p>
            ) : (
                <details className="group mt-1">
                    <summary className="min-h-11 flex items-center justify-between text-base font-semibold list-none cursor-pointer rounded-lg focus-visible:outline-3 focus-visible:outline-[#2f6fc4] [&::-webkit-details-marker]:hidden">
                        지게차 계획 만들기
                        <ChevronDown
                            className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </summary>
                    <ForkliftTaskForm plan={plan} minute={minute} onAdd={onAddTask} />
                </details>
            )}
        </section>
    );
}
