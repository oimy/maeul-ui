import { getForward, type DrivingSpace } from './drive-forklift';
import { canDriveStraight, canTurnAt, getAngleBetween, type ForkliftWaypoint } from './forklift-clearance';
import { CellQueue } from './picker-navigation';

interface FloorPoint {
    x: number;
    z: number;
}

/** 한 지점에서 다른 지점까지 곧게 가는 구간입니다. */
interface Leg {
    toIndex: number;
    heading: number;
    cost: number;
    previousLeg: Leg | null;
}

const MIN_POINT_SPACING = 25;
const MAX_POINT_COUNT = 36;
/** 한 번 펼 때마다 길이 모서리에 가까워지므로, 더 짧아지지 않을 때까지 되풀이합니다. */
const MAX_PASS_COUNT = 5;
const MIN_IMPROVEMENT = 5;
const BACKWARD_COST = 1.6;
const TURN_COST_PER_RADIAN = 100;
/** 조금 짧아지려고 자주 멈춰 방향을 트는 길을 피합니다. */
const STOP_COST = 20;
const HALF_TURN_TOLERANCE = 0.01;

/** 어느 쪽을 보고 도착했든, 돌아서 만회할 수 있는 가장 큰 비용 차이입니다. */
const MAX_TURN_COST = STOP_COST + Math.PI * TURN_COST_PER_RADIAN;

const getTurnCost = (heading: number, nextHeading: number) => {
    const angle = Math.abs(getAngleBetween(heading, nextHeading));
    return angle < 1e-6 ? 0 : STOP_COST + angle * TURN_COST_PER_RADIAN;
};

const getDistance = (from: FloorPoint, to: FloorPoint) => Math.hypot(to.x - from.x, to.z - from.z);

/** 길의 꺾이는 점을 모두 남기고, 그 사이를 일정한 간격으로 나눕니다. */
function samplePoints(route: FloorPoint[]): FloorPoint[] {
    const corners = route.filter((point, index) => index === 0 || getDistance(route[index - 1], point) > 0);
    const totalDistance = corners.reduce(
        (total, point, index) => total + (index === 0 ? 0 : getDistance(corners[index - 1], point)),
        0,
    );
    const spacing = Math.max(MIN_POINT_SPACING, totalDistance / MAX_POINT_COUNT);
    return corners.flatMap((point, index) => {
        if (index === 0) return [point];
        const previousPoint = corners[index - 1];
        const stepCount = Math.ceil(getDistance(previousPoint, point) / spacing);
        return Array.from({ length: stepCount }, (_, step) => {
            const ratio = (step + 1) / stepCount;
            // 도착 지점은 계산 오차 없이 그대로 써야 도착한 것으로 판정됩니다.
            if (ratio === 1) return point;
            return {
                x: previousPoint.x + (point.x - previousPoint.x) * ratio,
                z: previousPoint.z + (point.z - previousPoint.z) * ratio,
            };
        });
    });
}

function canTurn(point: FloorPoint, heading: number, nextHeading: number, space: DrivingSpace) {
    const angle = Math.abs(getAngleBetween(heading, nextHeading));
    if (angle < 1e-6) return true;
    // 반 바퀴는 오차에 따라 어느 쪽으로든 돌 수 있어 양쪽을 모두 확인합니다.
    const nextHeadings =
        angle > Math.PI - HALF_TURN_TOLERANCE
            ? [nextHeading - HALF_TURN_TOLERANCE * 2, nextHeading + HALF_TURN_TOLERANCE * 2]
            : [nextHeading];
    return nextHeadings.every((candidate) => canTurnAt({ ...point, heading }, candidate, space));
}

function getRouteCost(startHeading: number, route: ForkliftWaypoint[]) {
    return route.reduce((cost, waypoint, index) => {
        const previousWaypoint = route[index - 1] ?? { ...waypoint, heading: startHeading };
        const forward = getForward(waypoint.heading);
        const travel = (waypoint.x - previousWaypoint.x) * forward.x + (waypoint.z - previousWaypoint.z) * forward.z;
        const distance = getDistance(previousWaypoint, waypoint);
        return (
            cost + getTurnCost(previousWaypoint.heading, waypoint.heading) + distance * (travel < 0 ? BACKWARD_COST : 1)
        );
    }, 0);
}

