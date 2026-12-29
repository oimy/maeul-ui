import { getForkliftGap, isApproachingPicker, type ForkliftPose } from './drive-forklift';
import { getAngleBetween, type ForkliftWaypoint } from './forklift-clearance';
import {
    createDoorGoals,
    createHomeGoal,
    createSlotGoal,
    findForkliftRoute,
    isAtGoal,
    type ForkliftGoal,
} from './forklift-navigation';
import type { PalletPlace } from './pallet-work';
import { FORKLIFTS, getLayoutKey, type WarehousePlan } from './warehouse';
import { decideForkliftWork, formatPlace, type ForkliftDecision, type ForkliftTaskWork } from './work-schedule';

/** 계획 모드로 움직이는 지게차가 기억하는 것입니다. 매 프레임 바뀌므로 ref에 두고 직접 고칩니다. */
export interface Autopilot {
    plan: WarehousePlan | null;
    layoutKey: string;
    /** 지금 길을 따라가고 있는 작업입니다. */
    workKey: string;
    route: ForkliftWaypoint[] | null;
    /** 길이 없다고 확인한 칸입니다. 배치가 바뀌면 다시 확인합니다. */
    unreachablePlaces: Set<string>;
    isHomeUnreachable: boolean;
    /** 지나온 지점입니다. 피커와 마주쳐 서로 못 지나갈 때 이 길로 물러납니다. */
    trail: ForkliftWaypoint[];
    isRetreating: boolean;
    /** 피커 때문에 연달아 멈춘 횟수입니다. */
    blockedCount: number;
    /** 지금 하는 작업에서 물러난 횟수입니다. 거듭될수록 더 멀리 비켜 줍니다. */
    retreatCount: number;
    speed: number;
    /** 피커에게 길을 비켜 주려고 멈춰 있을 시간입니다. */
    yieldSeconds: number;
    decidedFor: { plan: WarehousePlan; minute: number; unreachableCount: number } | null;
    decision: ForkliftDecision;
}

export interface AutopilotWorld {
    plan: WarehousePlan;
    minute: number;
    pickers: { x: number; z: number }[];
}

export interface AutopilotStep {
    pose: ForkliftPose;
    /** 도착해서 지금 시작할 작업입니다. */
    work: ForkliftTaskWork | null;
    isBusy: boolean;
    /** 움직이고 있거나, 멈춰서 피커에게 비켜 달라고 알리는 중입니다. */
    isMoving: boolean;
}

const MAX_SPEED = 260;
const ACCELERATION = 260;
const MIN_SPEED = 20;
const TURN_SPEED = 1.5;
const YIELD_SECONDS = 2;
/** 이만큼 멈춰도 피커가 지나가지 못하면 물러납니다. */
const MAX_BLOCKED_COUNT = 3;
const RETREAT_GAP = 350;
const MAX_RETREAT_SCALE = 3;
const RETREAT_YIELD_SECONDS = 5;
const MAX_TRAIL_LENGTH = 80;
/** 포크를 이 높이(cm)보다 내린 뒤에 달립니다. */
const TRAVEL_FORK_HEIGHT = 60;

export const createAutopilot = (): Autopilot => ({
    plan: null,
    layoutKey: '',
    workKey: '',
    route: null,
    unreachablePlaces: new Set(),
    isHomeUnreachable: false,
    trail: [],
    isRetreating: false,
    blockedCount: 0,
    retreatCount: 0,
    speed: 0,
    yieldSeconds: 0,
    decidedFor: null,
    decision: { work: null, message: null },
});

const getWorkKey = (work: ForkliftTaskWork | null) => {
    if (!work) return 'home';
    return 'place' in work ? `${work.kind}-${formatPlace(work.place)}` : `${work.kind}-${work.taskId}`;
};

function getGoals(work: ForkliftTaskWork | null, plan: WarehousePlan): ForkliftGoal[] {
    if (!work) return [createHomeGoal(plan)];
    if (work.kind === 'load') return createDoorGoals(plan);
    if (work.kind === 'finish') return [];
    const goal = createSlotGoal(work.place, plan);
    return goal ? [goal] : [];
}

