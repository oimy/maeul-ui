import { findPlacementIssue } from './find-placement-issue';
import {
    clampRackInside,
    FORKLIFTS,
    getLoadingArea,
    getRackArea,
    GRID_STEP,
    isFacingAlongDepth,
    type FloorArea,
    type Rack,
    type WarehousePlan,
} from './warehouse';

const SNAP_DISTANCE = 30;

const getEdgesX = ({ x, width }: FloorArea) => [x, x + width];
const getEdgesZ = ({ z, depth }: FloorArea) => [z, z + depth];

function findSnapOffset(movingEdges: number[], targetEdges: number[]) {
    let snapOffset: number | null = null;
    for (const movingEdge of movingEdges) {
        for (const targetEdge of targetEdges) {
            const offset = targetEdge - movingEdge;
            if (Math.abs(offset) <= SNAP_DISTANCE && Math.abs(offset) < Math.abs(snapOffset ?? Infinity)) {
                snapOffset = offset;
            }
        }
    }
    return snapOffset ?? 0;
}

const roundToGrid = (coordinate: number) => Math.round(coordinate / GRID_STEP) * GRID_STEP;

/** 손가락이나 마우스로도 딱 맞게 놓을 수 있도록 벽, 옆 랙, 장애물, 필요한 통로 폭에 맞춰 붙입니다. */
export function snapRackToCenter(rack: Rack, center: { x: number; z: number }, plan: WarehousePlan): Rack {
    const forklift = FORKLIFTS[plan.forkliftKind];
    const { width, depth } = getRackArea(rack);
    const movedRack = clampRackInside(
        { ...rack, x: roundToGrid(center.x - width / 2), z: roundToGrid(center.z - depth / 2) },
        plan.size,
    );
    const rackArea = getRackArea(movedRack);
    const loadingArea = getLoadingArea(movedRack, forklift);

    const otherRacks = plan.racks.filter(({ id }) => id !== rack.id);
    const loadingAreas = otherRacks.map((otherRack) => getLoadingArea(otherRack, forklift));
    const warehouseArea: FloorArea = { x: 0, z: 0, width: plan.size.width, depth: plan.size.depth };
    const solidAreas = [warehouseArea, ...otherRacks.map(getRackArea), ...plan.obstacles];

    const offsetX =
        findSnapOffset(getEdgesX(rackArea), [...solidAreas, ...loadingAreas].flatMap(getEdgesX)) ||
        findSnapOffset(getEdgesX(loadingArea), solidAreas.flatMap(getEdgesX));
    const offsetZ =
        findSnapOffset(getEdgesZ(rackArea), [...solidAreas, ...loadingAreas].flatMap(getEdgesZ)) ||
        findSnapOffset(getEdgesZ(loadingArea), solidAreas.flatMap(getEdgesZ));

    return clampRackInside({ ...movedRack, x: movedRack.x + offsetX, z: movedRack.z + offsetZ }, plan.size);
}

/** 랙을 줄지어 놓기 쉽도록, 방금 놓은 랙의 옆자리를 다음 자리로 제안합니다. */
export function suggestNextRack(placedRack: Rack, plan: WarehousePlan): Rack {
    const nextId = Math.max(0, ...plan.racks.map(({ id }) => id)) + 1;
    const { width, depth } = getRackArea(placedRack);
    const isRowAlongWidth = isFacingAlongDepth(placedRack.facing);
    const [nextRack, previousRack] = [1, -1].map((direction) => ({
        ...placedRack,
        id: nextId,
        pallets: [],
        x: placedRack.x + (isRowAlongWidth ? width * direction : 0),
        z: placedRack.z + (isRowAlongWidth ? 0 : depth * direction),
    }));
    if (!findPlacementIssue({ kind: 'rack', rack: nextRack }, plan)) return nextRack;
    if (!findPlacementIssue({ kind: 'rack', rack: previousRack }, plan)) return previousRack;
    return clampRackInside(nextRack, plan.size);
}
