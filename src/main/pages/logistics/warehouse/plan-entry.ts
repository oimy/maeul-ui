import {
    clampDoorInWall,
    clampObstacleInside,
    clampRackInside,
    createCenteredDoor,
    DOOR_NAMES,
    FACING_ORDER,
    getDoorwayArea,
    getRackArea,
    isFacingAlongDepth,
    rotateRack,
    type Door,
    type FloorArea,
    type Obstacle,
    type Rack,
    type WarehousePlan,
    type WarehouseSize,
} from './warehouse';

/** 창고에 놓을 수 있는 것들입니다. 놓기, 옮기기, 고르기, 지우기를 같은 방식으로 다룹니다. */
export type PlanEntry =
    { kind: 'rack'; rack: Rack } | { kind: 'door'; door: Door } | { kind: 'obstacle'; obstacle: Obstacle };

export type PlanEntryKind = PlanEntry['kind'];

export interface PlanEntryKey {
    kind: PlanEntryKind;
    id: number;
}

export function getEntryName(entry: PlanEntry) {
    switch (entry.kind) {
        case 'rack':
            return '랙';
        case 'door':
            return DOOR_NAMES[entry.door.kind];
        case 'obstacle':
            return '장애물';
    }
}

export function getEntryId(entry: PlanEntry) {
    switch (entry.kind) {
        case 'rack':
            return entry.rack.id;
        case 'door':
            return entry.door.id;
        case 'obstacle':
            return entry.obstacle.id;
    }
}

export function getEntryArea(entry: PlanEntry, size: WarehouseSize): FloorArea {
    switch (entry.kind) {
        case 'rack':
            return getRackArea(entry.rack);
        case 'door':
            return getDoorwayArea(entry.door, size);
        case 'obstacle':
            return entry.obstacle;
    }
}

export const listEntries = ({ racks, doors, obstacles }: WarehousePlan): PlanEntry[] => [
    ...doors.map((door): PlanEntry => ({ kind: 'door', door })),
    ...obstacles.map((obstacle): PlanEntry => ({ kind: 'obstacle', obstacle })),
    ...racks.map((rack): PlanEntry => ({ kind: 'rack', rack })),
];

export const findEntry = (plan: WarehousePlan, { kind, id }: PlanEntryKey) =>
    listEntries(plan).find((entry) => entry.kind === kind && getEntryId(entry) === id) ?? null;

export function removeEntry(plan: WarehousePlan, { kind, id: removedId }: PlanEntryKey): WarehousePlan {
    switch (kind) {
        case 'rack':
            return { ...plan, racks: plan.racks.filter(({ id }) => id !== removedId) };
        case 'door':
            return { ...plan, doors: plan.doors.filter(({ id }) => id !== removedId) };
        case 'obstacle':
            return { ...plan, obstacles: plan.obstacles.filter(({ id }) => id !== removedId) };
    }
}

/** 같은 id가 있으면 바꾸고, 없으면 끝에 더합니다. */
const upsertById = <T extends { id: number }>(placed: T[], changed: T) =>
    placed.some(({ id }) => id === changed.id)
        ? placed.map((existing) => (existing.id === changed.id ? changed : existing))
        : [...placed, changed];

export function upsertEntry(plan: WarehousePlan, entry: PlanEntry): WarehousePlan {
    switch (entry.kind) {
        case 'rack':
            return { ...plan, racks: upsertById(plan.racks, entry.rack) };
        case 'door':
            return { ...plan, doors: upsertById(plan.doors, entry.door) };
        case 'obstacle':
            return { ...plan, obstacles: upsertById(plan.obstacles, entry.obstacle) };
    }
}

export function clampEntry(entry: PlanEntry, size: WarehouseSize): PlanEntry {
    switch (entry.kind) {
        case 'rack':
            return { kind: 'rack', rack: clampRackInside(entry.rack, size) };
        case 'door':
            return { kind: 'door', door: clampDoorInWall(entry.door, size) };
        case 'obstacle':
            return { kind: 'obstacle', obstacle: clampObstacleInside(entry.obstacle, size) };
    }
}

/** 문은 벽을 따라서만 움직입니다. */
export function nudgeEntry(entry: PlanEntry, stepX: number, stepZ: number, size: WarehouseSize): PlanEntry {
    switch (entry.kind) {
        case 'rack': {
            const { rack } = entry;
            return clampEntry({ kind: 'rack', rack: { ...rack, x: rack.x + stepX, z: rack.z + stepZ } }, size);
        }
        case 'door': {
            const { door } = entry;
            const step = isFacingAlongDepth(door.wall) ? stepX : stepZ;
            return clampEntry({ kind: 'door', door: { ...door, offset: door.offset + step } }, size);
        }
        case 'obstacle': {
            const { obstacle } = entry;
            const movedObstacle = { ...obstacle, x: obstacle.x + stepX, z: obstacle.z + stepZ };
            return clampEntry({ kind: 'obstacle', obstacle: movedObstacle }, size);
        }
    }
}

/** 랙과 장애물은 90° 돌리고, 문은 다음 벽의 가운데로 옮깁니다. */
export function rotateEntry(entry: PlanEntry, size: WarehouseSize): PlanEntry {
    switch (entry.kind) {
        case 'rack':
            return { kind: 'rack', rack: rotateRack(entry.rack, size) };
        case 'door': {
            const wall = FACING_ORDER[(FACING_ORDER.indexOf(entry.door.wall) + 1) % FACING_ORDER.length];
            return { kind: 'door', door: createCenteredDoor(entry.door.id, wall, size, entry.door.kind) };
        }
        case 'obstacle': {
            const { width, depth } = entry.obstacle;
            return clampEntry({ kind: 'obstacle', obstacle: { ...entry.obstacle, width: depth, depth: width } }, size);
        }
    }
}
