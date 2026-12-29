import {
    canStandAt,
    createDrivingSpace,
    getForward,
    getParkedPose,
    INWARD_HEADINGS,
    isInsideAny,
    type DrivingSpace,
    type ForkliftPose,
} from './drive-forklift';
import { canTurnAt, getAngleBetween, getFootprint, type ForkliftWaypoint } from './forklift-clearance';
import type { PalletPlace } from './pallet-work';
import { CellQueue } from './picker-navigation';
import { straightenRoute } from './straighten-forklift-route';
import {
    FORKLIFTS,
    getDoorsOfKind,
    getEntranceArea,
    getSlotCenter,
    RACK_DEPTH,
    type FloorArea,
    type WarehousePlan,
} from './warehouse';

/** 지게차가 도착하면 되는 곳입니다. heading이 null이면 어느 쪽을 보아도 됩니다. */
export interface ForkliftGoal {
    area: FloorArea;
    center: { x: number; z: number };
    heading: number | null;
}

const FINE_SPACING = 25;
const COARSE_SPACING = 50;
const FINE_SPACING_MAX_LENGTH = 5000;
const APRON_REACH = 500;
const QUARTER_TURN = Math.PI / 2;
const APPROACH_MARGIN = 5;
/** 벽 옆 칸 앞에서는 차체를 돌릴 수 있도록 이만큼 옆으로 비켜 서도 됩니다. */
const MAX_SIDE_SHIFT = 60;
const SIDE_SHIFT_STEP = 10;
const SIDE_SHIFT_COST = 3;
const BACKWARD_COST = 1.6;
const TURN_COST = 160;
const ESCAPE_STEP = 10;
const MAX_ESCAPE_DISTANCE = 300;

/** 랙의 칸 앞에서 제자리로 돌아 마주 볼 수 있는 자리입니다. */
export function createSlotGoal({ rackId, slot }: PalletPlace, plan: WarehousePlan): ForkliftGoal | null {
    const rack = plan.racks.find(({ id }) => id === rackId);
    if (!rack) return null;
    const { front, halfWidth } = getFootprint(FORKLIFTS[plan.forkliftKind]);
    const heading = INWARD_HEADINGS[rack.facing];
    const inward = getForward(heading);
    const slotCenter = getSlotCenter(rack, slot);
    const distance = RACK_DEPTH / 2 + Math.ceil(Math.hypot(front, halfWidth)) + APPROACH_MARGIN;
    const center = {
        x: Math.round(slotCenter.x - inward.x * distance),
        z: Math.round(slotCenter.z - inward.z * distance),
    };
    const shiftX = Math.round(Math.abs(inward.z)) * MAX_SIDE_SHIFT;
    const shiftZ = Math.round(Math.abs(inward.x)) * MAX_SIDE_SHIFT;
    const area = { x: center.x - shiftX, z: center.z - shiftZ, width: shiftX * 2, depth: shiftZ * 2 };
    return { area, center, heading };
}

/** 새 팔레트를 실을 수 있는 문 앞입니다. 문마다 하나씩입니다. */
export const createDoorGoals = (plan: WarehousePlan): ForkliftGoal[] =>
    getDoorsOfKind(plan, 'forklift').map((door) => {
        const area = getEntranceArea(door, plan.size, FORKLIFTS[plan.forkliftKind]);
        return { area, center: { x: area.x + area.width / 2, z: area.z + area.depth / 2 }, heading: null };
    });

export function createHomeGoal(plan: WarehousePlan): ForkliftGoal {
    const { x, z, heading } = getParkedPose(plan);
    return { area: { x, z, width: 0, depth: 0 }, center: { x, z }, heading };
}

const isInside = ({ x, z }: { x: number; z: number }, area: FloorArea) =>
    x >= area.x && x <= area.x + area.width && z >= area.z && z <= area.z + area.depth;

/** 도착 여부입니다. 길 찾기와 같은 기준이라, 도착한 뒤에 다시 길을 찾지 않습니다. */
export const isAtGoal = (pose: ForkliftWaypoint, goal: ForkliftGoal) =>
    isInside(pose, goal.area) &&
    (goal.heading === null || Math.abs(getAngleBetween(pose.heading, goal.heading)) < 0.01);

/** 일정한 간격의 선에, 꼭 지나야 하는 좌표를 더합니다. */
function createLines(length: number, spacing: number, requiredCoordinates: number[]) {
    const lines = new Set(requiredCoordinates);
    for (let line = -APRON_REACH; line <= length + APRON_REACH; line += spacing) lines.add(line);
    return [...lines].sort((a, b) => a - b);
}

const createShifts = (length: number) =>
    Array.from({ length: Math.floor(length / SIDE_SHIFT_STEP) + 1 }, (_, index) => index * SIDE_SHIFT_STEP);

