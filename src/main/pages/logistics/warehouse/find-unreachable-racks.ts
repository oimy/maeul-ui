import {
    FORKLIFTS,
    getDoorsOfKind,
    getEntranceArea,
    getLoadingArea,
    getRackArea,
    getTravelWidth,
    type FloorArea,
    type Rack,
    type WarehousePlan,
} from './warehouse';

const getCenter = ({ x, z, width, depth }: FloorArea) => ({ x: x + width / 2, z: z + depth / 2 });

const sortUnique = (coordinates: number[]) => [...new Set(coordinates)].sort((a, b) => a - b);

/**
 * 어느 문에서 출발해도 지게차가 작업 영역까지 갈 수 없는 랙을 찾습니다.
 *
 * 지게차를 점으로 줄이고 그 절반 폭만큼 랙, 장애물, 벽을 부풀리면, 점이 지나갈 수 있는지만 보면 됩니다.
 * 바닥은 부풀린 랙과 장애물의 모서리 좌표로만 나누므로, 창고가 넓어도 칸 수는 놓은 개수에 따라서만 늘어납니다.
 */
export function findUnreachableRacks({ size, forkliftKind, doors, obstacles, racks }: WarehousePlan): Rack[] {
    const forklift = FORKLIFTS[forkliftKind];
    const travelWidth = getTravelWidth(forklift);
    // 통로가 필요한 폭과 정확히 같을 때도 길이 남도록 0.5cm를 뺍니다. 모든 길이가 정수라 더 좁은 통로는 열리지 않습니다.
    const margin = travelWidth / 2 - 0.5;
    const maxX = size.width - margin;
    const maxZ = size.depth - margin;
    const clampX = (x: number) => Math.max(margin, Math.min(maxX, x));
    const clampZ = (z: number) => Math.max(margin, Math.min(maxZ, z));

    const blockedAreas = [...racks.map(getRackArea), ...obstacles].map(({ x, z, width, depth }) => {
        return {
            left: clampX(x - margin),
            right: clampX(x + width + margin),
            back: clampZ(z - margin),
            front: clampZ(z + depth + margin),
        };
    });
    const edgesX = sortUnique([margin, maxX, ...blockedAreas.flatMap(({ left, right }) => [left, right])]);
    const edgesZ = sortUnique([margin, maxZ, ...blockedAreas.flatMap(({ back, front }) => [back, front])]);
    const columnCount = edgesX.length - 1;
    const rowCount = edgesZ.length - 1;
    const columnByEdge = new Map(edgesX.map((edge, column) => [edge, column]));
    const rowByEdge = new Map(edgesZ.map((edge, row) => [edge, row]));

    // 막힌 칸과 이미 지나간 칸을 함께 1로 표시합니다.
    const isClosed = new Uint8Array(columnCount * rowCount);
    for (const { left, right, back, front } of blockedAreas) {
        const firstColumn = columnByEdge.get(left) ?? 0;
        const endColumn = columnByEdge.get(right) ?? 0;
        const endRow = rowByEdge.get(front) ?? 0;
        for (let row = rowByEdge.get(back) ?? 0; row < endRow; row++) {
            isClosed.fill(1, row * columnCount + firstColumn, row * columnCount + endColumn);
        }
    }

    const findCell = (point: { x: number; z: number }) => {
        const column = edgesX.findLastIndex((edge) => edge <= point.x);
        const row = edgesZ.findLastIndex((edge) => edge <= point.z);
        return row * columnCount + column;
    };

    const isReached = new Uint8Array(columnCount * rowCount);
    const cellsToVisit: number[] = [];
    const visit = (cell: number) => {
        if (isClosed[cell]) return;
        isClosed[cell] = 1;
        isReached[cell] = 1;
        cellsToVisit.push(cell);
    };

    // 문 앞은 늘 비어 있으므로, 그 가운데에서 출발합니다.
    getDoorsOfKind({ doors }, 'forklift').forEach((door) =>
        visit(findCell(getCenter(getEntranceArea(door, size, forklift)))),
    );
    for (let cell = cellsToVisit.pop(); cell !== undefined; cell = cellsToVisit.pop()) {
        const column = cell % columnCount;
        if (column > 0) visit(cell - 1);
        if (column < columnCount - 1) visit(cell + 1);
        if (cell >= columnCount) visit(cell - columnCount);
        if (cell < columnCount * (rowCount - 1)) visit(cell + columnCount);
    }

    return racks.filter((rack) => !isReached[findCell(getCenter(getLoadingArea(rack, forklift)))]);
}
