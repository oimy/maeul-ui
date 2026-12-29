import type { CarriedPallet, Pallet } from './pallet';
import type { ForkliftTask, PickerTask } from './work-schedule';

/**
 * 창고와 랙의 모든 길이는 cm 단위 정수입니다.
 * 위치는 창고 안쪽 왼쪽 모서리가 원점이고, x는 오른쪽, z는 앞쪽으로 커집니다.
 */
export interface WarehouseSize {
    width: number;
    depth: number;
    height: number;
}

/** 위에서 내려다본 직사각형 바닥 영역입니다. */
export interface FloorArea {
    x: number;
    z: number;
    width: number;
    depth: number;
}

/** 물건을 넣고 빼는 앞면의 방향입니다. south가 앞쪽입니다. */
export type Facing = 'south' | 'west' | 'north' | 'east';
export type PalletCount = 2 | 3;

export interface Rack {
    id: number;
    x: number;
    z: number;
    facing: Facing;
    /** 한 단에 나란히 놓는 팔레트 수입니다. */
    palletCount: PalletCount;
    levelCount: number;
    pallets: Pallet[];
}

/** 기둥이나 설비처럼 랙을 놓을 수도, 지게차가 지날 수도 없는 공간입니다. */
export interface Obstacle extends FloorArea {
    id: number;
    height: number;
}

/** 지게차 문으로는 지게차만, 피커 문으로는 피커만 드나듭니다. */
export type DoorKind = 'forklift' | 'picker';

export interface Door {
    id: number;
    kind: DoorKind;
    wall: Facing;
    /** 벽의 왼쪽(또는 뒤쪽) 끝에서 문이 시작하는 곳까지의 거리입니다. */
    offset: number;
}

export interface Forklift {
    name: string;
    bodyWidth: number;
    bodyLength: number;
    /** 랙 앞에서 방향을 틀어 팔레트를 넣고 빼는 데 필요한 통로 폭입니다. */
    loadingAisle: number;
}

export type ForkliftKind = keyof typeof FORKLIFTS;

export interface WarehousePlan {
    size: WarehouseSize;
    forkliftKind: ForkliftKind;
    doors: Door[];
    obstacles: Obstacle[];
    racks: Rack[];
    /** 지게차가 싣고 있는 팔레트입니다. */
    carriedPallet: CarriedPallet | null;
    /** 피커는 랙의 팔레트에서 물건을 꺼내 나르는 사람입니다. */
    pickerCount: number;
    pickerTasks: PickerTask[];
    forkliftTasks: ForkliftTask[];
}

// 장비 등급별로 흔한 치수입니다. 실제로 쓰는 장비의 제원표에 맞춰 바꿔야 합니다.
export const FORKLIFTS = {
    counterbalance: { name: '좌식 지게차', bodyWidth: 120, bodyLength: 330, loadingAisle: 370 },
    reach: { name: '리치 트럭', bodyWidth: 130, bodyLength: 240, loadingAisle: 290 },
    walkie: { name: '보행식 스태커', bodyWidth: 80, bodyLength: 190, loadingAisle: 240 },
} satisfies Record<string, Forklift>;

export const FORKLIFT_KINDS: ForkliftKind[] = ['counterbalance', 'reach', 'walkie'];

export const SIZE_LIMITS = {
    width: { min: 600, max: 10000 },
    depth: { min: 600, max: 10000 },
    height: { min: 300, max: 1500 },
} satisfies Record<keyof WarehouseSize, { min: number; max: number }>;

export const DEFAULT_SIZE: WarehouseSize = { width: 2400, depth: 1800, height: 800 };

export const WALL_NAMES: Record<Facing, string> = {
    south: '앞쪽 벽',
    west: '왼쪽 벽',
    north: '뒤쪽 벽',
    east: '오른쪽 벽',
};

export const GRID_STEP = 10;
export const MAX_LEVEL_COUNT = 6;
export const RACK_DEPTH = 110;
export const RACK_WIDTHS: Record<PalletCount, number> = { 2: 270, 3: 390 };
export const RACK_POST_THICKNESS = 9;
export const LOAD_HEIGHT = 150;
/** 화물 높이에 선반 두께와 들어 올릴 여유를 더한 한 단의 간격입니다. */
export const LEVEL_HEIGHT = 175;
/** 맨 위 화물을 들어 올리고 조명과 소화 설비를 피하기 위해 천장 아래에 비우는 높이입니다. */
export const CEILING_CLEARANCE = 50;
export const DOOR_WIDTHS: Record<DoorKind, number> = { forklift: 360, picker: 120 };
export const DOOR_NAMES: Record<DoorKind, string> = { forklift: '문', picker: '피커 문' };
export const MAX_PICKER_COUNT = 10;
export const WALL_THICKNESS = 20;
const APRON_LENGTHS: Record<DoorKind, number> = { forklift: 500, picker: 200 };
const PICKER_ENTRANCE_DEPTH = 150;

