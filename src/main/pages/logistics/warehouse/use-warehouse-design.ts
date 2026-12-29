import { toast } from '@components/toast';
import { useState } from 'react';
import {
    dismissStrandedPickers,
    findDoorRemovalIssue,
    findPlacementIssue,
    fitPlanToRules,
} from './find-placement-issue';
import {
    clampEntry,
    findEntry,
    getEntryArea,
    getEntryId,
    nudgeEntry,
    removeEntry,
    rotateEntry,
    upsertEntry,
    type PlanEntry,
    type PlanEntryKey,
} from './plan-entry';
import { getNextPalletId, takeFromPallet } from './pallet';
import { applyPalletWork, type PalletWork } from './pallet-work';
import { parsePlan, serializePlan } from './plan-file';
import { moveDoorToNearestWall, suggestDoor } from './position-door';
import { moveObstacleToCenter, suggestObstacle } from './position-obstacle';
import { snapRackToCenter, suggestNextRack } from './position-rack';
import {
    createCenteredDoor,
    getMaxLevelCount,
    resizeRack,
    type ForkliftKind,
    type Rack,
    type WarehousePlan,
    type WarehouseSize,
} from './warehouse';
import {
    advancePickerTask,
    applyForkliftTaskWork,
    dropImpossibleTasks,
    getNextTaskId,
    MAX_TASK_COUNT,
    removeForkliftTask,
    removePickerTask,
    type ForkliftTask,
    type ForkliftTaskWork,
    type PickerTask,
} from './work-schedule';

const countTasks = ({ pickerTasks, forkliftTasks }: WarehousePlan) => pickerTasks.length + forkliftTasks.length;

/** 문은 누가 드나드는지에 따라 따로 고릅니다. */
export type AddableKind = 'rack' | 'obstacle' | 'door' | 'pickerDoor';

const PLAN_STORAGE_KEY = 'maeul-warehouse-plan';
const MAX_HISTORY_LENGTH = 50;
const FIRST_RACK: Rack = { id: 1, x: 0, z: 0, facing: 'south', palletCount: 2, levelCount: 3, pallets: [] };

const readStoredPlans = (): WarehousePlan[] => {
    try {
        const storedPlan = parsePlan(localStorage.getItem(PLAN_STORAGE_KEY) ?? '');
        return storedPlan ? [fitPlanToRules(storedPlan)] : [];
    } catch {
        return [];
    }
};

const storePlan = (plan: WarehousePlan) => {
    try {
        localStorage.setItem(PLAN_STORAGE_KEY, serializePlan(plan));
    } catch {
        // 저장소를 쓸 수 없는 브라우저에서는 새로고침하면 처음부터 다시 만듭니다.
    }
};

function moveEntryToCenter(entry: PlanEntry, center: { x: number; z: number }, plan: WarehousePlan): PlanEntry {
    switch (entry.kind) {
        case 'rack':
            return { kind: 'rack', rack: snapRackToCenter(entry.rack, center, plan) };
        case 'door':
            return { kind: 'door', door: moveDoorToNearestWall(entry.door, center, plan.size) };
        case 'obstacle':
            return { kind: 'obstacle', obstacle: moveObstacleToCenter(entry.obstacle, center, plan.size) };
    }
}

const isSamePosition = (entry: PlanEntry, otherEntry: PlanEntry, size: WarehouseSize) => {
    const area = getEntryArea(entry, size);
    const otherArea = getEntryArea(otherEntry, size);
    return area.x === otherArea.x && area.z === otherArea.z;
};