function decide(autopilot: Autopilot, { plan, minute }: AutopilotWorld) {
    const unreachableCount = autopilot.unreachablePlaces.size;
    const { decidedFor } = autopilot;
    const isSame =
        decidedFor?.plan === plan && decidedFor.minute === minute && decidedFor.unreachableCount === unreachableCount;
    if (!isSame) {
        const isUnreachable = (place: PalletPlace) => autopilot.unreachablePlaces.has(formatPlace(place));
        autopilot.decision = decideForkliftWork(plan, minute, isUnreachable);
        autopilot.decidedFor = { plan, minute, unreachableCount };
    }
    return autopilot.decision.work;
}

/** 싣고 나서 놓을 길이 없는 일이 없도록, 출발하기 전에 놓을 칸까지의 길도 확인합니다. */
function planRoute(autopilot: Autopilot, work: ForkliftTaskWork | null, pose: ForkliftPose, plan: WarehousePlan) {
    const route = findForkliftRoute(pose, getGoals(work, plan), plan);
    if (!work) {
        autopilot.isHomeUnreachable = route === null;
        return route;
    }
    const destination = plan.forkliftTasks.find(({ id }) => id === work.taskId)?.destination;
    if (work.kind === 'pick' || work.kind === 'load') {
        const arrival = route?.at(-1);
        const destinationGoal = destination && createSlotGoal(destination, plan);
        const canDeliver =
            arrival && destinationGoal && findForkliftRoute({ ...arrival, forkHeight: 0 }, [destinationGoal], plan);
        if (canDeliver) return route;
        const unreachablePlace = work.kind === 'pick' && !route ? work.place : destination;
        if (unreachablePlace) autopilot.unreachablePlaces.add(formatPlace(unreachablePlace));
        return null;
    }
    if (!route && work.kind === 'place') autopilot.unreachablePlaces.add(formatPlace(work.place));
    return route;
}

/** 다음 지점을 향해 한 걸음 움직인 자세입니다. */
function moveAlong(autopilot: Autopilot, pose: ForkliftPose, waypoint: ForkliftWaypoint, seconds: number) {
    const angle = getAngleBetween(pose.heading, waypoint.heading);
    const offsetX = waypoint.x - pose.x;
    const offsetZ = waypoint.z - pose.z;
    const distance = Math.hypot(offsetX, offsetZ);
    if (distance > 0) {
        const stoppingSpeed = Math.sqrt(2 * ACCELERATION * distance) + MIN_SPEED;
        autopilot.speed = Math.min(autopilot.speed + ACCELERATION * seconds, MAX_SPEED, stoppingSpeed);
        const ratio = Math.min(1, (autopilot.speed * seconds) / distance);
        return ratio === 1
            ? { ...pose, x: waypoint.x, z: waypoint.z }
            : { ...pose, x: pose.x + offsetX * ratio, z: pose.z + offsetZ * ratio };
    }
    autopilot.speed = 0;
    const turn = Math.min(Math.abs(angle), Math.min(TURN_SPEED, Math.abs(angle) * 4 + 0.2) * seconds);
    return Math.abs(angle) - turn < 1e-6
        ? { ...pose, heading: waypoint.heading }
        : { ...pose, heading: pose.heading + Math.sign(angle) * turn };
}

const isAtWaypoint = (pose: ForkliftPose, { x, z, heading }: ForkliftWaypoint) =>
    pose.x === x && pose.z === z && Math.abs(getAngleBetween(pose.heading, heading)) < 1e-6;

/** 물러난 자리에서 피커가 지나가기를 기다렸다가 길을 다시 찾습니다. */
function finishRetreat(autopilot: Autopilot) {
    // 남은 길은 아직 되짚지 않은, 지나온 지점입니다.
    autopilot.trail = [...(autopilot.route ?? [])].reverse();
    autopilot.route = null;
    autopilot.isRetreating = false;
    autopilot.blockedCount = 0;
    autopilot.speed = 0;
    autopilot.yieldSeconds = RETREAT_YIELD_SECONDS;
}

