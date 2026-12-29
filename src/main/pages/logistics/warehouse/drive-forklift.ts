import {
    DOOR_WIDTHS,
    FORKLIFTS,
    getApronArea,
    getDoorsOfKind,
    getDoorwayArea,
    getRackArea,
    isFacingAlongDepth,
    WALL_THICKNESS,
    type Facing,
    type FloorArea,
    type Forklift,
    type WarehousePlan,
} from './warehouse';

export type DriveDirection = 'forward' | 'backward' | 'left' | 'right';

/** 차체 가운데의 위치와 방향입니다. heading이 0이면 뒤쪽 벽을 보고, 커질수록 왼쪽으로 돕니다. */
export interface ForkliftPose {
    x: number;
    z: number;
    heading: number;
    /** 바닥에서 포크까지의 높이(cm)입니다. */
    forkHeight: number;
}

interface Point {
    x: number;
    z: number;
}

export const FORK_LENGTH = 110;

const DRIVE_SPEED = 350;
const TURN_SPEED = Math.PI * 0.55;
// 화면이 잠시 멈췄다 돌아와도 랙이나 벽을 건너뛰지 않게 한 번에 움직이는 시간을 제한합니다.
const MAX_STEP_SECONDS = 0.05;
const PARKING_GAP = 10;
const CARRIED_PALLET_WIDTH = 108;
const PICKER_RADIUS = 25;
/** 지게차는 피커에게 이보다 가까이 다가가지 않습니다. */
const PICKER_SAFETY_GAP = 50;

/** 문을 등지거나 랙의 앞면을 마주 보는 방향입니다. */
export const INWARD_HEADINGS: Record<Facing, number> = {
    south: 0,
    west: -Math.PI / 2,
    north: Math.PI,
    east: Math.PI / 2,
};

export const getChassisLength = ({ bodyLength }: Forklift) => bodyLength - FORK_LENGTH;

export const getForward = (heading: number): Point => ({ x: -Math.sin(heading), z: -Math.cos(heading) });

export function getCorners(
    { x, z, heading }: Pick<ForkliftPose, 'x' | 'z' | 'heading'>,
    bodyWidth: number,
    front: number,
    rear: number,
): Point[] {
    const forward = getForward(heading);
    const right = { x: -forward.z, z: forward.x };
    return [
        [front, -1],
        [front, 1],
        [-rear, 1],
        [-rear, -1],
    ].map(([along, side]) => ({
        x: x + forward.x * along + (right.x * side * bodyWidth) / 2,
        z: z + forward.z * along + (right.z * side * bodyWidth) / 2,
    }));
}

const getAreaCorners = ({ x, z, width, depth }: FloorArea): Point[] => [
    { x, z },
    { x: x + width, z },
    { x: x + width, z: z + depth },
    { x, z: z + depth },
];

export const isInsideAny = (point: Point, areas: FloorArea[]) =>
    areas.some(
        ({ x, z, width, depth }) => point.x >= x && point.x <= x + width && point.z >= z && point.z <= z + depth,
    );

/** 두 사각형을 나누는 축이 하나라도 있으면 닿지 않은 것입니다. */
export function isTouching(corners: Point[], area: FloorArea, heading: number) {
    const areaCorners = getAreaCorners(area);
    const forward = getForward(heading);
    const axes = [{ x: 1, z: 0 }, { x: 0, z: 1 }, forward, { x: -forward.z, z: forward.x }];
    return axes.every((axis) => {
        const project = (point: Point) => point.x * axis.x + point.z * axis.z;
        const projections = corners.map(project);
        const areaProjections = areaCorners.map(project);
        return (
            Math.max(...projections) > Math.min(...areaProjections) &&
            Math.max(...areaProjections) > Math.min(...projections)
        );
    });
}

/** 지게차 문 자리만 비워 둔 네 벽입니다. 피커 문은 좁아서 지게차에게는 벽과 같습니다. */
function createWallAreas({ size, doors }: WarehousePlan): FloorArea[] {
    const forkliftDoors = getDoorsOfKind({ doors }, 'forklift');
    const walls: Facing[] = ['south', 'west', 'north', 'east'];
    return walls.flatMap((wall) => {
        const isAlongWidth = isFacingAlongDepth(wall);
        const wallLength = isAlongWidth ? size.width : size.depth;
        const line = getDoorwayArea({ id: 0, kind: 'forklift', wall, offset: 0 }, size);
        const offsets = forkliftDoors
            .filter((door) => door.wall === wall)
            .map(({ offset }) => offset)
            .sort((a, b) => a - b);
        const starts = [-WALL_THICKNESS, ...offsets.map((offset) => offset + DOOR_WIDTHS.forklift)];
        const ends = [...offsets, wallLength + WALL_THICKNESS];
        return starts.map((start, wallIndex) =>
            isAlongWidth
                ? { ...line, x: start, width: ends[wallIndex] - start }
                : { ...line, z: start, depth: ends[wallIndex] - start },
        );
    });
}

export function createDrivingSpace(plan: WarehousePlan) {
    return {
        forklift: FORKLIFTS[plan.forkliftKind],
        isCarrying: plan.carriedPallet !== null,
        rackAreas: plan.racks.map(getRackArea),
        blockedAreas: [...createWallAreas(plan), ...plan.obstacles],
        floorAreas: [
            { x: 0, z: 0, width: plan.size.width, depth: plan.size.depth },
            ...getDoorsOfKind(plan, 'forklift').map((door) => getApronArea(door, plan.size)),
        ],
    };
}

export type DrivingSpace = ReturnType<typeof createDrivingSpace>;