const TRAVEL_SIDE_CLEARANCE = 30;
export const FACING_ORDER: Facing[] = ['south', 'west', 'north', 'east'];

export const formatMeters = (length: number) => `${Number((length / 100).toFixed(2))}m`;

export const formatSize = ({ width, depth, height }: WarehouseSize) =>
    `${formatMeters(width)} × ${formatMeters(depth)} × ${formatMeters(height)}`;

/** 지게차가 직진할 때 양옆 여유까지 더해 필요한 통로 폭입니다. */
export const getTravelWidth = ({ bodyWidth }: Forklift) => bodyWidth + TRAVEL_SIDE_CLEARANCE * 2;

export const isFacingAlongDepth = (facing: Facing) => facing === 'south' || facing === 'north';

export const getRequiredHeight = (levelCount: number) =>
    (levelCount - 1) * LEVEL_HEIGHT + LOAD_HEIGHT + CEILING_CLEARANCE;

export function getRackArea({ x, z, facing, palletCount }: Rack): FloorArea {
    const rackWidth = RACK_WIDTHS[palletCount];
    return isFacingAlongDepth(facing)
        ? { x, z, width: rackWidth, depth: RACK_DEPTH }
        : { x, z, width: RACK_DEPTH, depth: rackWidth };
}

/** 길을 다시 찾아야 하는 변화인지 가려냅니다. 팔레트나 물건, 계획만 바뀌면 같은 값입니다. */
export const getLayoutKey = ({ size, forkliftKind, doors, obstacles, racks }: WarehousePlan) =>
    JSON.stringify([size, forkliftKind, doors, obstacles, racks.map(getRackArea)]);

/** 정면(south)을 기준으로 정한 랙 안의 위치를 실제 방향으로 돌립니다. */
export const rotateOffset = (offsetX: number, offsetZ: number, facing: Facing): [x: number, z: number] => {
    switch (facing) {
        case 'south':
            return [offsetX, offsetZ];
        case 'north':
            return [-offsetX, -offsetZ];
        case 'east':
            return [offsetZ, -offsetX];
        case 'west':
            return [-offsetZ, offsetX];
    }
};

export const getSlotWidth = ({ palletCount }: Rack) =>
    (RACK_WIDTHS[palletCount] - RACK_POST_THICKNESS * 2) / palletCount;

/** 랙을 정면에서 볼 때 가운데에서 칸 중심까지의 거리입니다. */
export const getSlotOffset = (rack: Rack, slot: number) => (slot - (rack.palletCount - 1) / 2) * getSlotWidth(rack);

export function getSlotCenter(rack: Rack, slot: number) {
    const { x, z, width, depth } = getRackArea(rack);
    const [offsetX, offsetZ] = rotateOffset(getSlotOffset(rack, slot), 0, rack.facing);
    return { x: x + width / 2 + offsetX, z: z + depth / 2 + offsetZ };
}

export const getSlotKey = ({ level, slot }: { level: number; slot: number }) => `${level}-${slot}`;

/** 단수나 칸 수를 줄이면, 없어지는 칸의 팔레트도 함께 뺍니다. */
export function resizeRack(rack: Rack, changedSize: Partial<Pick<Rack, 'palletCount' | 'levelCount'>>): Rack {
    const resizedRack = { ...rack, ...changedSize };
    const pallets = rack.pallets.filter(
        ({ level, slot }) => level < resizedRack.levelCount && slot < resizedRack.palletCount,
    );
    return { ...resizedRack, pallets };
}

/** 랙 앞에서 지게차가 작업하는 영역입니다. */
export function getLoadingArea(rack: Rack, { loadingAisle }: Forklift): FloorArea {
    const { x, z, width, depth } = getRackArea(rack);
    switch (rack.facing) {
        case 'south':
            return { x, z: z + depth, width, depth: loadingAisle };
        case 'north':
            return { x, z: z - loadingAisle, width, depth: loadingAisle };
        case 'east':
            return { x: x + width, z, width: loadingAisle, depth };
        case 'west':
            return { x: x - loadingAisle, z, width: loadingAisle, depth };
    }
}

