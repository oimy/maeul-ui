import { getForkliftGap, getForward, INWARD_HEADINGS, type ForkliftPose } from './drive-forklift';
import type { Pallet } from './pallet';
import { listAvailableProducts, LAST_MINUTE, listDueTasks, type PickerTask } from './work-schedule';
import {
    findNearestWalkablePoint,
    findRoute,
    getRegion,
    isWalkable,
    type FloorPoint,
    type NavigationGrid,
} from './picker-navigation';
import {
    FORKLIFTS,
    getDoorsOfKind,
    getDoorwayArea,
    getSlotCenter,
    RACK_DEPTH,
    type Door,
    type Rack,
    type WarehousePlan,
} from './warehouse';

interface PickingTarget {
    taskId: number;
    palletId: number;
    rackId: number;
}

/** away는 할 일이 없어 창고를 떠난 것입니다. entering은 문밖에서 안으로, leaving은 물건을 들고 문밖으로 나가는 중입니다. shipping은 문밖에서 물건을 내려놓습니다. */
type PickerPhase =
    'away' | 'entering' | 'idle' | 'walkingToPallet' | 'picking' | 'walkingToDoor' | 'leaving' | 'shipping';

/** 매 프레임 바뀌므로 React 상태가 아니라 ref에 두고 직접 고칩니다. 길이의 단위는 cm입니다. */
export interface Picker extends FloorPoint {
    id: number;
    heading: number;
    phase: PickerPhase;
    doorId: number;
    target: PickingTarget | null;
    /** null이면 길을 다시 찾아야 합니다. */
    route: FloorPoint[] | null;
    waitSeconds: number;
    stuckSeconds: number;
    replanSeconds: number;
    carriedQuantity: number;
    isWalking: boolean;
    walkSpeed: number;
}

export interface PickerWorld {
    plan: WarehousePlan;
    /** 창고 시계의 시각입니다. */
    minute: number;
    grid: NavigationGrid;
    forkliftPose: ForkliftPose | null;
    isForkliftMoving: boolean;
    /** 앞서 한 일이 설계에 반영되기 전에는, 같은 물건을 두 번 꺼내지 않도록 기다립니다. */
    canTakeItems: boolean;
}

export type PickerEvent =
    | { kind: 'take'; taskId: number; palletId: number; quantity: number }
    | { kind: 'ship'; quantity: number }
    /** 창고 어디에도 그 물건이 없고 들어올 예정도 없어 계획을 포기합니다. */
    | { kind: 'giveUp'; taskId: number };

// 계획을 만들 때 제안하는 개수는 이 평균과 표준편차의 정규분포를 따릅니다.
export const DESIRED_QUANTITY = { mean: 6, deviation: 2 };

const WALK_SPEED = 130;
const ESCAPE_SPEED = 230;
/** 걷기 시작하거나 멈출 때 초당 바뀌는 속도입니다. */
const WALK_ACCELERATION = 320;
const MIN_WALK_SPEED = 15;
const TURN_RATE = 9;
const PICKING_SECONDS = 1.7;
const SHIPPING_SECONDS = 1.5;
/** 몸을 굽혀 물건을 집거나 내려놓은 뒤, 다시 일어서는 데 남겨 두는 시간입니다. */
const RISING_SECONDS = 0.7;
const SAMPLE_TASK_INTERVAL = 60;
const RETRY_SECONDS = 1;
const ENTRANCE_RETRY_SECONDS = 0.3;
const REPLAN_SECONDS = 0.5;
/** 피커 한 명이 한 번에 들고 나를 수 있는 개수입니다. 더 많으면 여러 번 오갑니다. */
const MAX_CARRIED_QUANTITY = 12;
/** 문 앞에서 앞사람과 겹쳐 보이지 않게 두는 거리입니다. */
const ENTRANCE_SPACING = 90;
const GIVE_UP_SECONDS = 6;
const STANDING_DISTANCE = 50;
const DOOR_INSIDE_DISTANCE = 60;
const DOOR_OUTSIDE_DISTANCE = 130;
/** 피커가 지게차와 벌리려는 간격입니다. 멈춘 지게차 옆은 통로가 막히지 않도록 가까이 지나갑니다. */
const PARKED_FORKLIFT_GAP = 35;
const MOVING_FORKLIFT_GAP = 200;
const RESETTLED_FORKLIFT_GAP = 50;
const ESCAPE_DIRECTION_COUNT = 16;
const STOPPING_PHASES: PickerPhase[] = ['idle', 'walkingToPallet', 'leaving'];

