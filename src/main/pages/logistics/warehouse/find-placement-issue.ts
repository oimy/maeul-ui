import { findUnreachableRacks } from './find-unreachable-racks';
import type { PlanEntry } from './plan-entry';
import { dropImpossibleTasks } from './work-schedule';
import {
    clampDoorInWall,
    DOOR_NAMES,
    DOOR_WIDTHS,
    FORKLIFTS,
    formatMeters,
    getDoorsOfKind,
    getEntranceArea,
    getEntranceDepth,
    getRackArea,
    getRequiredHeight,
    isFacingAlongDepth,
    type Door,
    type FloorArea,
    type Obstacle,
    type Rack,
    type WarehousePlan,
    type WarehouseSize,
} from './warehouse';

const isOverlapping = (a: FloorArea, b: FloorArea) =>
    a.x < b.x + b.width && b.x < a.x + a.width && a.z < b.z + b.depth && b.z < a.z + a.depth;

/** 랙 앞면에서 가장 가까운 물체나 벽까지의 거리입니다. */
function measureFrontSpace(rack: Rack, blockedAreas: FloorArea[], size: WarehouseSize) {
    const area = getRackArea(rack);
    const right = area.x + area.width;
    const front = area.z + area.depth;
    const areasInLine = blockedAreas.filter((blockedArea) =>
        isFacingAlongDepth(rack.facing)
            ? blockedArea.x < right && area.x < blockedArea.x + blockedArea.width
            : blockedArea.z < front && area.z < blockedArea.z + blockedArea.depth,
    );

    switch (rack.facing) {
        case 'south':
            return Math.min(size.depth, ...areasInLine.map(({ z }) => z).filter((z) => z >= front)) - front;
        case 'north':
            return area.z - Math.max(0, ...areasInLine.map(({ z, depth }) => z + depth).filter((z) => z <= area.z));
        case 'east':
            return Math.min(size.width, ...areasInLine.map(({ x }) => x).filter((x) => x >= right)) - right;
        case 'west':
            return area.x - Math.max(0, ...areasInLine.map(({ x, width }) => x + width).filter((x) => x <= area.x));
    }
}

/** 랙과 장애물에 함께 적용하는, 바닥 자리에 대한 규칙입니다. `plan`에는 놓으려는 것이 없어야 합니다. */
function findAreaIssue(area: FloorArea, plan: WarehousePlan) {
    const { size } = plan;
    if (area.x < 0 || area.z < 0 || area.x + area.width > size.width || area.z + area.depth > size.depth) {
        return '창고 벽을 벗어납니다.';
    }

    const overlappingRack = plan.racks.find((rack) => isOverlapping(area, getRackArea(rack)));
    if (overlappingRack) return `랙 ${overlappingRack.id} 자리와 겹칩니다.`;

    const overlappingObstacle = plan.obstacles.find((obstacle) => isOverlapping(area, obstacle));
    if (overlappingObstacle) return `장애물 ${overlappingObstacle.id} 자리와 겹칩니다.`;

    const forklift = FORKLIFTS[plan.forkliftKind];
    const blockedDoor = plan.doors.find((door) => isOverlapping(area, getEntranceArea(door, size, forklift)));
    if (!blockedDoor) return null;
    const visitorName = blockedDoor.kind === 'forklift' ? '지게차가' : '피커가';
    return `${DOOR_NAMES[blockedDoor.kind]} ${blockedDoor.id} 앞을 막아 ${visitorName} 드나들 수 없습니다.`;
}

function findNarrowedRackIssue(area: FloorArea, { racks, size, forkliftKind }: WarehousePlan) {
    const { loadingAisle } = FORKLIFTS[forkliftKind];
    for (const rack of racks) {
        const remainingSpace = measureFrontSpace(rack, [area], size);
        if (remainingSpace < loadingAisle) {
            return `랙 ${rack.id}의 앞 공간이 ${formatMeters(remainingSpace)}로 줄어듭니다. 적재하려면 ${formatMeters(loadingAisle)}가 필요합니다.`;
        }
    }
    return null;
}

function findRackIssue(rack: Rack, plan: WarehousePlan): string | null {
    const { size, racks, obstacles } = plan;
    const forklift = FORKLIFTS[plan.forkliftKind];
    const area = getRackArea(rack);

    const requiredHeight = getRequiredHeight(rack.levelCount);
    if (requiredHeight > size.height) {
        return `${rack.levelCount}단까지 적재하려면 천장이 ${formatMeters(requiredHeight)} 이상이어야 합니다. 지금은 ${formatMeters(size.height)}입니다.`;
    }

    const areaIssue = findAreaIssue(area, plan);
    if (areaIssue) return areaIssue;

    const frontSpace = measureFrontSpace(rack, [...racks.map(getRackArea), ...obstacles], size);
    if (frontSpace < forklift.loadingAisle) {
        return `랙 앞 공간이 ${formatMeters(frontSpace)}뿐입니다. ${forklift.name} 작업에는 ${formatMeters(forklift.loadingAisle)}가 필요합니다.`;
    }

    const narrowedRackIssue = findNarrowedRackIssue(area, plan);
    if (narrowedRackIssue) return narrowedRackIssue;

    const unreachableRacks = findUnreachableRacks({ ...plan, racks: [...racks, rack] });
    if (unreachableRacks.length === 0) return null;
    const blockedRack = unreachableRacks.find(({ id }) => id !== rack.id);
    return blockedRack
        ? `여기에 놓으면 지게차가 랙 ${blockedRack.id}까지 갈 수 없습니다.`
        : '문에서 여기까지 지게차가 지날 통로가 없습니다.';
}

