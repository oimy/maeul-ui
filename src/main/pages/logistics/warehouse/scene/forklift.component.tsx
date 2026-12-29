import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import { MathUtils, Vector3, type Group } from 'three';
import {
    canStandAt,
    createDrivingSpace,
    driveForklift,
    FORK_LENGTH,
    getChassisLength,
    getParkedPose,
    INWARD_HEADINGS,
    type DriveDirection,
    type ForkliftPose,
} from '../drive-forklift';
import { findForkliftSpot, type ForkliftSpot, type PalletTransfer } from '../pallet-work';
import { createAutopilot, stepAutopilot } from '../operate-forklift';
import { listPresentPickers, type Picker } from '../simulate-pickers';
import { addFrameSeconds, MAX_STEP_SECONDS } from '../simulation-time';
import { FORKLIFTS, getSlotCenter, LEVEL_HEIGHT, type ForkliftKind, type WarehousePlan } from '../warehouse';
import type { ForkliftTaskWork } from '../work-schedule';
import { createPalletBoxes, type Box } from './boxes';
import InstancedBoxes from './instanced-boxes.component';

interface DrivableForkliftProps {
    plan: WarehousePlan;
    /** 직접 운전하는 매뉴얼 모드입니다. 아니면 계획에 맞춰 스스로 움직입니다. */
    isDriving: boolean;
    minute: number;
    isRunning: boolean;
    speed: number;
    pressedDirections: DriveDirection[];
    forkLevel: number;
    /** 랙과 포크 사이에서 옮기고 있는 팔레트입니다. */
    transfer: PalletTransfer | null;
    /** 카메라가 따라갈 수 있도록 장면과 함께 쓰는 현재 위치입니다. */
    poseRef: RefObject<ForkliftPose | null>;
    pickersRef: RefObject<Picker[]>;
    isMovingRef: RefObject<boolean>;
    onStartTaskWork: (work: ForkliftTaskWork) => void;
    onChangeActivity: (activity: string | null) => void;
    onChangeSpot: (spot: ForkliftSpot | null) => void;
    onFinishTransfer: (transfer: PalletTransfer) => void;
}

const UP = new Vector3(0, 1, 0);
const FORK_THICKNESS = 0.07;
const FORK_SPEED = 220;
const TRANSFER_SECONDS = 0.7;
const MAST_HEIGHT = 2.1;

type ColoredBox = (offsetX: number, bottom: number, centerZ: number, size: Box['size'], color: string) => Box;

const createBox: ColoredBox = (offsetX, bottom, centerZ, size, color) => ({
    center: [offsetX, bottom + size[1] / 2, centerZ],
    size,
    color,
});

/** 차체 가운데가 원점이고 -z를 바라보는 지게차입니다. 포크와 마스트는 따로 움직이므로 나눕니다. */
function createForkliftParts(forkliftKind: ForkliftKind) {
    const width = FORKLIFTS[forkliftKind].bodyWidth / 100;
    const chassisLength = getChassisLength(FORKLIFTS[forkliftKind]) / 100;
    const forkLength = FORK_LENGTH / 100;
    const rear = chassisLength / 2;
    const front = -rear;
    const sides = [-1, 1];

    return {
        body: [
            createBox(0, 0.15, 0, [width, 0.7, chassisLength], '#f5b83d'),
            createBox(0, 0.85, rear - chassisLength * 0.2, [width * 0.9, 0.3, chassisLength * 0.4], '#4c5a6b'),
            createBox(0, 2.1, 0, [width * 0.95, 0.07, chassisLength * 0.9], '#f5b83d'),
            ...sides.flatMap((side) => [
                createBox(side * width * 0.44, 0.85, rear - 0.15, [0.07, 1.25, 0.07], '#4c5a6b'),
                createBox(side * width * 0.44, 0.85, front + 0.2, [0.07, 1.25, 0.07], '#4c5a6b'),
                createBox(side * width * 0.42, 0, rear - 0.3, [width * 0.16, 0.4, 0.4], '#313b47'),
                createBox(side * width * 0.42, 0, front + 0.3, [width * 0.16, 0.4, 0.4], '#313b47'),
            ]),
        ],
        mast: sides.map((side) =>
            createBox(side * width * 0.3, 0.05, front + 0.06, [0.1, MAST_HEIGHT, 0.12], '#4c5a6b'),
        ),
        forks: [
            createBox(0, 0.02, front - 0.03, [width * 0.75, 0.5, 0.05], '#6d7b8b'),
            ...sides.map((side) =>
                createBox(side * width * 0.22, 0.02, front - forkLength / 2, [0.12, 0.05, forkLength], '#6d7b8b'),
            ),
        ],
    };
}

