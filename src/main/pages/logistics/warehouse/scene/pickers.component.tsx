import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useEffectEvent, useLayoutEffect, useRef, type RefObject } from 'react';
import type { ForkliftPose } from '../drive-forklift';
import { createNavigationGrid, type NavigationGrid } from '../picker-navigation';
import {
    createPicker,
    getNearestGap,
    listPresentPickers,
    resettlePicker,
    stepPickers,
    type Picker,
    type PickerWorld,
} from '../simulate-pickers';
import { addFrameSeconds, MAX_STEP_SECONDS } from '../simulation-time';
import { getLayoutKey, type WarehousePlan } from '../warehouse';
import PickerModel from './picker-model.component';

interface PickersProps {
    plan: WarehousePlan;
    /** 지게차가 피할 수 있도록 장면과 함께 쓰는 현재 위치입니다. */
    pickersRef: RefObject<Picker[]>;
    forkliftPoseRef: RefObject<ForkliftPose | null>;
    isForkliftMovingRef: RefObject<boolean>;
    minute: number;
    /** 창고 시계가 멈춰 있으면 피커도 그 자리에 멈춥니다. */
    isRunning: boolean;
    speed: number;
    onTakeItems: (taskId: number, palletId: number, quantity: number) => void;
    onGiveUpTask: (taskId: number) => void;
    onShipItems: (quantity: number) => void;
    onChangeNearness: (isNearForklift: boolean) => void;
}

// 경계에서 안내가 깜빡이지 않도록, 알리는 간격과 거두는 간격을 다르게 둡니다.
const NEAR_GAP = 65;
const CLEAR_GAP = 85;

export default function Pickers({
    plan,
    pickersRef,
    forkliftPoseRef,
    isForkliftMovingRef,
    minute,
    isRunning,
    speed,
    onTakeItems,
    onGiveUpTask,
    onShipItems,
    onChangeNearness,
}: PickersProps) {
    const layoutRef = useRef<{ key: string; grid: NavigationGrid } | null>(null);
    const planBeforeTakeRef = useRef<WarehousePlan | null>(null);
    const isNearRef = useRef(false);
    const remainingSecondsRef = useRef(0);
    const invalidate = useThree((state) => state.invalidate);

    const createWorld = (grid: NavigationGrid): PickerWorld => ({
        plan,
        minute,
        grid,
        forkliftPose: forkliftPoseRef.current,
        isForkliftMoving: isForkliftMovingRef.current,
        canTakeItems: planBeforeTakeRef.current !== plan,
    });

    const reportNearness = (nearestGap: number) => {
        const isNear = nearestGap < (isNearRef.current ? CLEAR_GAP : NEAR_GAP);
        if (isNear === isNearRef.current) return;
        isNearRef.current = isNear;
        onChangeNearness(isNear);
    };

    const syncPickers = useEffectEvent(() => {
        const pickers = pickersRef.current;
        for (const leavingPicker of pickers.splice(plan.pickerCount)) {
            // 들고 있던 물건이 사라지지 않게, 나가면서 반출한 것으로 셉니다.
            if (leavingPicker.carriedQuantity > 0) onShipItems(leavingPicker.carriedQuantity);
        }
        if (plan.pickerCount === 0) {
            layoutRef.current = null;
            reportNearness(Infinity);
            invalidate();
            return;
        }

        const key = getLayoutKey(plan);
        if (layoutRef.current?.key !== key) {
            const grid = createNavigationGrid(plan);
            layoutRef.current = { key, grid };
            const world = createWorld(grid);
            pickers.forEach((picker) => resettlePicker(picker, world));
        }
        while (pickers.length < plan.pickerCount) pickers.push(createPicker(pickers.length + 1, plan));
        invalidate();
    });
    // 바뀐 설계로 다음 프레임을 그리기 전에 피커 수와 길을 맞춰 둡니다.
    useLayoutEffect(() => {
        syncPickers();
    }, [plan]);

    useEffect(() => {
        invalidate();
    }, [minute, isRunning, invalidate]);

    useFrame((_, elapsedSeconds) => {
        const pickers = pickersRef.current;
        if (pickers.length === 0 || !layoutRef.current || !isRunning) return;

        const world = createWorld(layoutRef.current.grid);
        remainingSecondsRef.current = addFrameSeconds(remainingSecondsRef.current, elapsedSeconds, speed);
        let isPlanChanged = false;
        // 물건을 꺼내면 설계에 반영된 다음 프레임에 남은 시간만큼 이어서 움직입니다.
        while (remainingSecondsRef.current > 0 && !isPlanChanged) {
            const stepSeconds = Math.min(remainingSecondsRef.current, MAX_STEP_SECONDS);
            remainingSecondsRef.current -= stepSeconds;
            for (const event of stepPickers(pickers, world, stepSeconds)) {
                if (event.kind === 'ship') {
                    onShipItems(event.quantity);
                    continue;
                }
                isPlanChanged = true;
                planBeforeTakeRef.current = plan;
                if (event.kind === 'take') onTakeItems(event.taskId, event.palletId, event.quantity);
                else onGiveUpTask(event.taskId);
            }
        }
        reportNearness(getNearestGap(pickers, world));
        // 모두 떠났고 시작할 계획도 없으면, 다음 분이 될 때까지 그리지 않습니다.
        const hasDueTask = plan.pickerTasks.some(({ startMinute }) => startMinute <= minute);
        if (hasDueTask || listPresentPickers(pickers).length > 0) invalidate();
        else remainingSecondsRef.current = 0;
    });

    return Array.from({ length: plan.pickerCount }, (_, pickerIndex) => (
        <PickerModel key={pickerIndex} pickerIndex={pickerIndex} pickersRef={pickersRef} />
    ));
}
