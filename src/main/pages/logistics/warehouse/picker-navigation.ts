import { getRackArea, type WarehousePlan } from './warehouse';

export interface FloorPoint {
    x: number;
    z: number;
}

/** 피커가 걸을 수 있는 바닥을 작은 칸으로 나눈 지도입니다. */
export interface NavigationGrid {
    cellSize: number;
    columnCount: number;
    rowCount: number;
    isBlocked: Uint8Array;
    /** 서로 걸어서 갈 수 있는 칸은 같은 번호를 가집니다. 막힌 칸은 0입니다. */
    regions: Int32Array;
}

const BODY_CLEARANCE = 28;
const FINE_CELL_SIZE = 25;
const COARSE_CELL_SIZE = 50;
const FINE_GRID_MAX_LENGTH = 5000;

const NEIGHBORS = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
];

export function createNavigationGrid({ size, racks, obstacles }: WarehousePlan): NavigationGrid {
    const cellSize = Math.max(size.width, size.depth) <= FINE_GRID_MAX_LENGTH ? FINE_CELL_SIZE : COARSE_CELL_SIZE;
    const columnCount = Math.floor(size.width / cellSize);
    const rowCount = Math.floor(size.depth / cellSize);
    const isBlocked = new Uint8Array(columnCount * rowCount);
    const blockCells = (left: number, right: number, back: number, front: number) => {
        const firstColumn = Math.max(0, Math.ceil(left / cellSize - 0.5));
        const endColumn = Math.min(columnCount, Math.floor(right / cellSize - 0.5) + 1);
        const firstRow = Math.max(0, Math.ceil(back / cellSize - 0.5));
        const endRow = Math.min(rowCount, Math.floor(front / cellSize - 0.5) + 1);
        if (firstColumn >= endColumn) return;
        for (let row = firstRow; row < endRow; row++) {
            isBlocked.fill(1, row * columnCount + firstColumn, row * columnCount + endColumn);
        }
    };

    for (const { x, z, width, depth } of [...racks.map(getRackArea), ...obstacles]) {
        blockCells(x - BODY_CLEARANCE, x + width + BODY_CLEARANCE, z - BODY_CLEARANCE, z + depth + BODY_CLEARANCE);
    }
    blockCells(0, BODY_CLEARANCE, 0, size.depth);
    blockCells(size.width - BODY_CLEARANCE, size.width, 0, size.depth);
    blockCells(0, size.width, 0, BODY_CLEARANCE);
    blockCells(0, size.width, size.depth - BODY_CLEARANCE, size.depth);

    const grid = { cellSize, columnCount, rowCount, isBlocked, regions: new Int32Array(isBlocked.length) };
    labelRegions(grid);
    return grid;
}

function labelRegions({ columnCount, rowCount, isBlocked, regions }: NavigationGrid) {
    let regionCount = 0;
    const cellsToVisit: number[] = [];
    for (let firstCell = 0; firstCell < isBlocked.length; firstCell++) {
        if (isBlocked[firstCell] || regions[firstCell]) continue;
        regionCount++;
        const visit = (cell: number) => {
            if (isBlocked[cell] || regions[cell]) return;
            regions[cell] = regionCount;
            cellsToVisit.push(cell);
        };
        visit(firstCell);
        for (let cell = cellsToVisit.pop(); cell !== undefined; cell = cellsToVisit.pop()) {
            const column = cell % columnCount;
            if (column > 0) visit(cell - 1);
            if (column < columnCount - 1) visit(cell + 1);
            if (cell >= columnCount) visit(cell - columnCount);
            if (cell < columnCount * (rowCount - 1)) visit(cell + columnCount);
        }
    }
}

/** 창고 밖이면 -1입니다. */
function getCell({ cellSize, columnCount, rowCount }: NavigationGrid, { x, z }: FloorPoint) {
    const column = Math.floor(x / cellSize);
    const row = Math.floor(z / cellSize);
    return column >= 0 && row >= 0 && column < columnCount && row < rowCount ? row * columnCount + column : -1;
}