const getWallLength = (wall: Facing, size: WarehouseSize) => (isFacingAlongDepth(wall) ? size.width : size.depth);

/** 벽에서 안쪽으로 `from`부터 `to`까지의 문 앞 영역입니다. 음수는 창고 바깥쪽입니다. */
function getAreaAtDoor({ kind, wall, offset }: Door, size: WarehouseSize, from: number, to: number): FloorArea {
    switch (wall) {
        case 'south':
            return { x: offset, z: size.depth - to, width: DOOR_WIDTHS[kind], depth: to - from };
        case 'north':
            return { x: offset, z: from, width: DOOR_WIDTHS[kind], depth: to - from };
        case 'east':
            return { x: size.width - to, z: offset, width: to - from, depth: DOOR_WIDTHS[kind] };
        case 'west':
            return { x: from, z: offset, width: to - from, depth: DOOR_WIDTHS[kind] };
    }
}

/** 지게차 문 앞은 지게차가 방향을 틀 수 있게 더 깊이 비웁니다. */
export const getEntranceDepth = ({ kind }: Door, { loadingAisle }: Forklift) =>
    kind === 'forklift' ? loadingAisle : PICKER_ENTRANCE_DEPTH;

/** 드나들 수 있게 비워 두는 문 안쪽 영역입니다. */
export const getEntranceArea = (door: Door, size: WarehouseSize, forklift: Forklift) =>
    getAreaAtDoor(door, size, 0, getEntranceDepth(door, forklift));

/** 문밖으로 나가 설 수 있는 바닥입니다. */
export const getApronArea = (door: Door, size: WarehouseSize) =>
    getAreaAtDoor(door, size, -APRON_LENGTHS[door.kind], 0);

/** 벽 두께만큼의 문 자리입니다. */
export const getDoorwayArea = (door: Door, size: WarehouseSize) => getAreaAtDoor(door, size, -WALL_THICKNESS, 0);

export const getDoorsOfKind = ({ doors }: Pick<WarehousePlan, 'doors'>, doorKind: DoorKind) =>
    doors.filter(({ kind }) => kind === doorKind);

export const createCenteredDoor = (id: number, wall: Facing, size: WarehouseSize, kind: DoorKind): Door => ({
    id,
    kind,
    wall,
    offset: Math.round((getWallLength(wall, size) - DOOR_WIDTHS[kind]) / 2 / GRID_STEP) * GRID_STEP,
});

export const getMaxLevelCount = (warehouseHeight: number) =>
    Math.min(MAX_LEVEL_COUNT, Math.floor((warehouseHeight - CEILING_CLEARANCE - LOAD_HEIGHT) / LEVEL_HEIGHT) + 1);

const clamp = (coordinate: number, max: number) => Math.max(0, Math.min(max, coordinate));

export function clampRackInside(rack: Rack, size: WarehouseSize): Rack {
    const { width, depth } = getRackArea(rack);
    return { ...rack, x: clamp(rack.x, size.width - width), z: clamp(rack.z, size.depth - depth) };
}

export const clampObstacleInside = (obstacle: Obstacle, size: WarehouseSize): Obstacle => {
    const width = Math.min(obstacle.width, size.width);
    const depth = Math.min(obstacle.depth, size.depth);
    return {
        ...obstacle,
        width,
        depth,
        height: Math.min(obstacle.height, size.height),
        x: clamp(obstacle.x, size.width - width),
        z: clamp(obstacle.z, size.depth - depth),
    };
};

export const clampDoorInWall = (door: Door, size: WarehouseSize): Door => ({
    ...door,
    offset: clamp(door.offset, getWallLength(door.wall, size) - DOOR_WIDTHS[door.kind]),
});

export function rotateRack(rack: Rack, size: WarehouseSize): Rack {
    const facing = FACING_ORDER[(FACING_ORDER.indexOf(rack.facing) + 1) % FACING_ORDER.length];
    const previousArea = getRackArea(rack);
    const nextArea = getRackArea({ ...rack, facing });
    return clampRackInside(
        {
            ...rack,
            facing,
            x: rack.x + (previousArea.width - nextArea.width) / 2,
            z: rack.z + (previousArea.depth - nextArea.depth) / 2,
        },
        size,
    );
}

/** 랙에 놓을 수 있는 팔레트 수입니다. */
export const countPalletSlots = (racks: Rack[]) =>
    racks.reduce((palletTotal, { palletCount, levelCount }) => palletTotal + palletCount * levelCount, 0);