/** 사다리나 장비 없이 손이 닿는 1단의 물건만 꺼낼 수 있습니다. */
export const isPickable = ({ level, quantity }: Pallet) => level === 0 && quantity > 0;

export const isBending = ({ phase, waitSeconds, carriedQuantity }: Picker) =>
    waitSeconds > RISING_SECONDS && (phase === 'picking' || (phase === 'shipping' && carriedQuantity > 0));

export const isHoldingParcel = ({ phase, waitSeconds, carriedQuantity }: Picker) =>
    carriedQuantity > 0 || (phase === 'picking' && waitSeconds <= RISING_SECONDS);

/** 평균 주변의 값이 가장 자주 나오는 정규분포 난수입니다(Box–Muller 변환). */
function createGaussian(mean: number, deviation: number) {
    const radius = Math.sqrt(-2 * Math.log(1 - Math.random()));
    return mean + deviation * radius * Math.cos(2 * Math.PI * Math.random());
}

export const createDesiredQuantity = () =>
    Math.max(1, Math.round(createGaussian(DESIRED_QUANTITY.mean, DESIRED_QUANTITY.deviation)));

/** 문의 한가운데에서 안쪽(양수)이나 바깥쪽(음수)으로 떨어진 지점입니다. */
function getPointAtDoor(door: Door, plan: WarehousePlan, distance: number): FloorPoint {
    const { x, z, width, depth } = getDoorwayArea(door, plan.size);
    const inward = getForward(INWARD_HEADINGS[door.wall]);
    return { x: x + width / 2 + inward.x * distance, z: z + depth / 2 + inward.z * distance };
}

/** 가져갈 물건이 생길 때까지 창고 밖에 있습니다. */
export function createPicker(id: number, plan: WarehousePlan): Picker {
    const doors = getDoorsOfKind(plan, 'picker');
    const door = doors[(id - 1) % doors.length];
    return {
        ...getPointAtDoor(door, plan, -DOOR_OUTSIDE_DISTANCE),
        id,
        heading: INWARD_HEADINGS[door.wall],
        phase: 'away',
        doorId: door.id,
        target: null,
        route: null,
        waitSeconds: 0,
        stuckSeconds: 0,
        replanSeconds: 0,
        carriedQuantity: 0,
        isWalking: false,
        walkSpeed: 0,
    };
}

const findPickerDoor = (picker: Picker, plan: WarehousePlan) => {
    const doors = getDoorsOfKind(plan, 'picker');
    return doors.find(({ id }) => id === picker.doorId) ?? doors[0];
};