export function canStandAt(pose: ForkliftPose, { forklift, rackAreas, blockedAreas, floorAreas }: DrivingSpace) {
    const halfLength = getChassisLength(forklift) / 2;
    // 포크는 팔레트 밑으로 들어가야 하므로 랙에는 차체만, 벽과 장애물에는 포크까지 부딪힙니다.
    const chassisCorners = getCorners(pose, forklift.bodyWidth, halfLength, halfLength);
    const bodyCorners = getCorners(pose, forklift.bodyWidth, halfLength + FORK_LENGTH, halfLength);
    return (
        bodyCorners.every((corner) => isInsideAny(corner, floorAreas)) &&
        !blockedAreas.some((area) => isTouching(bodyCorners, area, pose.heading)) &&
        !rackAreas.some((area) => isTouching(chassisCorners, area, pose.heading))
    );
}

/** 첫 번째 지게차 문 바로 안쪽에서 창고를 바라보고 섭니다. */
export function getParkedPose({ doors, size, forkliftKind }: WarehousePlan): ForkliftPose {
    const [door] = getDoorsOfKind({ doors }, 'forklift');
    const doorway = getDoorwayArea(door, size);
    const heading = INWARD_HEADINGS[door.wall];
    const forward = getForward(heading);
    const distance = WALL_THICKNESS / 2 + PARKING_GAP + getChassisLength(FORKLIFTS[forkliftKind]) / 2;
    return {
        x: doorway.x + doorway.width / 2 + forward.x * distance,
        z: doorway.z + doorway.depth / 2 + forward.z * distance,
        heading,
        forkHeight: 0,
    };
}

/** 싣고 있는 팔레트는 다른 팔레트나 기둥을 뚫고 랙 안으로 들어갈 수 없습니다. */
function isLoadTouchingRack(pose: ForkliftPose, { forklift, isCarrying, rackAreas }: DrivingSpace) {
    if (!isCarrying) return false;
    const chassisFront = getChassisLength(forklift) / 2;
    const loadCorners = getCorners(pose, CARRIED_PALLET_WIDTH, chassisFront + FORK_LENGTH, -chassisFront);
    return rackAreas.some((area) => isTouching(loadCorners, area, pose.heading));
}

/** 피커의 몸과 지게차(포크와 실은 팔레트까지) 사이의 간격입니다. 겹치면 음수입니다. */
export function getForkliftGap(picker: Point, { x, z, heading }: ForkliftPose, forklift: Forklift) {
    const forward = getForward(heading);
    const offsetX = picker.x - x;
    const offsetZ = picker.z - z;
    const along = offsetX * forward.x + offsetZ * forward.z;
    const side = Math.abs(offsetZ * forward.x - offsetX * forward.z);
    const halfLength = getChassisLength(forklift) / 2;
    const alongGap = Math.max(along - halfLength - FORK_LENGTH, -halfLength - along);
    const sideGap = side - Math.max(forklift.bodyWidth, CARRIED_PALLET_WIDTH) / 2;
    const outsideDistance = Math.hypot(Math.max(0, alongGap), Math.max(0, sideGap));
    return outsideDistance + Math.min(0, Math.max(alongGap, sideGap)) - PICKER_RADIUS;
}

/** 이미 가까이 있는 피커에게서 멀어지는 움직임은 막지 않습니다. */
export const isApproachingPicker = (
    nextPose: ForkliftPose,
    currentPose: ForkliftPose,
    pickers: Point[],
    forklift: Forklift,
) =>
    pickers.some((picker) => {
        const nextGap = getForkliftGap(picker, nextPose, forklift);
        return nextGap < PICKER_SAFETY_GAP && nextGap < getForkliftGap(picker, currentPose, forklift);
    });

export function driveForklift(
    pose: ForkliftPose,
    directions: DriveDirection[],
    elapsedSeconds: number,
    space: DrivingSpace,
    pickers: Point[],
): ForkliftPose {
    const stepSeconds = Math.min(elapsedSeconds, MAX_STEP_SECONDS);
    const turn = Number(directions.includes('left')) - Number(directions.includes('right'));
    const throttle = Number(directions.includes('forward')) - Number(directions.includes('backward'));

    const turnedPose = { ...pose, heading: pose.heading + turn * TURN_SPEED * stepSeconds };
    const canTurn =
        turn !== 0 &&
        canStandAt(turnedPose, space) &&
        !isLoadTouchingRack(turnedPose, space) &&
        !isApproachingPicker(turnedPose, pose, pickers, space.forklift);
    const startPose = canTurn ? turnedPose : pose;
    if (throttle === 0) return startPose;

    // 방금 랙에서 빼낸 팔레트는 아직 랙 안에 있으므로, 뒤로 물러나는 것만 허용합니다.
    const isBackingOut = throttle < 0 && isLoadTouchingRack(startPose, space);
    const forward = getForward(startPose.heading);
    const distance = throttle * DRIVE_SPEED * stepSeconds;
    const nextX = startPose.x + forward.x * distance;
    const nextZ = startPose.z + forward.z * distance;
    // 비스듬히 부딪히면 멈추지 않고 벽이나 랙을 따라 미끄러집니다.
    const candidatePoses = [
        { ...startPose, x: nextX, z: nextZ },
        { ...startPose, x: nextX },
        { ...startPose, z: nextZ },
    ];
    return (
        candidatePoses.find(
            (candidatePose) =>
                canStandAt(candidatePose, space) &&
                (isBackingOut || !isLoadTouchingRack(candidatePose, space)) &&
                !isApproachingPicker(candidatePose, startPose, pickers, space.forklift),
        ) ?? startPose
    );
}