function findObstacleIssue(obstacle: Obstacle, plan: WarehousePlan): string | null {
    if (obstacle.height > plan.size.height) return '장애물이 천장보다 높습니다.';

    const issue = findAreaIssue(obstacle, plan) ?? findNarrowedRackIssue(obstacle, plan);
    if (issue) return issue;

    const [unreachableRack] = findUnreachableRacks({ ...plan, obstacles: [...plan.obstacles, obstacle] });
    return unreachableRack ? `여기에 놓으면 지게차가 랙 ${unreachableRack.id}까지 갈 수 없습니다.` : null;
}

const isSharingWallSpace = (door: Door, otherDoor: Door) =>
    door.wall === otherDoor.wall &&
    door.offset < otherDoor.offset + DOOR_WIDTHS[otherDoor.kind] &&
    otherDoor.offset < door.offset + DOOR_WIDTHS[door.kind];

function findDoorIssue(door: Door, plan: WarehousePlan): string | null {
    const { size, doors, racks, obstacles } = plan;
    const overlappingDoor = doors.find((otherDoor) => isSharingWallSpace(door, otherDoor));
    if (overlappingDoor) return `${DOOR_NAMES[overlappingDoor.kind]} ${overlappingDoor.id} 자리와 겹칩니다.`;

    const forklift = FORKLIFTS[plan.forkliftKind];
    const entranceArea = getEntranceArea(door, size, forklift);
    const blockingRack = racks.find((rack) => isOverlapping(entranceArea, getRackArea(rack)));
    const blockingObstacle = obstacles.find((obstacle) => isOverlapping(entranceArea, obstacle));
    if (blockingRack || blockingObstacle) {
        const blockingName = blockingRack ? `랙 ${blockingRack.id}` : `장애물 ${blockingObstacle?.id}`;
        return `${blockingName} 때문에 문 앞이 좁습니다. ${formatMeters(getEntranceDepth(door, forklift))}를 비워야 합니다.`;
    }

    const [unreachableRack] = findUnreachableRacks({ ...plan, doors: [...doors, door] });
    return unreachableRack ? `문을 여기로 옮기면 지게차가 랙 ${unreachableRack.id}까지 갈 수 없습니다.` : null;
}

/** 놓을 수 없는 이유를 돌려줍니다. 놓을 수 있으면 null입니다. `plan`에 같은 id가 있으면 옮기는 것으로 봅니다. */
export function findPlacementIssue(entry: PlanEntry, plan: WarehousePlan): string | null {
    switch (entry.kind) {
        case 'rack':
            return findRackIssue(entry.rack, { ...plan, racks: plan.racks.filter(({ id }) => id !== entry.rack.id) });
        case 'obstacle':
            return findObstacleIssue(entry.obstacle, {
                ...plan,
                obstacles: plan.obstacles.filter(({ id }) => id !== entry.obstacle.id),
            });
        case 'door':
            return findDoorIssue(entry.door, { ...plan, doors: plan.doors.filter(({ id }) => id !== entry.door.id) });
    }
}

export function findDoorRemovalIssue(doorId: number, plan: WarehousePlan): string | null {
    const doors = plan.doors.filter(({ id }) => id !== doorId);
    if (getDoorsOfKind({ doors }, 'forklift').length === 0) return '지게차가 드나들 문이 하나는 있어야 합니다.';
    const [unreachableRack] = findUnreachableRacks({ ...plan, doors });
    return unreachableRack ? `이 문을 지우면 지게차가 랙 ${unreachableRack.id}까지 갈 수 없습니다.` : null;
}

/** 피커는 피커 문으로만 드나들 수 있으므로, 그 문이 없으면 모두 사라집니다. */
export const dismissStrandedPickers = (plan: WarehousePlan): WarehousePlan =>
    plan.pickerCount > 0 && getDoorsOfKind(plan, 'picker').length === 0
        ? { ...plan, pickerCount: 0, pickerTasks: [] }
        : plan;

/** 문은 벽 안으로 옮기고, 문, 장애물, 랙 차례로 규칙에 맞는 것만 남깁니다. */
export function fitPlanToRules(plan: WarehousePlan): WarehousePlan {
    const fittedPlan: WarehousePlan = { ...plan, doors: [], obstacles: [], racks: [] };
    // 지게차 문은 하나 이상 남아야 하므로 먼저 자리를 잡습니다.
    const doors = [...getDoorsOfKind(plan, 'forklift'), ...getDoorsOfKind(plan, 'picker')];
    for (const door of doors.map((storedDoor) => clampDoorInWall(storedDoor, plan.size))) {
        if (!findDoorIssue(door, fittedPlan)) fittedPlan.doors = [...fittedPlan.doors, door];
    }
    for (const obstacle of plan.obstacles) {
        if (!findObstacleIssue(obstacle, fittedPlan)) fittedPlan.obstacles = [...fittedPlan.obstacles, obstacle];
    }
    for (const rack of plan.racks) {
        if (!findRackIssue(rack, fittedPlan)) fittedPlan.racks = [...fittedPlan.racks, rack];
    }
    return dropImpossibleTasks(dismissStrandedPickers(fittedPlan));
}