/** 랙이나 문이 바뀌면 길을 다시 찾고, 더는 서 있을 수 없는 자리의 피커를 옮깁니다. */
export function resettlePicker(picker: Picker, world: PickerWorld) {
    const { plan, grid } = world;
    const door = findPickerDoor(picker, plan);
    const outside = getPointAtDoor(door, plan, -DOOR_OUTSIDE_DISTANCE);
    const inside = getPointAtDoor(door, plan, DOOR_INSIDE_DISTANCE);
    picker.route = null;
    picker.replanSeconds = 0;
    picker.doorId = door.id;

    const isAtDoor =
        picker.phase === 'away' ||
        picker.phase === 'entering' ||
        picker.phase === 'leaving' ||
        picker.phase === 'shipping';
    if (isAtDoor) {
        // 문을 옮겼으면 새 문밖으로 옮깁니다.
        const detour =
            Math.hypot(picker.x - outside.x, picker.z - outside.z) +
            Math.hypot(picker.x - inside.x, picker.z - inside.z) -
            (DOOR_OUTSIDE_DISTANCE + DOOR_INSIDE_DISTANCE);
        if (detour > 1) Object.assign(picker, outside);
        return;
    }

    Object.assign(picker, findNearestWalkablePoint(grid, picker));
    // 랙에 둘러싸여 나갈 수 없거나, 자리를 옮긴 지게차와 너무 가까우면 문밖에서 다시 시작합니다.
    const isEnclosed = getRegion(grid, picker) !== getRegion(grid, inside);
    if (isEnclosed || getGap(picker, world) < RESETTLED_FORKLIFT_GAP) {
        Object.assign(picker, outside);
        startPhase(picker, 'leaving');
    }
}

function getStandingPoint(rack: Rack, slot: number): FloorPoint {
    const center = getSlotCenter(rack, slot);
    const inward = getForward(INWARD_HEADINGS[rack.facing]);
    const distance = RACK_DEPTH / 2 + STANDING_DISTANCE;
    return { x: center.x - inward.x * distance, z: center.z - inward.z * distance };
}

function findTargetPallet({ target }: Picker, { racks }: WarehousePlan): { rack: Rack; pallet: Pallet } | null {
    const rack = racks.find(({ id }) => id === target?.rackId);
    const pallet = rack?.pallets.find(({ id }) => id === target?.palletId);
    return rack && pallet && isPickable(pallet) ? { rack, pallet } : null;
}

const isProductPickable = ({ racks }: WarehousePlan, productName: string) =>
    racks.some(({ pallets }) => pallets.some((pallet) => isPickable(pallet) && pallet.productName === productName));

export type PickerTaskStatus = 'scheduled' | 'working' | 'waitingForProduct';

export const getPickerTaskStatus = (task: PickerTask, plan: WarehousePlan, minute: number): PickerTaskStatus => {
    if (task.startMinute > minute) return 'scheduled';
    return isProductPickable(plan, task.productName) ? 'working' : 'waitingForProduct';
};

const listPickerTasks = ({ id }: Picker, { plan, minute }: PickerWorld) =>
    listDueTasks(plan.pickerTasks, minute).filter(({ pickerId }) => pickerId === id);

/** 시각이 된 계획에서, `from`부터 걸어갈 수 있는 1단 팔레트 가운데 하나를 고릅니다. */
function chooseTarget(picker: Picker, from: FloorPoint, world: PickerWorld): PickingTarget | null {
    const { plan, grid } = world;
    const region = getRegion(grid, from);
    for (const { id: taskId, productName } of listPickerTasks(picker, world)) {
        const candidates = plan.racks.flatMap((rack) =>
            rack.pallets
                .filter((pallet) => pallet.productName === productName && isPickable(pallet))
                .map((pallet) => ({ rack, pallet })),
        );
        while (candidates.length > 0) {
            const [{ rack, pallet }] = candidates.splice(Math.floor(Math.random() * candidates.length), 1);
            if (getRegion(grid, getStandingPoint(rack, pallet.slot)) !== region) continue;
            return { taskId, palletId: pallet.id, rackId: rack.id };
        }
    }
    return null;
}

function findHopelessTask(picker: Picker, world: PickerWorld) {
    const tasks = listPickerTasks(picker, world);
    if (tasks.length === 0) return null;
    const productNames = new Set(listAvailableProducts(world.plan).map(({ productName }) => productName));
    return tasks.find(({ productName }) => !productNames.has(productName)) ?? null;
}