/** 앞뒤로 가거나 제자리에서 90°씩 도는 움직임만으로 가는 길입니다. 갈 수 없으면 null입니다. */
function findAlignedRoute(
    start: ForkliftWaypoint,
    goal: ForkliftGoal,
    plan: WarehousePlan,
    space: DrivingSpace,
): ForkliftWaypoint[] | null {
    const { size } = plan;
    const spacing = Math.max(size.width, size.depth) <= FINE_SPACING_MAX_LENGTH ? FINE_SPACING : COARSE_SPACING;
    const isWideGoal = goal.heading !== null;
    const linesX = createLines(size.width, spacing, [
        start.x,
        goal.center.x,
        ...(isWideGoal ? createShifts(goal.area.width).map((shift) => goal.area.x + shift) : []),
    ]);
    const linesZ = createLines(size.depth, spacing, [
        start.z,
        goal.center.z,
        ...(isWideGoal ? createShifts(goal.area.depth).map((shift) => goal.area.z + shift) : []),
    ]);
    const columnCount = linesX.length;
    const cellCount = columnCount * linesZ.length;
    const { front, rear, halfWidth } = getFootprint(space.forklift);
    const headings = [0, 1, 2, 3].map((quarter) => {
        const forward = getForward(quarter * QUARTER_TURN);
        const forwardX = Math.round(forward.x);
        const forwardZ = Math.round(forward.z);
        const reach = (direction: number) => (direction === 0 ? halfWidth : direction > 0 ? front : rear);
        return {
            forwardX,
            forwardZ,
            left: -reach(-forwardX),
            right: reach(forwardX),
            back: -reach(-forwardZ),
            front: reach(forwardZ),
        };
    });

    // 차체를 점으로 줄이고 그만큼 물체를 부풀리면, 점이 물체 안에 있는지만 보면 됩니다.
    const isBlocked = headings.map((extents) => {
        const blocked = new Uint8Array(cellCount);
        for (const area of [...space.rackAreas, ...space.blockedAreas]) {
            const firstColumn = linesX.findIndex((x) => x > area.x - extents.right);
            const endColumn = linesX.findLastIndex((x) => x < area.x + area.width - extents.left) + 1;
            const firstRow = linesZ.findIndex((z) => z > area.z - extents.front);
            const endRow = linesZ.findLastIndex((z) => z < area.z + area.depth - extents.back) + 1;
            if (firstColumn < 0 || firstRow < 0 || firstColumn >= endColumn) continue;
            for (let row = firstRow; row < endRow; row++) {
                blocked.fill(1, row * columnCount + firstColumn, row * columnCount + endColumn);
            }
        }
        return blocked;
    });
    const canStand = (cell: number, quarter: number) => {
        if (isBlocked[quarter][cell]) return false;
        const x = linesX[cell % columnCount];
        const z = linesZ[Math.floor(cell / columnCount)];
        const { left, right, back, front: ahead } = headings[quarter];
        return [
            { x: x + left, z: z + back },
            { x: x + right, z: z + back },
            { x: x + left, z: z + ahead },
            { x: x + right, z: z + ahead },
        ].every((corner) => isInsideAny(corner, space.floorAreas));
    };

    // 한 칸에 네 방향이 있어, 상태 번호는 칸 번호 × 4 + 방향입니다. 마지막 번호는 도착입니다.
    const finishState = cellCount * 4;
    const costs = new Float32Array(finishState + 1).fill(Infinity);
    const previousStates = new Int32Array(finishState + 1).fill(-1);
    const isDone = new Uint8Array(finishState + 1);
    const queue = new CellQueue();
    const getPose = (state: number): ForkliftWaypoint => {
        const cell = state >> 2;
        return {
            x: linesX[cell % columnCount],
            z: linesZ[Math.floor(cell / columnCount)],
            heading: (state & 3) * QUARTER_TURN,
        };
    };
    const { area, center } = goal;
    // 남은 거리에, 도착할 방향까지 돌아야 하는 횟수를 더해 살펴볼 자리를 줄입니다.
    const estimate = ({ x, z, heading }: ForkliftWaypoint) => {
        const distance =
            Math.max(0, area.x - x, x - area.x - area.width) + Math.max(0, area.z - z, z - area.z - area.depth);
        const turnAngle = goal.heading === null ? 0 : Math.abs(getAngleBetween(heading, goal.heading));
        return distance + Math.round(turnAngle / QUARTER_TURN) * TURN_COST;
    };
    // 같은 자리에서 도는 것은 어느 쪽으로 돌아도 같으므로 한 번만 확인합니다. 0은 확인 전, 1은 가능, 2는 불가능입니다.
    const turnChecks = new Uint8Array(cellCount * 4);
    const canTurn = (cell: number, quarter: number, nextQuarter: number) => {
        const firstQuarter = (quarter + 1) % 4 === nextQuarter ? quarter : nextQuarter;
        const checkIndex = cell * 4 + firstQuarter;
        if (turnChecks[checkIndex] === 0) {
            const pose = getPose(checkIndex);
            turnChecks[checkIndex] = canTurnAt(pose, pose.heading + QUARTER_TURN, space) ? 1 : 2;
        }
        return turnChecks[checkIndex] === 1;
    };
    const visit = (state: number, cost: number, previousState: number) => {
        if (isDone[state] || cost >= costs[state]) return;
        costs[state] = cost;
        previousStates[state] = previousState;
        queue.push(state, cost + estimate(getPose(state)));
    };

    const startCell = linesZ.indexOf(start.z) * columnCount + linesX.indexOf(start.x);
    const startQuarter = ((Math.round(start.heading / QUARTER_TURN) % 4) + 4) % 4;
    if (!canStand(startCell, startQuarter)) return null;
    visit(startCell * 4 + startQuarter, 0, -1);

    for (let state = queue.pop(); state !== undefined && state !== finishState; state = queue.pop()) {
        if (isDone[state]) continue;
        isDone[state] = 1;
        const cell = state >> 2;
        const quarter = state & 3;
        const pose = getPose(state);
        const cost = costs[state];
        if (isAtGoal(pose, goal)) {
            const sideShift = Math.abs(pose.x - center.x) + Math.abs(pose.z - center.z);
            const shiftCost = isWideGoal ? sideShift * SIDE_SHIFT_COST : 0;
            if (cost + shiftCost < costs[finishState]) {
                costs[finishState] = cost + shiftCost;
                previousStates[finishState] = state;
                queue.push(finishState, cost + shiftCost);
            }
        }

        const { forwardX, forwardZ } = headings[quarter];
        const column = cell % columnCount;
        const row = Math.floor(cell / columnCount);
        for (const direction of [1, -1]) {
            const nextColumn = column + forwardX * direction;
            const nextRow = row + forwardZ * direction;
            if (nextColumn < 0 || nextRow < 0 || nextColumn >= columnCount || nextRow >= linesZ.length) continue;
            const nextCell = nextRow * columnCount + nextColumn;
            if (isDone[nextCell * 4 + quarter] || !canStand(nextCell, quarter)) continue;
            const distance = Math.abs(linesX[nextColumn] - pose.x) + Math.abs(linesZ[nextRow] - pose.z);
            visit(nextCell * 4 + quarter, cost + distance * (direction > 0 ? 1 : BACKWARD_COST), state);
        }
        for (const turn of [1, 3]) {
            const nextQuarter = (quarter + turn) % 4;
            const nextState = cell * 4 + nextQuarter;
            if (cost + TURN_COST >= costs[nextState] || isBlocked[nextQuarter][cell]) continue;
            if (canTurn(cell, quarter, nextQuarter)) visit(nextState, cost + TURN_COST, state);
        }
    }
    if (previousStates[finishState] < 0) return null;

    const poses: ForkliftWaypoint[] = [];
    for (let state = previousStates[finishState]; state >= 0; state = previousStates[state])
        poses.unshift(getPose(state));
    // 한 방향으로 계속 가는 동안의 중간 지점은 멈출 필요가 없어 뺍니다.
    return poses.filter((pose, index) => {
        const previousPose = poses[index - 1];
        const nextPose = poses[index + 1];
        if (!previousPose || !nextPose) return true;
        if (previousPose.heading !== pose.heading || pose.heading !== nextPose.heading) return true;
        const isReversing =
            (pose.x - previousPose.x) * (nextPose.x - pose.x) + (pose.z - previousPose.z) * (nextPose.z - pose.z) < 0;
        return isReversing;
    });
}

