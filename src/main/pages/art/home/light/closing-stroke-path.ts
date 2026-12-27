import { BRISTLE_SHIFT_X_RATIO, type Trail } from '../gallery/trails';

export const POINT_GAP_PX = 5;

export interface Point {
    x: number;
    y: number;
}

/** 시작점, 두 조절점, 끝점으로 이루어진 3차 베지어 곡선입니다. */
type Curve = [Point, Point, Point, Point];

export interface StrokePoint extends Point {
    normalX: number;
    normalY: number;
    brushWidth: number;
    /** 붓털이 붓 가운데에서 벌어지는 정도입니다. */
    bristleSpread: number;
}

export interface PassingStroke {
    points: StrokePoint[];
    brushWidth: number;
    /** `points`에서 획이 하트 자리의 가운데를 지나는 순서입니다. */
    heartIndex: number;
}

const interpolate = (start: number, end: number, ratio: number) => start + (end - start) * ratio;

const smooth = (ratio: number) => ratio * ratio * (3 - 2 * ratio);

const getDistance = (from: Point, to: Point) => Math.hypot(to.x - from.x, to.y - from.y);

const sampleCurve = ([start, startControl, endControl, end]: Curve) => {
    const roughLength =
        getDistance(start, startControl) + getDistance(startControl, endControl) + getDistance(endControl, end);
    const pointCount = Math.ceil(roughLength / POINT_GAP_PX);

    return Array.from({ length: pointCount }, (_, pointIndex) => {
        const ratio = pointIndex / pointCount;
        const rest = 1 - ratio;
        const getPosition = (axis: 'x' | 'y') =>
            rest ** 3 * start[axis] +
            3 * rest ** 2 * ratio * startControl[axis] +
            3 * rest * ratio ** 2 * endControl[axis] +
            ratio ** 3 * end[axis];
        const getVelocity = (axis: 'x' | 'y') =>
            rest ** 2 * (startControl[axis] - start[axis]) +
            2 * rest * ratio * (endControl[axis] - startControl[axis]) +
            ratio ** 2 * (end[axis] - endControl[axis]);
        const speed = Math.hypot(getVelocity('x'), getVelocity('y'));

        return {
            x: getPosition('x'),
            y: getPosition('y'),
            normalX: getVelocity('y') / speed,
            normalY: -getVelocity('x') / speed,
        };
    });
};

/** 전시에서 내려온 획의 자리, 방향, 굵기를 그대로 이어받아 하트 자리를 지나 `end`로 빠져나갑니다. */
export const createPassingStroke = (
    trail: Trail,
    sceneWidth: number,
    screenHeight: number,
    heartCenter: Point,
    end: Point,
): PassingStroke => {
    const { exit } = trail;
    const scaleX = sceneWidth / trail.viewBoxWidth;
    const scaleY = screenHeight / (trail.viewBoxHeight / 5);
    const exitLength = Math.hypot(exit.directionX, exit.directionY);
    const directionLength = Math.hypot(exit.directionX * scaleX, exit.directionY * scaleY);
    const directionX = (exit.directionX * scaleX) / directionLength;
    const directionY = (exit.directionY * scaleY) / directionLength;

    // 전시의 획은 화면 비율에 따라 늘어나므로, 경계에서 잘린 가로 폭이 같아지도록 굵기를 구합니다.
    const entryBrushWidth = ((trail.brushWidth * scaleX * exitLength) / exit.directionY) * directionY;
    const entryBristleSpread = (BRISTLE_SHIFT_X_RATIO * exit.directionY - exit.directionX) / exitLength;

    const getExitLinePoint = (distance: number): Point => ({
        x: exit.x * scaleX + directionX * distance,
        y: directionY * distance,
    });
    // 경계를 지나는 동안은 전시의 획과 같은 직선으로 내려와야 두 획의 가장자리가 어긋나지 않습니다.
    const crossingPoints = sampleCurve([
        getExitLinePoint(-entryBrushWidth * 0.5),
        getExitLinePoint(-entryBrushWidth * 0.25),
        getExitLinePoint(0),
        getExitLinePoint(entryBrushWidth * 0.25),
    ]);
    const entryStart = getExitLinePoint(entryBrushWidth * 0.25);
    const entryDistance = getDistance(entryStart, heartCenter);
    const leaveDistance = getDistance(heartCenter, end);
    const entryPoints = sampleCurve([
        entryStart,
        { x: entryStart.x + directionX * entryDistance * 0.4, y: entryStart.y + directionY * entryDistance * 0.4 },
        { x: heartCenter.x, y: heartCenter.y - entryDistance * 0.4 },
        heartCenter,
    ]);
    const leavePoints = sampleCurve([
        heartCenter,
        { x: heartCenter.x, y: heartCenter.y + leaveDistance * 0.35 },
        { x: interpolate(heartCenter.x, end.x, 0.55), y: interpolate(heartCenter.y, end.y, 0.95) },
        end,
    ]);

    const heartIndex = crossingPoints.length + entryPoints.length;
    const points = [...crossingPoints, ...entryPoints, ...leavePoints].map((point, pointIndex) => {
        const entryRatio = Math.max(0, pointIndex - crossingPoints.length) / entryPoints.length;
        return {
            ...point,
            brushWidth: entryBrushWidth,
            bristleSpread: interpolate(entryBristleSpread, 1, smooth(Math.min(1, entryRatio))),
        };
    });

    return { points, brushWidth: entryBrushWidth, heartIndex };
};

/** 붓털 하나가 지나간 자리를 면으로 만듭니다. */
export const createBristlePath = (points: StrokePoint[], offsetRatio: number, widthRatio: number) => {
    if (points.length < 2) return '';

    const getEdge = (edgeRatio: number) =>
        points.map(({ x, y, normalX, normalY, brushWidth, bristleSpread }) => {
            const edgeDistance = brushWidth * (offsetRatio * bristleSpread + edgeRatio * widthRatio);
            return `${(x + normalX * edgeDistance).toFixed(1)} ${(y + normalY * edgeDistance).toFixed(1)}`;
        });

    return `M ${[...getEdge(0.5), ...getEdge(-0.5).reverse()].join(' L ')} Z`;
};
