import { findPlacementIssue } from './find-placement-issue';
import { clampObstacleInside, GRID_STEP, type Obstacle, type WarehousePlan, type WarehouseSize } from './warehouse';

const DEFAULT_OBSTACLE_SIZE = { width: 100, depth: 100, height: 300 };
const SEARCH_STEP = 100;

const roundToGrid = (coordinate: number) => Math.round(coordinate / GRID_STEP) * GRID_STEP;

export const moveObstacleToCenter = (obstacle: Obstacle, center: { x: number; z: number }, size: WarehouseSize) =>
    clampObstacleInside(
        {
            ...obstacle,
            x: roundToGrid(center.x - obstacle.width / 2),
            z: roundToGrid(center.z - obstacle.depth / 2),
        },
        size,
    );

/** 기둥처럼 같은 크기를 여러 개 놓기 쉽도록 마지막 장애물의 크기로, 창고 가운데나 빈자리에 제안합니다. */
export function suggestObstacle(plan: WarehousePlan): Obstacle {
    const { size, obstacles } = plan;
    const { width, depth, height } = obstacles.at(-1) ?? DEFAULT_OBSTACLE_SIZE;
    const id = Math.max(0, ...obstacles.map((obstacle) => obstacle.id)) + 1;
    const centeredObstacle = moveObstacleToCenter(
        { id, x: 0, z: 0, width, depth, height },
        { x: size.width / 2, z: size.depth / 2 },
        size,
    );
    const canPlace = (obstacle: Obstacle) => !findPlacementIssue({ kind: 'obstacle', obstacle }, plan);
    if (canPlace(centeredObstacle)) return centeredObstacle;

    for (let z = 0; z <= size.depth - depth; z += SEARCH_STEP) {
        for (let x = 0; x <= size.width - width; x += SEARCH_STEP) {
            const obstacle = { ...centeredObstacle, x, z };
            if (canPlace(obstacle)) return obstacle;
        }
    }
    return centeredObstacle;
}