const getGap = (point: FloorPoint, { forkliftPose, plan }: PickerWorld) =>
    forkliftPose ? getForkliftGap(point, forkliftPose, FORKLIFTS[plan.forkliftKind]) : Infinity;

const getComfortableGap = ({ isForkliftMoving }: PickerWorld) =>
    isForkliftMoving ? MOVING_FORKLIFT_GAP : PARKED_FORKLIFT_GAP;

function turnToward(picker: Picker, heading: number, seconds: number) {
    const angle = Math.atan2(Math.sin(heading - picker.heading), Math.cos(heading - picker.heading));
    picker.heading += angle * Math.min(1, TURN_RATE * seconds);
}

/** 지게차가 너무 가까우면 하던 일을 멈추고 가장 멀어지는 쪽으로 물러납니다. */
function escapeForklift(picker: Picker, world: PickerWorld, seconds: number) {
    const currentGap = getGap(picker, world);
    if (currentGap >= getComfortableGap(world) - 20 || !isWalkable(world.grid, picker)) return false;

    let safestPoint: FloorPoint | null = null;
    let widestGap = currentGap;
    for (let index = 0; index < ESCAPE_DIRECTION_COUNT; index++) {
        const angle = (index / ESCAPE_DIRECTION_COUNT) * Math.PI * 2;
        const point = {
            x: picker.x + Math.cos(angle) * ESCAPE_SPEED * seconds,
            z: picker.z + Math.sin(angle) * ESCAPE_SPEED * seconds,
        };
        const gap = getGap(point, world);
        if (gap > widestGap && isWalkable(world.grid, point)) {
            safestPoint = point;
            widestGap = gap;
        }
    }
    if (safestPoint) {
        turnToward(picker, Math.atan2(picker.x - safestPoint.x, picker.z - safestPoint.z), seconds);
        Object.assign(picker, safestPoint);
        picker.isWalking = true;
        picker.walkSpeed = WALK_SPEED;
    }
    picker.route = null;
    return true;
}

/** 길을 따라 걷습니다. 다 왔으면 true입니다. 지게차에 가까워지는 걸음은 내딛지 않습니다. */
function followRoute(picker: Picker, world: PickerWorld, seconds: number) {
    const [nextPoint] = picker.route ?? [];
    if (!nextPoint) return picker.route !== null;

    const distance = Math.hypot(nextPoint.x - picker.x, nextPoint.z - picker.z);
    const nextHeading = distance > 1 ? Math.atan2(picker.x - nextPoint.x, picker.z - nextPoint.z) : picker.heading;
    // 방향을 크게 틀 때는 천천히 걷고, 서야 하는 곳에서는 미리 속도를 줄입니다.
    const turningSpeed = WALK_SPEED * Math.max(0.2, Math.cos(nextHeading - picker.heading));
    const isStoppingNext = picker.route?.length === 1 && STOPPING_PHASES.includes(picker.phase);
    const stoppingSpeed = isStoppingNext ? Math.sqrt(2 * WALK_ACCELERATION * distance) + MIN_WALK_SPEED : Infinity;
    const walkSpeed = Math.min(picker.walkSpeed + WALK_ACCELERATION * seconds, turningSpeed, stoppingSpeed);
    const step = Math.min(distance, walkSpeed * seconds);
    const ratio = distance === 0 ? 1 : step / distance;
    const point = {
        x: picker.x + (nextPoint.x - picker.x) * ratio,
        z: picker.z + (nextPoint.z - picker.z) * ratio,
    };
    const nextGap = getGap(point, world);
    if (nextGap < getComfortableGap(world) && nextGap < getGap(picker, world)) {
        picker.stuckSeconds += seconds;
        if (picker.replanSeconds <= 0 && isWalkable(world.grid, picker)) picker.route = null;
        return false;
    }

    turnToward(picker, nextHeading, seconds);
    picker.walkSpeed = walkSpeed;
    Object.assign(picker, point);
    picker.isWalking = true;
    picker.stuckSeconds = 0;
    if (step === distance) picker.route = picker.route?.slice(1) ?? null;
    return picker.route?.length === 0;
}

