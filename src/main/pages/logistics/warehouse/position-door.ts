import { findPlacementIssue } from './find-placement-issue';
import {
    clampDoorInWall,
    createCenteredDoor,
    DOOR_WIDTHS,
    FACING_ORDER,
    GRID_STEP,
    isFacingAlongDepth,
    type Door,
    type DoorKind,
    type WarehousePlan,
    type WarehouseSize,
} from './warehouse';

const SEARCH_STEP = 50;

/** 가리킨 곳에서 가장 가까운 벽에 문을 붙입니다. */
export function moveDoorToNearestWall(door: Door, point: { x: number; z: number }, size: WarehouseSize): Door {
    const wallDistances = {
        south: size.depth - point.z,
        west: point.x,
        north: point.z,
        east: size.width - point.x,
    };
    const wall = FACING_ORDER.reduce((nearestWall, candidateWall) =>
        wallDistances[candidateWall] < wallDistances[nearestWall] ? candidateWall : nearestWall,
    );
    const positionOnWall = isFacingAlongDepth(wall) ? point.x : point.z;
    const offset = Math.round((positionOnWall - DOOR_WIDTHS[door.kind] / 2) / GRID_STEP) * GRID_STEP;
    return clampDoorInWall({ ...door, wall, offset }, size);
}

/** 앞쪽 벽부터 차례로 살펴 문을 놓을 수 있는 첫 자리를 제안합니다. */
export function suggestDoor(plan: WarehousePlan, kind: DoorKind): Door {
    const id = Math.max(0, ...plan.doors.map((door) => door.id)) + 1;
    for (const wall of FACING_ORDER) {
        const centeredDoor = createCenteredDoor(id, wall, plan.size, kind);
        const lastOffset = clampDoorInWall({ ...centeredDoor, offset: Infinity }, plan.size).offset;
        const offsets = [centeredDoor.offset];
        for (let offset = 0; offset <= lastOffset; offset += SEARCH_STEP) offsets.push(offset);
        const placeableOffset = offsets.find(
            (offset) => !findPlacementIssue({ kind: 'door', door: { ...centeredDoor, offset } }, plan),
        );
        if (placeableOffset !== undefined) return { ...centeredDoor, offset: placeableOffset };
    }
    return createCenteredDoor(id, 'south', plan.size, kind);
}
