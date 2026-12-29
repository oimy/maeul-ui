import {
    FORK_LENGTH,
    getChassisLength,
    getCorners,
    getForward,
    isInsideAny,
    isTouching,
    type DrivingSpace,
    type ForkliftPose,
} from './drive-forklift';
import type { FloorArea, Forklift } from './warehouse';

export type ForkliftWaypoint = Pick<ForkliftPose, 'x' | 'z' | 'heading'>;

const CARRIED_PALLET_WIDTH = 108;
const TURN_SAMPLE_ANGLE = Math.PI / 40;
const CORNER_SAMPLE_ANGLE = Math.PI / 120;
const TURN_MARGIN = 1;
/** 계산 오차로 벽이나 랙에 닿은 것으로 보이지 않게 두는 틈입니다. */
const BODY_MARGIN = 1;
/** 벽에 딱 붙어 가는 길이 소수점 오차로 막힌 것으로 보이지 않게 뺍니다. */
const ROUNDING_TOLERANCE = 0.01;
const FLOOR_SAMPLE_DISTANCE = 100;

/** 싣고 있지 않아도 포크 위까지 막힌 것으로 보아, 갈 때와 돌아올 때 같은 길을 쓸 수 있게 합니다. */
export const getFootprint = (forklift: Forklift) => ({
    front: getChassisLength(forklift) / 2 + FORK_LENGTH + BODY_MARGIN,
    rear: getChassisLength(forklift) / 2 + BODY_MARGIN,
    halfWidth: Math.max(forklift.bodyWidth, CARRIED_PALLET_WIDTH) / 2 + BODY_MARGIN,
});

export const getAngleBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

const isStrictlyInside = ({ x, z }: { x: number; z: number }, area: FloorArea) =>
    x > area.x && x < area.x + area.width && z > area.z && z < area.z + area.depth;

/**
 * 제자리에서 도는 동안 어디에도 닿지 않는지 잘게 나누어 확인합니다.
 * 길을 찾는 동안 수천 번 부르므로, 서로의 모서리가 상대 안에 들어가는지만 봅니다.
 */
export function canTurnAt(
    { x, z, heading }: ForkliftWaypoint,
    nextHeading: number,
    { forklift, rackAreas, blockedAreas, floorAreas }: DrivingSpace,
) {
    const { front, rear, halfWidth } = getFootprint(forklift);
    const radius = Math.hypot(front, halfWidth) + TURN_MARGIN * 2;
    const isNearby = (area: FloorArea) =>
        x > area.x - radius &&
        x < area.x + area.width + radius &&
        z > area.z - radius &&
        z < area.z + area.depth + radius;
    const nearbyAreas = [...rackAreas.filter(isNearby), ...blockedAreas.filter(isNearby)];
    const isOnOpenFloor = [-radius, radius].every((offsetX) =>
        [-radius, radius].every((offsetZ) => isInsideAny({ x: x + offsetX, z: z + offsetZ }, floorAreas)),
    );
    if (nearbyAreas.length === 0 && isOnOpenFloor) return true;

    const angle = getAngleBetween(heading, nextHeading);
    const canPoseAt = (
        sampleAngle: number,
        isSafeAt: (forward: { x: number; z: number }, margin: number) => boolean,
    ) => {
        const sampleCount = Math.max(1, Math.ceil(Math.abs(angle) / sampleAngle));
        for (let sample = 0; sample <= sampleCount; sample++) {
            // 처음과 끝은 벽에 바짝 붙어 있을 수도 있어 여유를 두지 않습니다.
            const margin = sample === 0 || sample === sampleCount ? 0 : TURN_MARGIN;
            if (!isSafeAt(getForward(heading + (angle * sample) / sampleCount), margin)) return false;
        }
        return true;
    };

    // 물체의 뾰족한 모서리는 차체 옆면을 순식간에 파고들어, 더 촘촘히 확인합니다.
    const nearbyCorners = nearbyAreas
        .flatMap((area) => [
            { x: area.x - x, z: area.z - z },
            { x: area.x + area.width - x, z: area.z - z },
            { x: area.x - x, z: area.z + area.depth - z },
            { x: area.x + area.width - x, z: area.z + area.depth - z },
        ])
        .filter((corner) => corner.x * corner.x + corner.z * corner.z < radius * radius);
    const isClearOfCorners =
        nearbyCorners.length === 0 ||
        canPoseAt(CORNER_SAMPLE_ANGLE, (forward, margin) =>
            nearbyCorners.every((corner) => {
                const along = corner.x * forward.x + corner.z * forward.z;
                const side = Math.abs(corner.z * forward.x - corner.x * forward.z);
                return along >= front + margin || along <= -rear - margin || side >= halfWidth + margin;
            }),
        );
    if (!isClearOfCorners) return false;

    return canPoseAt(TURN_SAMPLE_ANGLE, (forward, margin) => {
        for (const along of [front + margin, -rear - margin]) {
            for (const side of [halfWidth + margin, -halfWidth - margin]) {
                const corner = {
                    x: x + forward.x * along - forward.z * side,
                    z: z + forward.z * along + forward.x * side,
                };
                if (!isInsideAny(corner, floorAreas)) return false;
                if (nearbyAreas.some((area) => isStrictlyInside(corner, area))) return false;
            }
        }
        return true;
    });
}

/** 차체가 곧게 가면서 쓸고 지나가는 자리 전체가 비어 있는지 확인합니다. heading은 가는 방향이거나 그 반대입니다. */
export function canDriveStraight(
    from: ForkliftWaypoint,
    to: { x: number; z: number },
    { forklift, rackAreas, blockedAreas, floorAreas }: DrivingSpace,
) {
    const { front, rear, halfWidth } = getFootprint(forklift);
    const width = (halfWidth - ROUNDING_TOLERANCE) * 2;
    const forward = getForward(from.heading);
    const travel = (to.x - from.x) * forward.x + (to.z - from.z) * forward.z;
    const sweptCorners = getCorners(
        from,
        width,
        front - ROUNDING_TOLERANCE + Math.max(0, travel),
        rear - ROUNDING_TOLERANCE + Math.max(0, -travel),
    );
    const minX = Math.min(...sweptCorners.map(({ x }) => x));
    const maxX = Math.max(...sweptCorners.map(({ x }) => x));
    const minZ = Math.min(...sweptCorners.map(({ z }) => z));
    const maxZ = Math.max(...sweptCorners.map(({ z }) => z));
    const isHitting = (area: FloorArea) =>
        area.x < maxX &&
        area.x + area.width > minX &&
        area.z < maxZ &&
        area.z + area.depth > minZ &&
        isTouching(sweptCorners, area, from.heading);
    if (rackAreas.some(isHitting) || blockedAreas.some(isHitting)) return false;

    const sampleCount = Math.max(1, Math.ceil(Math.abs(travel) / FLOOR_SAMPLE_DISTANCE));
    return Array.from({ length: sampleCount + 1 }, (_, sample) => (travel * sample) / sampleCount).every((distance) =>
        getCorners(
            { ...from, x: from.x + forward.x * distance, z: from.z + forward.z * distance },
            width,
            front - ROUNDING_TOLERANCE,
            rear - ROUNDING_TOLERANCE,
        ).every((corner) => isInsideAny(corner, floorAreas)),
    );
}