/** 지점들 가운데 몇 개만 골라 곧게 이은, 비용이 가장 적은 길입니다. maxCost보다 나은 길이 없으면 null입니다. */
function findStraightLegs(
    points: FloorPoint[],
    startHeading: number,
    goalHeading: number | null,
    maxCost: number,
    space: DrivingSpace,
): Leg | null {
    const lastIndex = points.length - 1;
    const goal = points[lastIndex];
    const driveChecks = new Map<number, boolean>();
    const legs: Leg[] = [];
    const fromIndexes: number[] = [];
    const doneLegs = new Set<number>();
    const lowestCosts = new Map<number, number>();
    const queue = new CellQueue();
    const getLegKey = (fromIndex: number, toIndex: number, isForward: boolean) =>
        (fromIndex * points.length + toIndex) * 2 + Number(isForward);
    const legKeys: number[] = [];

    const addLegsFrom = (fromIndex: number, heading: number, cost: number, previousLeg: Leg | null) => {
        const from = points[fromIndex];
        for (let toIndex = fromIndex + 1; toIndex <= lastIndex; toIndex++) {
            const to = points[toIndex];
            const distance = getDistance(from, to);
            if (distance === 0) continue;
            const forwardHeading = Math.atan2(from.x - to.x, from.z - to.z);
            for (const isForward of [true, false]) {
                const legKey = getLegKey(fromIndex, toIndex, isForward);
                if (doneLegs.has(legKey) || driveChecks.get(legKey) === false) continue;
                const legHeading = isForward ? forwardHeading : forwardHeading + Math.PI;
                const legCost = cost + getTurnCost(heading, legHeading) + distance * (isForward ? 1 : BACKWARD_COST);
                const finishCost =
                    toIndex === lastIndex && goalHeading !== null ? getTurnCost(legHeading, goalHeading) : 0;
                const estimatedCost = legCost + finishCost + getDistance(to, goal);
                const costLimit = Math.min(
                    maxCost - getDistance(to, goal),
                    (lowestCosts.get(toIndex) ?? Infinity) + MAX_TURN_COST,
                );
                if (legCost + finishCost >= costLimit) continue;
                legs.push({ toIndex, heading: legHeading, cost: legCost + finishCost, previousLeg });
                fromIndexes.push(fromIndex);
                legKeys.push(legKey);
                queue.push(legs.length - 1, estimatedCost);
            }
        }
    };
    addLegsFrom(0, startHeading, 0, null);

    // 부딪히는지 확인하는 데 시간이 걸리므로, 가장 좋아 보이는 구간부터 꺼내면서 확인합니다.
    for (let legIndex = queue.pop(); legIndex !== undefined; legIndex = queue.pop()) {
        const legKey = legKeys[legIndex];
        if (doneLegs.has(legKey)) continue;
        const leg = legs[legIndex];
        const from = points[fromIndexes[legIndex]];
        const to = points[leg.toIndex];
        const canDrive = driveChecks.get(legKey) ?? canDriveStraight({ ...from, heading: leg.heading }, to, space);
        driveChecks.set(legKey, canDrive);
        if (!canDrive || !canTurn(from, leg.previousLeg?.heading ?? startHeading, leg.heading, space)) continue;
        if (leg.toIndex === lastIndex) {
            if (goalHeading === null || canTurn(to, leg.heading, goalHeading, space)) return leg;
            continue;
        }
        doneLegs.add(legKey);
        if (!lowestCosts.has(leg.toIndex)) lowestCosts.set(leg.toIndex, leg.cost);
        addLegsFrom(leg.toIndex, leg.heading, leg.cost, leg);
    }
    return null;
}

/**
 * 네 방향으로만 가는 길을, 차체가 지나갈 수 있는 곳마다 대각선으로 질러가는 길로 폅니다.
 * 더 짧은 길이 없으면 받은 길을 그대로 돌려줍니다.
 */
export function straightenRoute(
    startHeading: number,
    route: ForkliftWaypoint[],
    goalHeading: number | null,
    space: DrivingSpace,
): ForkliftWaypoint[] {
    let straightRoute = route;
    let previousCost = getRouteCost(startHeading, route);
    for (let pass = 0; pass < MAX_PASS_COUNT; pass++) {
        const points = samplePoints(straightRoute);
        const lastLeg = findStraightLegs(points, startHeading, goalHeading, previousCost - MIN_IMPROVEMENT, space);
        if (!lastLeg) break;
        previousCost = lastLeg.cost;

        const legs: Leg[] = [];
        for (let leg: Leg | null = lastLeg; leg; leg = leg.previousLeg) legs.unshift(leg);
        // 되짚어 물러날 때도 같은 자세를 거치도록, 도착한 자세와 돌고 난 자세를 모두 남깁니다.
        straightRoute = [
            { ...points[0], heading: legs[0].heading },
            ...legs.flatMap(({ toIndex, heading }, index) => {
                const nextHeading = legs[index + 1]?.heading ?? goalHeading ?? heading;
                return [
                    { ...points[toIndex], heading },
                    { ...points[toIndex], heading: nextHeading },
                ];
            }),
        ];
    }
    return straightRoute;
}