function yieldToPicker(autopilot: Autopilot) {
    autopilot.speed = 0;
    autopilot.blockedCount++;
    if (autopilot.blockedCount < MAX_BLOCKED_COUNT) {
        autopilot.yieldSeconds = YIELD_SECONDS;
    } else if (autopilot.isRetreating) {
        finishRetreat(autopilot);
    } else if (autopilot.trail.length > 0) {
        autopilot.route = [...autopilot.trail].reverse();
        autopilot.isRetreating = true;
        autopilot.retreatCount++;
        autopilot.blockedCount = 0;
    } else {
        // 물러날 길이 없으면 기다리기와 비켜 달라고 알리기를 되풀이합니다.
        autopilot.blockedCount = 1;
        autopilot.yieldSeconds = YIELD_SECONDS;
    }
}

/** 계획에 맞춰 지게차를 한 걸음 움직입니다. 할 일이 없으면 문 앞의 제자리로 돌아갑니다. */
export function stepAutopilot(
    autopilot: Autopilot,
    pose: ForkliftPose,
    world: AutopilotWorld,
    seconds: number,
): AutopilotStep {
    const { plan, pickers } = world;
    if (autopilot.plan !== plan) {
        const layoutKey = getLayoutKey(plan);
        if (autopilot.layoutKey !== layoutKey) Object.assign(autopilot, createAutopilot(), { layoutKey });
        autopilot.plan = plan;
    }

    const work = decide(autopilot, world);
    if (work?.kind === 'finish') return { pose, work, isBusy: true, isMoving: false };

    const workKey = getWorkKey(work);
    if (autopilot.workKey !== workKey) {
        autopilot.workKey = workKey;
        autopilot.isRetreating = false;
        autopilot.blockedCount = 0;
        autopilot.retreatCount = 0;
        autopilot.route = null;
        autopilot.speed = 0;
    }
    if (pose.forkHeight > TRAVEL_FORK_HEIGHT) return { pose, work: null, isBusy: true, isMoving: false };

    if (autopilot.yieldSeconds > 0) {
        autopilot.yieldSeconds -= seconds;
        // 서로 양보만 하지 않도록, 두 번째로 막혔을 때는 피커가 물러나게 합니다.
        return { pose, work: null, isBusy: true, isMoving: autopilot.blockedCount === 2 };
    }
    if (!autopilot.route) {
        const isArrived = getGoals(work, plan).some((goal) => isAtGoal(pose, goal));
        if (!work && (isArrived || autopilot.isHomeUnreachable))
            return { pose, work: null, isBusy: false, isMoving: false };
        autopilot.route = planRoute(autopilot, work, pose, plan);
        // 길이 없으면 다음 프레임에 다른 작업을 고릅니다.
        if (!autopilot.route) return { pose, work: null, isBusy: true, isMoving: false };
    }

    while (autopilot.route.length > 0 && isAtWaypoint(pose, autopilot.route[0])) {
        const [passedWaypoint] = autopilot.route.splice(0, 1);
        if (autopilot.isRetreating) continue;
        autopilot.trail = [...autopilot.trail, passedWaypoint].slice(-MAX_TRAIL_LENGTH);
        autopilot.blockedCount = 0;
    }
    const [waypoint] = autopilot.route;
    const forklift = FORKLIFTS[plan.forkliftKind];
    if (autopilot.isRetreating) {
        const isClear = pickers.every(
            (picker) =>
                getForkliftGap(picker, pose, forklift) >
                RETREAT_GAP * Math.min(autopilot.retreatCount, MAX_RETREAT_SCALE),
        );
        if (!waypoint || isClear) {
            finishRetreat(autopilot);
            return { pose, work: null, isBusy: true, isMoving: false };
        }
    }
    if (!waypoint) {
        autopilot.route = null;
        return { pose, work, isBusy: true, isMoving: false };
    }

    const nextPose = moveAlong(autopilot, pose, waypoint, seconds);
    if (isApproachingPicker(nextPose, pose, pickers, forklift)) {
        yieldToPicker(autopilot);
        return { pose, work: null, isBusy: true, isMoving: false };
    }
    return { pose: nextPose, work: null, isBusy: true, isMoving: true };
}
