export const FLOW_COLUMNS = 64;
export const FLOW_ROWS = 40;

const BRUSH_RADIUS = 0.13;
const PUSH_STRENGTH = 0.9;
const MAX_PUSH = 0.22;
const DRIFT_SPEED = 1.6;
const SETTLE_RATE = 0.9;

/** 화면 높이를 1로 둔 좌표입니다. x는 0부터 화면 비율까지, y는 아래에서 위로 커집니다. */
export interface PaintPoint {
    x: number;
    y: number;
}

/** 포인터가 물감을 민 정도를 격자에 담습니다. 밀린 자국은 스스로 흘러가며 서서히 가라앉습니다. */
export function createPaintFlow() {
    let pushes = new Float32Array(FLOW_COLUMNS * FLOW_ROWS * 2);
    let nextPushes = new Float32Array(pushes.length);

    const samplePush = (column: number, row: number, axis: 0 | 1) => {
        const safeColumn = Math.min(Math.max(column, 0), FLOW_COLUMNS - 1);
        const safeRow = Math.min(Math.max(row, 0), FLOW_ROWS - 1);
        const left = Math.floor(safeColumn);
        const bottom = Math.floor(safeRow);
        const right = Math.min(left + 1, FLOW_COLUMNS - 1);
        const top = Math.min(bottom + 1, FLOW_ROWS - 1);
        const columnRatio = safeColumn - left;
        const rowRatio = safeRow - bottom;
        const readPush = (x: number, y: number) => pushes[(y * FLOW_COLUMNS + x) * 2 + axis];

        return (
            (readPush(left, bottom) * (1 - columnRatio) + readPush(right, bottom) * columnRatio) * (1 - rowRatio) +
            (readPush(left, top) * (1 - columnRatio) + readPush(right, top) * columnRatio) * rowRatio
        );
    };

    return {
        push(from: PaintPoint, to: PaintPoint, aspectRatio: number) {
            const moveX = to.x - from.x;
            const moveY = to.y - from.y;
            const squaredLength = moveX * moveX + moveY * moveY;
            if (squaredLength === 0) return;

            for (let row = 0; row < FLOW_ROWS; row++) {
                for (let column = 0; column < FLOW_COLUMNS; column++) {
                    const x = ((column + 0.5) / FLOW_COLUMNS) * aspectRatio;
                    const y = (row + 0.5) / FLOW_ROWS;
                    // 빠르게 움직여도 자국이 끊기지 않도록 지나간 선분까지의 거리를 사용합니다.
                    const progress = ((x - from.x) * moveX + (y - from.y) * moveY) / squaredLength;
                    const nearest = Math.min(Math.max(progress, 0), 1);
                    const distance = Math.hypot(x - from.x - moveX * nearest, y - from.y - moveY * nearest);
                    const strength = Math.exp(-((distance / BRUSH_RADIUS) ** 2)) * PUSH_STRENGTH;

                    const index = (row * FLOW_COLUMNS + column) * 2;
                    const pushX = pushes[index] + moveX * strength;
                    const pushY = pushes[index + 1] + moveY * strength;
                    const limit = Math.min(1, MAX_PUSH / Math.max(Math.hypot(pushX, pushY), MAX_PUSH));
                    pushes[index] = pushX * limit;
                    pushes[index + 1] = pushY * limit;
                }
            }
        },

        advance(elapsedSeconds: number, aspectRatio: number) {
            const remainingRatio = Math.exp(-SETTLE_RATE * elapsedSeconds);
            const columnDrift = (DRIFT_SPEED * elapsedSeconds * FLOW_COLUMNS) / aspectRatio;
            const rowDrift = DRIFT_SPEED * elapsedSeconds * FLOW_ROWS;

            for (let row = 0; row < FLOW_ROWS; row++) {
                for (let column = 0; column < FLOW_COLUMNS; column++) {
                    const index = (row * FLOW_COLUMNS + column) * 2;
                    const sourceColumn = column - pushes[index] * columnDrift;
                    const sourceRow = row - pushes[index + 1] * rowDrift;
                    nextPushes[index] = samplePush(sourceColumn, sourceRow, 0) * remainingRatio;
                    nextPushes[index + 1] = samplePush(sourceColumn, sourceRow, 1) * remainingRatio;
                }
            }
            [pushes, nextPushes] = [nextPushes, pushes];
        },

        getPushes: () => pushes,
    };
}