/** 직접 운전하다 비스듬히 서 있거나 랙에 포크를 넣고 있으면, 먼저 곧게 물러나 네 방향 가운데 하나로 돕니다. */
function findAlignedStarts(pose: ForkliftPose, space: DrivingSpace): ForkliftWaypoint[][] {
    const forward = getForward(pose.heading);
    const nearestQuarter = Math.round(pose.heading / QUARTER_TURN);
    const starts: ForkliftWaypoint[][] = [];
    for (const direction of [-1, 1]) {
        for (let distance = 0; distance <= MAX_ESCAPE_DISTANCE; distance += ESCAPE_STEP) {
            const x = pose.x + forward.x * distance * direction;
            const z = pose.z + forward.z * distance * direction;
            const movedPose = { ...pose, x, z };
            if (!canStandAt(movedPose, space)) break;
            const headings = [0, 1, -1, 2].map((turn) => (nearestQuarter + turn) * QUARTER_TURN);
            const heading = headings.find((candidate) => canTurnAt(movedPose, candidate, space));
            if (heading === undefined) continue;
            starts.push([
                { x, z, heading: pose.heading },
                { x, z, heading },
            ]);
            break;
        }
    }
    return starts;
}

/** 네 방향으로만 가는 길을 먼저 찾고, 질러갈 수 있는 곳은 대각선으로 폅니다. */
export function findForkliftRoute(
    pose: ForkliftPose,
    goals: ForkliftGoal[],
    plan: WarehousePlan,
): ForkliftWaypoint[] | null {
    const space = createDrivingSpace(plan);
    for (const start of findAlignedStarts(pose, space)) {
        for (const goal of goals) {
            const route = findAlignedRoute(start[start.length - 1], goal, plan, space);
            if (route)
                return [
                    start[0],
                    ...straightenRoute(start[0].heading, [...start.slice(1), ...route], goal.heading, space),
                ];
        }
    }
    return null;
}