/** 지게차를 돌아가는 길로 목적지까지 걷습니다. 다 왔으면 true입니다. */
function walkTo(picker: Picker, destination: FloorPoint, world: PickerWorld, seconds: number) {
    if (!picker.route) {
        if (picker.replanSeconds > 0) {
            picker.stuckSeconds += seconds;
            return false;
        }
        picker.replanSeconds = REPLAN_SECONDS;
        const avoidedGap = Math.min(getComfortableGap(world) + 15, getGap(picker, world) - 5);
        picker.route = findRoute(world.grid, picker, destination, (point) => getGap(point, world) < avoidedGap);
        if (!picker.route) return false;
    }
    return followRoute(picker, world, seconds);
}

function startPhase(picker: Picker, phase: PickerPhase, waitSeconds = 0) {
    picker.phase = phase;
    picker.waitSeconds = waitSeconds;
    picker.route = null;
    picker.stuckSeconds = 0;
    picker.replanSeconds = 0;
}

function stepPicker(picker: Picker, pickers: Picker[], world: PickerWorld, seconds: number): PickerEvent | null {
    const { plan } = world;
    const door = findPickerDoor(picker, plan);
    picker.isWalking = false;
    picker.waitSeconds -= seconds;
    picker.replanSeconds -= seconds;

    switch (picker.phase) {
        case 'away': {
            if (picker.waitSeconds > 0) return null;
            picker.waitSeconds = RETRY_SECONDS;
            const hopelessTask = world.canTakeItems ? findHopelessTask(picker, world) : null;
            if (hopelessTask) return { kind: 'giveUp', taskId: hopelessTask.id };

            const outside = getPointAtDoor(door, plan, -DOOR_OUTSIDE_DISTANCE);
            const isEntranceBusy = pickers.some(
                (otherPicker) =>
                    otherPicker.phase !== 'away' &&
                    Math.hypot(otherPicker.x - outside.x, otherPicker.z - outside.z) < ENTRANCE_SPACING,
            );
            if (isEntranceBusy) {
                picker.waitSeconds = ENTRANCE_RETRY_SECONDS;
                return null;
            }
            if (!chooseTarget(picker, getPointAtDoor(door, plan, DOOR_INSIDE_DISTANCE), world)) return null;
            Object.assign(picker, outside, { heading: INWARD_HEADINGS[door.wall] });
            startPhase(picker, 'entering');
            return null;
        }

        case 'entering':
            picker.route ??= [getPointAtDoor(door, plan, DOOR_INSIDE_DISTANCE)];
            if (followRoute(picker, world, seconds)) startPhase(picker, 'idle');
            // 지게차가 문 앞을 막고 있으면 도로 나가서 길을 비켜 줍니다.
            else if (picker.stuckSeconds > GIVE_UP_SECONDS) startPhase(picker, 'leaving');
            return null;

        case 'idle':
            if (escapeForklift(picker, world, seconds) || picker.waitSeconds > 0) return null;
            picker.target = chooseTarget(picker, picker, world);
            // 가져갈 물건이 더 없으면 문으로 나갑니다.
            startPhase(picker, picker.target ? 'walkingToPallet' : 'walkingToDoor');
            return null;

        case 'walkingToPallet': {
            if (escapeForklift(picker, world, seconds)) return null;
            const found = findTargetPallet(picker, plan);
            // 지게차가 팔레트를 가져갔거나 길을 오래 막고 있으면 다른 팔레트를 고릅니다.
            if (!found || picker.stuckSeconds > GIVE_UP_SECONDS) {
                startPhase(picker, 'idle', RETRY_SECONDS);
                return null;
            }
            if (walkTo(picker, getStandingPoint(found.rack, found.pallet.slot), world, seconds)) {
                startPhase(picker, 'picking', PICKING_SECONDS);
            }
            return null;
        }

        case 'picking': {
            if (escapeForklift(picker, world, seconds)) {
                startPhase(picker, 'walkingToPallet');
                return null;
            }
            const found = findTargetPallet(picker, plan);
            const task = plan.pickerTasks.find(({ id }) => id === picker.target?.taskId);
            if (!found || !task) {
                startPhase(picker, 'idle');
                return null;
            }
            turnToward(picker, INWARD_HEADINGS[found.rack.facing], seconds);
            if (picker.waitSeconds > 0 || !world.canTakeItems) return null;
            picker.carriedQuantity = Math.min(task.quantity, MAX_CARRIED_QUANTITY, found.pallet.quantity);
            picker.target = null;
            startPhase(picker, 'walkingToDoor');
            return { kind: 'take', taskId: task.id, palletId: found.pallet.id, quantity: picker.carriedQuantity };
        }

        case 'walkingToDoor':
            if (escapeForklift(picker, world, seconds)) return null;
            if (walkTo(picker, getPointAtDoor(door, plan, DOOR_INSIDE_DISTANCE), world, seconds)) {
                startPhase(picker, 'leaving');
            }
            return null;

        case 'leaving':
            picker.route ??= [getPointAtDoor(door, plan, -DOOR_OUTSIDE_DISTANCE)];
            if (followRoute(picker, world, seconds)) {
                if (picker.carriedQuantity > 0) startPhase(picker, 'shipping', SHIPPING_SECONDS);
                else startPhase(picker, 'away');
            }
            return null;

        case 'shipping': {
            if (picker.waitSeconds <= 0) startPhase(picker, 'away');
            if (picker.carriedQuantity === 0 || picker.waitSeconds > RISING_SECONDS) return null;
            const quantity = picker.carriedQuantity;
            picker.carriedQuantity = 0;
            return { kind: 'ship', quantity };
        }
    }
}