const moveToward = (current: number, goal: number, maxStep: number) =>
    current + Math.max(-maxStep, Math.min(maxStep, goal - current));

const isSameSpot = (spot: ForkliftSpot | null, otherSpot: ForkliftSpot | null) =>
    JSON.stringify(spot) === JSON.stringify(otherSpot);

/** 고른 지게차를 실제 크기로 그리고, 누른 방향으로 움직입니다. */
export default function DrivableForklift({
    plan,
    isDriving,
    minute,
    isRunning,
    speed,
    pressedDirections,
    forkLevel,
    transfer,
    poseRef,
    pickersRef,
    isMovingRef,
    onStartTaskWork,
    onChangeActivity,
    onChangeSpot,
    onFinishTransfer,
}: DrivableForkliftProps) {
    const groupRef = useRef<Group>(null);
    const mastRef = useRef<Group>(null);
    const forksRef = useRef<Group>(null);
    const palletRef = useRef<Group>(null);
    const spotRef = useRef<ForkliftSpot | null>(null);
    const autopilotRef = useRef(createAutopilot());
    const planBeforeWorkRef = useRef<WarehousePlan | null>(null);
    const activityRef = useRef<string | null>(null);
    const transferProgressRef = useRef<{ transfer: PalletTransfer; progress: number } | null>(null);
    const remainingSecondsRef = useRef(0);
    const isBusyRef = useRef(false);
    const invalidate = useThree((state) => state.invalidate);
    const { body, mast, forks } = useMemo(() => createForkliftParts(plan.forkliftKind), [plan.forkliftKind]);
    const space = useMemo(() => createDrivingSpace(plan), [plan]);
    const { carriedPallet } = plan;
    const palletBoxes = useMemo(() => (carriedPallet ? createPalletBoxes(carriedPallet) : []), [carriedPallet]);

    const reportSpot = (pose: ForkliftPose) => {
        const spot = findForkliftSpot(pose, plan);
        if (isSameSpot(spot, spotRef.current)) return;
        spotRef.current = spot;
        onChangeSpot(spot);
    };

    // 지게차가 서 있던 자리에 랙이 놓이거나 문이 사라지면, 첫 번째 문 앞으로 옮깁니다.
    const settlePose = useEffectEvent(() => {
        if (!poseRef.current || !canStandAt(poseRef.current, space)) poseRef.current = getParkedPose(plan);
        reportSpot(poseRef.current);
        invalidate();
    });
    // 피커가 옮겨진 지게차를 보고 자리를 잡을 수 있도록, 다음 프레임을 그리기 전에 옮깁니다.
    useLayoutEffect(() => {
        settlePose();
    }, [plan, space]);

    useEffect(() => {
        invalidate();
    }, [pressedDirections, forkLevel, transfer, plan, minute, isRunning, isDriving, invalidate]);

    // 직접 운전하고 나면 서 있는 곳이 달라졌으므로 길을 처음부터 다시 찾습니다.
    useEffect(() => {
        autopilotRef.current = createAutopilot();
    }, [isDriving]);

    const reportActivity = (activity: string | null) => {
        if (activityRef.current === activity) return;
        activityRef.current = activity;
        onChangeActivity(activity);
    };

    /** 계획 모드에서 한 걸음 움직입니다. */
    const followSchedule = (pose: ForkliftPose, stepSeconds: number): ForkliftPose => {
        const autopilot = autopilotRef.current;
        const pickers = listPresentPickers(pickersRef.current);
        const step = stepAutopilot(autopilot, pose, { plan, minute, pickers }, stepSeconds);
        isMovingRef.current = step.isMoving;
        reportActivity(autopilot.decision.message);
        if (step.work) {
            planBeforeWorkRef.current = plan;
            onStartTaskWork(step.work);
        }
        isBusyRef.current = step.isBusy;
        if (step.isBusy) invalidate();
        return step.pose;
    };

    /** 팔레트를 포크 위(0)와 랙의 칸(1) 사이에 놓습니다. */
    const placePallet = (pose: ForkliftPose, shelfRatio: number) => {
        const pallet = palletRef.current;
        if (!pallet) return;
        const restZ = -(getChassisLength(FORKLIFTS[plan.forkliftKind]) + FORK_LENGTH) / 200;
        pallet.position.set(0, pose.forkHeight / 100 + FORK_THICKNESS, restZ);
        pallet.rotation.set(0, 0, 0);

        const rack = transfer && plan.racks.find(({ id }) => id === transfer.place.rackId);
        if (!rack || shelfRatio === 0) return;
        const slotCenter = getSlotCenter(rack, transfer.place.slot);
        const shelfPosition = new Vector3(
            (slotCenter.x - pose.x) / 100,
            (transfer.place.level * LEVEL_HEIGHT) / 100,
            (slotCenter.z - pose.z) / 100,
        ).applyAxisAngle(UP, -pose.heading);
        const angle = INWARD_HEADINGS[rack.facing] - pose.heading;
        pallet.position.lerp(shelfPosition, shelfRatio);
        pallet.rotation.set(0, Math.atan2(Math.sin(angle), Math.cos(angle)) * shelfRatio, 0);
    };

    /** 포크가 단 높이에 닿은 뒤에 팔레트를 옮기기 시작합니다. 모두 옮기면 progress가 1입니다. */
    const advanceTransfer = (progressing: { progress: number }, stepSeconds: number) => {
        const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        progressing.progress = shouldReduceMotion
            ? 1
            : Math.min(1, progressing.progress + stepSeconds / TRANSFER_SECONDS);
    };

    useFrame((_, elapsedSeconds) => {
        if (!poseRef.current) return;
        const goalHeight = (transfer?.place.level ?? forkLevel) * LEVEL_HEIGHT;
        const canDrive = isDriving && pressedDirections.length > 0 && !transfer;
        isMovingRef.current = canDrive;
        if (transfer && transferProgressRef.current?.transfer !== transfer) {
            transferProgressRef.current = { transfer, progress: 0 };
        }
        const transferring = transfer && transferProgressRef.current;

        let pose = poseRef.current;
        remainingSecondsRef.current = addFrameSeconds(remainingSecondsRef.current, elapsedSeconds, speed);
        while (remainingSecondsRef.current > 0) {
            // 앞서 한 작업이 설계에 반영될 때까지 기다리고, 그동안 못 쓴 시간은 다음 프레임에 이어서 씁니다.
            const isWaitingForPlan = transferring
                ? transferring.progress === 1
                : !isDriving && isRunning && planBeforeWorkRef.current === plan;
            if (isWaitingForPlan && pose.forkHeight === goalHeight) break;

            const stepSeconds = Math.min(remainingSecondsRef.current, MAX_STEP_SECONDS);
            remainingSecondsRef.current -= stepSeconds;
            const previousPose = pose;
            if (canDrive) pose = driveForklift(pose, pressedDirections, stepSeconds, space, pickersRef.current);
            else if (!isDriving && isRunning && !transferring && !isWaitingForPlan) {
                pose = followSchedule(pose, stepSeconds);
            }
            if (transferring && !isWaitingForPlan && pose.forkHeight === goalHeight) {
                advanceTransfer(transferring, stepSeconds);
                if (transferring.progress === 1) onFinishTransfer(transferring.transfer);
            }
            if (pose.forkHeight !== goalHeight) {
                pose = { ...pose, forkHeight: moveToward(pose.forkHeight, goalHeight, FORK_SPEED * stepSeconds) };
            }
            // 할 일이 없으면 남은 시간을 버려, 다음 작업을 시작할 때 한꺼번에 움직이지 않게 합니다.
            const isIdle = pose === previousPose && !canDrive && !transferring && !isBusyRef.current;
            if (isIdle) remainingSecondsRef.current = 0;
        }
        const hasMoved =
            pose.x !== poseRef.current.x || pose.z !== poseRef.current.z || pose.heading !== poseRef.current.heading;
        poseRef.current = pose;

        groupRef.current?.position.set(pose.x / 100, 0, pose.z / 100);
        groupRef.current?.rotation.set(0, pose.heading, 0);
        forksRef.current?.position.set(0, pose.forkHeight / 100, 0);
        mastRef.current?.scale.set(1, Math.max(1, (pose.forkHeight / 100 + 0.7) / MAST_HEIGHT), 1);
        const easedProgress = MathUtils.smoothstep(transferring ? transferring.progress : 0, 0, 1);
        placePallet(pose, transfer?.kind === 'pick' ? 1 - easedProgress : easedProgress);
        if (hasMoved) reportSpot(pose);
        if (canDrive || transfer || pose.forkHeight !== goalHeight) invalidate();
    });

    return (
        <group ref={groupRef}>
            <InstancedBoxes boxes={body} />
            <group ref={mastRef}>
                <InstancedBoxes boxes={mast} />
            </group>
            <group ref={forksRef}>
                <InstancedBoxes boxes={forks} />
            </group>
            <group ref={palletRef}>
                <InstancedBoxes boxes={palletBoxes} />
            </group>
        </group>
    );
}