/** 설계한 창고는 브라우저에 남아 다음에 열 때도 이어서 할 수 있습니다. */
export default function useWarehouseDesign() {
    const [plans, setPlans] = useState(readStoredPlans);
    /** 아직 놓지 않았거나 옮기는 중인 것입니다. */
    const [draft, setDraft] = useState<PlanEntry | null>(null);
    const [selectedKey, setSelectedKey] = useState<PlanEntryKey | null>(null);
    const [shippedQuantity, setShippedQuantity] = useState(0);
    const [lastPlacedRackId, setLastPlacedRackId] = useState<number | null>(null);

    const plan = plans.at(-1) ?? null;
    const selectedEntry = plan && selectedKey ? findEntry(plan, selectedKey) : null;
    const isMoving = Boolean(plan && draft && findEntry(plan, { kind: draft.kind, id: getEntryId(draft) }));

    const announceDroppedTasks = (droppedTaskCount: number) => {
        if (droppedTaskCount > 0) toast.warn(`할 수 없게 된 계획 ${droppedTaskCount}개를 함께 지웠습니다.`);
    };

    const commitPlan = (changedPlan: WarehousePlan) => {
        const nextPlan = dropImpossibleTasks(changedPlan);
        announceDroppedTasks(countTasks(changedPlan) - countTasks(nextPlan));
        setPlans((previousPlans) => [...previousPlans, nextPlan].slice(-MAX_HISTORY_LENGTH));
        storePlan(nextPlan);
    };

    const announceDismissedPickers = (previousPlan: WarehousePlan, nextPlan: WarehousePlan) => {
        if (previousPlan.pickerCount === 0 || nextPlan.pickerCount > 0) return;
        toast.warn(`피커 문이 없어져 피커 ${previousPlan.pickerCount}명이 모두 나갔습니다.`);
    };

    /** 조건이 바뀐 설계에서 규칙에 맞지 않는 것을 빼고, 뺀 개수를 알립니다. */
    const commitFittedPlan = (changedPlan: WarehousePlan) => {
        const nextPlan = fitPlanToRules(changedPlan);
        const removedCounts = [
            { name: '랙', count: changedPlan.racks.length - nextPlan.racks.length },
            { name: '문', count: changedPlan.doors.length - nextPlan.doors.length },
            { name: '장애물', count: changedPlan.obstacles.length - nextPlan.obstacles.length },
        ].filter(({ count }) => count > 0);
        commitPlan(nextPlan);
        setDraft(null);
        if (removedCounts.length > 0) {
            const removedNames = removedCounts.map(({ name, count }) => `${name} ${count}개`).join(', ');
            toast.warn(`배치 조건에 맞지 않는 ${removedNames}를 뺐습니다.`);
        }
        announceDismissedPickers(changedPlan, nextPlan);
        announceDroppedTasks(countTasks(changedPlan) - countTasks(nextPlan));
    };

    const changeSize = (size: WarehouseSize) => {
        const emptyPlan: WarehousePlan = {
            size,
            forkliftKind: 'reach',
            doors: [createCenteredDoor(1, 'south', size, 'forklift')],
            obstacles: [],
            racks: [],
            carriedPallet: null,
            pickerCount: 0,
            pickerTasks: [],
            forkliftTasks: [],
        };
        commitFittedPlan(plan ? { ...plan, size } : emptyPlan);
    };

    const changeForklift = (forkliftKind: ForkliftKind) => {
        if (plan) commitFittedPlan({ ...plan, forkliftKind });
    };

    const uploadPlan = async (file: File) => {
        const uploadedPlan = parsePlan(await file.text().catch(() => ''));
        if (!uploadedPlan) {
            toast.error('창고 설계 파일이 아닙니다. 이 화면에서 내려받은 JSON 파일을 골라 주세요.');
            return;
        }
        commitFittedPlan(uploadedPlan);
        setSelectedKey(null);
        toast.success(`'${file.name}' 설계를 불러왔습니다.`);
    };

    const undo = () => {
        if (plans.length < 2) return;
        const previousPlans = plans.slice(0, -1);
        setPlans(previousPlans);
        storePlan(previousPlans[previousPlans.length - 1]);
        setDraft(null);
    };

    const startDraft = (entry: PlanEntry) => {
        setDraft(entry);
        setSelectedKey(null);
    };

    const suggestRack = (currentPlan: WarehousePlan) => {
        const referenceRack = currentPlan.racks.find(({ id }) => id === lastPlacedRackId) ?? currentPlan.racks.at(-1);
        if (referenceRack) return suggestNextRack(referenceRack, currentPlan);
        const levelCount = Math.min(FIRST_RACK.levelCount, getMaxLevelCount(currentPlan.size.height));
        return { ...FIRST_RACK, levelCount };
    };

    const startAdding = (kind: AddableKind) => {
        if (!plan) return;
        if (kind === 'rack') startDraft({ kind, rack: suggestRack(plan) });
        if (kind === 'door') startDraft({ kind, door: suggestDoor(plan, 'forklift') });
        if (kind === 'pickerDoor') startDraft({ kind: 'door', door: suggestDoor(plan, 'picker') });
        if (kind === 'obstacle') startDraft({ kind, obstacle: suggestObstacle(plan) });
    };

    const moveDraft = (center: { x: number; z: number }) => {
        if (!plan || !draft) return;
        const movedDraft = moveEntryToCenter(draft, center, plan);
        if (!isSamePosition(movedDraft, draft, plan.size)) setDraft(movedDraft);
    };

    const placeDraft = () => {
        if (!plan || !draft || findPlacementIssue(draft, plan)) return;
        // 옮기는 사이에 피커와 지게차가 그 랙의 팔레트를 바꿨을 수 있어, 지금의 팔레트를 씁니다.
        const currentRack = draft.kind === 'rack' && plan.racks.find(({ id }) => id === draft.rack.id);
        const { palletCount, levelCount } = draft.kind === 'rack' ? draft.rack : FIRST_RACK;
        const placedEntry: PlanEntry =
            draft.kind === 'rack' && currentRack
                ? {
                      kind: 'rack',
                      rack: { ...draft.rack, pallets: resizeRack(currentRack, { palletCount, levelCount }).pallets },
                  }
                : draft;
        const nextPlan = upsertEntry(plan, placedEntry);
        commitPlan(nextPlan);
        if (draft.kind === 'rack') setLastPlacedRackId(draft.rack.id);
        if (draft.kind === 'rack' && !isMoving) {
            setDraft({ kind: 'rack', rack: suggestNextRack(draft.rack, nextPlan) });
            return;
        }
        setDraft(null);
        setSelectedKey({ kind: draft.kind, id: getEntryId(draft) });
    };

    /** 자리는 그대로 두고 단수나 팔레트만 바꿉니다. */
    const changeRack = (rack: Rack) => {
        if (plan && !findPlacementIssue({ kind: 'rack', rack }, plan)) {
            commitPlan(upsertEntry(plan, { kind: 'rack', rack }));
        }
    };

    const workWithPallet = (work: PalletWork) => {
        const nextPlan = plan && applyPalletWork(plan, work);
        if (nextPlan) commitPlan(nextPlan);
    };

    const changePickerCount = (pickerCount: number) => {
        if (plan) commitPlan(dismissStrandedPickers({ ...plan, pickerCount }));
    };

    /**
     * 피커와 지게차가 한 일은 되돌리기 단계로 남기지 않습니다.
     * 되돌렸을 때 이미 옮긴 물건이 제자리로 돌아오지 않도록 지난 기록에도 똑같이 적용합니다.
     */
    const applyToHistory = (change: (previousPlan: WarehousePlan) => WarehousePlan) => {
        if (!plan) return;
        setPlans((previousPlans) => previousPlans.map(change));
        storePlan(change(plan));
    };

    const takeItems = (taskId: number, palletId: number, quantity: number) =>
        applyToHistory((previousPlan) =>
            advancePickerTask(takeFromPallet(previousPlan, palletId, quantity), taskId, quantity),
        );

    const giveUpPickerTask = (taskId: number) => {
        const task = plan?.pickerTasks.find(({ id }) => id === taskId);
        if (!task) return;
        applyToHistory((previousPlan) => removePickerTask(previousPlan, taskId));
        toast.info(`창고에 '${task.productName}'이(가) 남지 않아 피커 ${task.pickerId}의 계획을 지웠습니다.`);
    };

    const runForkliftWork = (work: ForkliftTaskWork) => {
        // 지난 기록의 다른 팔레트와 번호가 겹치지 않게, 모든 기록에서 쓰지 않은 번호를 붙입니다.
        const loadedPalletId = Math.max(...plans.map(getNextPalletId));
        applyToHistory((previousPlan) => applyForkliftTaskWork(previousPlan, work, loadedPalletId));
    };

    const addPickerTasks = (tasks: Omit<PickerTask, 'id'>[]) => {
        if (!plan) return;
        const firstId = getNextTaskId(plan.pickerTasks);
        const newTasks = tasks.map((task, index) => ({ ...task, id: firstId + index }));
        commitPlan({ ...plan, pickerTasks: [...plan.pickerTasks, ...newTasks].slice(0, MAX_TASK_COUNT) });
    };

    const addForkliftTask = (task: Omit<ForkliftTask, 'id'>) => {
        if (!plan) return;
        const newTask = { ...task, id: getNextTaskId(plan.forkliftTasks) };
        commitPlan({ ...plan, forkliftTasks: [...plan.forkliftTasks, newTask].slice(0, MAX_TASK_COUNT) });
    };

    const removalIssue =
        plan && selectedEntry?.kind === 'door' ? findDoorRemovalIssue(selectedEntry.door.id, plan) : null;

    const removeSelectedEntry = () => {
        if (!plan || !selectedKey || removalIssue) return;
        const nextPlan = dismissStrandedPickers(removeEntry(plan, selectedKey));
        commitPlan(nextPlan);
        announceDismissedPickers(plan, nextPlan);
        setSelectedKey(null);
    };

    return {
        plan,
        draft,
        selectedEntry,
        isMoving,
        placementIssue: plan && draft ? findPlacementIssue(draft, plan) : null,
        removalIssue,
        shippedQuantity,
        canUndo: plans.length > 1,
        changeSize,
        changeForklift,
        uploadPlan,
        undo,
        startAdding,
        startMoving: startDraft,
        changeDraft: (entry: PlanEntry) => plan && setDraft(clampEntry(entry, plan.size)),
        nudgeDraft: (stepX: number, stepZ: number) =>
            plan && draft && setDraft(nudgeEntry(draft, stepX, stepZ, plan.size)),
        moveDraft,
        rotateDraft: () => plan && draft && setDraft(rotateEntry(draft, plan.size)),
        placeDraft,
        cancelDraft: () => setDraft(null),
        select: setSelectedKey,
        changeRack,
        workWithPallet,
        changePickerCount,
        takeItems,
        giveUpPickerTask,
        runForkliftWork,
        addPickerTasks,
        addForkliftTask,
        removePickerTask: (taskId: number) => plan && commitPlan(removePickerTask(plan, taskId)),
        removeForkliftTask: (taskId: number) => plan && commitPlan(removeForkliftTask(plan, taskId)),
        shipItems: (quantity: number) => setShippedQuantity((total) => total + quantity),
        removeSelectedEntry,
    };
}

export type WarehouseDesign = ReturnType<typeof useWarehouseDesign>;