const getCellCenter = ({ cellSize, columnCount }: NavigationGrid, cell: number): FloorPoint => ({
    x: ((cell % columnCount) + 0.5) * cellSize,
    z: (Math.floor(cell / columnCount) + 0.5) * cellSize,
});

export function isWalkable(grid: NavigationGrid, point: FloorPoint) {
    const cell = getCell(grid, point);
    return cell >= 0 && !grid.isBlocked[cell];
}

/** 가리킨 곳이 막혀 있으면 가장 가까운 빈칸을 찾습니다. */
function findNearestCell(grid: NavigationGrid, point: FloorPoint): number | null {
    const { cellSize, columnCount, rowCount, isBlocked } = grid;
    const centerColumn = Math.max(0, Math.min(columnCount - 1, Math.floor(point.x / cellSize)));
    const centerRow = Math.max(0, Math.min(rowCount - 1, Math.floor(point.z / cellSize)));
    for (let ring = 0; ring < Math.max(columnCount, rowCount); ring++) {
        let nearestCell: number | null = null;
        let nearestDistance = Infinity;
        for (let row = Math.max(0, centerRow - ring); row <= Math.min(rowCount - 1, centerRow + ring); row++) {
            const isEdgeRow = Math.abs(row - centerRow) === ring;
            const columnStep = isEdgeRow || ring === 0 ? 1 : ring * 2;
            for (let column = centerColumn - ring; column <= centerColumn + ring; column += columnStep) {
                if (column < 0 || column >= columnCount) continue;
                const cell = row * columnCount + column;
                if (isBlocked[cell]) continue;
                const center = getCellCenter(grid, cell);
                const distance = Math.hypot(center.x - point.x, center.z - point.z);
                if (distance < nearestDistance) {
                    nearestCell = cell;
                    nearestDistance = distance;
                }
            }
        }
        if (nearestCell !== null) return nearestCell;
    }
    return null;
}

export function findNearestWalkablePoint(grid: NavigationGrid, point: FloorPoint): FloorPoint | null {
    if (isWalkable(grid, point)) return point;
    const cell = findNearestCell(grid, point);
    return cell === null ? null : getCellCenter(grid, cell);
}

export function getRegion(grid: NavigationGrid, point: FloorPoint) {
    const cell = findNearestCell(grid, point);
    return cell === null ? 0 : grid.regions[cell];
}

/** 비용이 가장 작은 칸부터 꺼내는 힙입니다. */
export class CellQueue {
    private cells: number[] = [];
    private costs: number[] = [];

    push(cell: number, cost: number) {
        let index = this.cells.length;
        while (index > 0) {
            const parent = (index - 1) >> 1;
            if (this.costs[parent] <= cost) break;
            this.cells[index] = this.cells[parent];
            this.costs[index] = this.costs[parent];
            index = parent;
        }
        this.cells[index] = cell;
        this.costs[index] = cost;
    }

    pop(): number | undefined {
        const firstCell = this.cells[0];
        const lastCell = this.cells.pop();
        const lastCost = this.costs.pop();
        const count = this.cells.length;
        if (lastCell === undefined || lastCost === undefined || count === 0) return firstCell;

        let index = 0;
        for (;;) {
            let child = index * 2 + 1;
            if (child >= count) break;
            if (child + 1 < count && this.costs[child + 1] < this.costs[child]) child++;
            if (this.costs[child] >= lastCost) break;
            this.cells[index] = this.cells[child];
            this.costs[index] = this.costs[child];
            index = child;
        }
        this.cells[index] = lastCell;
        this.costs[index] = lastCost;
        return firstCell;
    }
}

type AvoidanceCheck = (point: FloorPoint) => boolean;