/** 피커마다 정규분포로 정한 개수만큼, 꺼낼 수 있는 물건을 가져가는 계획을 두 번씩 만듭니다. */
export function createSamplePickerTasks(plan: WarehousePlan, minute: number): Omit<PickerTask, 'id'>[] {
    const products = plan.racks.flatMap(({ pallets }) => pallets.filter(isPickable));
    if (products.length === 0) return [];
    return Array.from({ length: plan.pickerCount * 2 }, (_, index) => ({
        pickerId: (index % plan.pickerCount) + 1,
        startMinute: Math.min(LAST_MINUTE, minute + Math.floor(index / plan.pickerCount) * SAMPLE_TASK_INTERVAL),
        productName: products[Math.floor(Math.random() * products.length)].productName,
        quantity: createDesiredQuantity(),
    }));
}

/** 할 일이 없어 떠난 피커는 창고에 없는 것으로 봅니다. */
export const listPresentPickers = (pickers: Picker[]) => pickers.filter(({ phase }) => phase !== 'away');

/** 지게차와 가장 가까운 피커 사이의 간격입니다. */
export const getNearestGap = (pickers: Picker[], world: PickerWorld) =>
    Math.min(Infinity, ...listPresentPickers(pickers).map((picker) => getGap(picker, world)));

/** 모든 피커를 한 걸음씩 움직이고, 그사이 한 일을 돌려줍니다. */
export function stepPickers(pickers: Picker[], world: PickerWorld, seconds: number): PickerEvent[] {
    let { canTakeItems } = world;
    const events: PickerEvent[] = [];
    for (const picker of pickers) {
        const event = stepPicker(picker, pickers, { ...world, canTakeItems }, seconds);
        if (!picker.isWalking) picker.walkSpeed = Math.max(0, picker.walkSpeed - WALK_ACCELERATION * seconds);
        if (event && event.kind !== 'ship') canTakeItems = false;
        if (event) events.push(event);
    }
    return events;
}