function canWalkStraight(grid: NavigationGrid, from: FloorPoint, to: FloorPoint, shouldAvoid: AvoidanceCheck) {
    const distance = Math.hypot(to.x - from.x, to.z - from.z);
    const checkCount = Math.ceil(distance / (grid.cellSize / 3));
    for (let checkIndex = 1; checkIndex <= checkCount; checkIndex++) {
        const ratio = checkIndex / checkCount;
        const point = { x: from.x + (to.x - from.x) * ratio, z: from.z + (to.z - from.z) * ratio };
        if (!isWalkable(grid, point) || shouldAvoid(point)) return false;
    }
    return true;
}

/** 꺾이는 곳만 남긴 길입니다. 갈 수 없으면 null입니다. */
export function findRoute(
    grid: NavigationGrid,
    from: FloorPoint,
    to: FloorPoint,
    shouldAvoid: AvoidanceCheck,
): FloorPoint[] | null {
    const startCell = findNearestCell(grid, from);
    const endCell = findNearestCell(grid, to);
    if (startCell === null || endCell === null || grid.regions[startCell] !== grid.regions[endCell]) return null;

    const { cellSize, columnCount, rowCount, isBlocked } = grid;
    const end = getCellCenter(grid, endCell);
    if (shouldAvoid(end)) return null;

    const costs = new Float32Array(isBlocked.length).fill(Infinity);
    const previousCells = new Int32Array(isBlocked.length).fill(-1);
    const isDone = new Uint8Array(isBlocked.length);
    const queue = new CellQueue();
    const canEnter = (column: number, row: number) =>
        column >= 0 && row >= 0 && column < columnCount && row < rowCount && !isBlocked[row * columnCount + column];

    costs[startCell] = 0;
    queue.push(startCell, 0);
    for (let cell = queue.pop(); cell !== undefined && cell !== endCell; cell = queue.pop()) {
        if (isDone[cell]) continue;
        isDone[cell] = 1;
        const column = cell % columnCount;
        const row = Math.floor(cell / columnCount);
        for (const [stepX, stepZ] of NEIGHBORS) {
            // 대각선으로 갈 때 모서리를 뚫고 지나가지 않게 양옆 칸도 확인합니다.
            if (!canEnter(column + stepX, row + stepZ)) continue;
            if (!canEnter(column + stepX, row) || !canEnter(column, row + stepZ)) continue;
            const neighbor = (row + stepZ) * columnCount + column + stepX;
            const cost = costs[cell] + (stepX !== 0 && stepZ !== 0 ? Math.SQRT2 : 1);
            if (isDone[neighbor] || cost >= costs[neighbor]) continue;
            const center = getCellCenter(grid, neighbor);
            if (shouldAvoid(center)) continue;
            costs[neighbor] = cost;
            previousCells[neighbor] = cell;
            // 여덟 방향으로만 걸을 때의 최단 거리로 어림해, 살펴볼 칸을 줄입니다.
            const remainingX = Math.abs(end.x - center.x) / cellSize;
            const remainingZ = Math.abs(end.z - center.z) / cellSize;
            const remainingDiagonal = Math.min(remainingX, remainingZ);
            queue.push(neighbor, cost + remainingX + remainingZ + (Math.SQRT2 - 2) * remainingDiagonal);
        }
    }
    if (startCell !== endCell && previousCells[endCell] < 0) return null;

    const points: FloorPoint[] = [];
    for (let cell = endCell; cell !== startCell && cell >= 0; cell = previousCells[cell]) {
        points.unshift(getCellCenter(grid, cell));
    }
    if (points.length === 0) return [end];

    const route: FloorPoint[] = [];
    let turningPoint = from;
    for (let index = 0; index < points.length; index++) {
        const nextPoint = points[index + 1];
        if (nextPoint && canWalkStraight(grid, turningPoint, nextPoint, shouldAvoid)) continue;
        route.push(points[index]);
        turningPoint = points[index];
    }
    return route;
}
