import {
    CARGO_LIMITS,
    createSampleCargo,
    fillRack,
    PALLET_COLOR_COUNT,
    type CarriedPallet,
    type Pallet,
    type PalletCargo,
} from './pallet';
import {
    createCenteredDoor,
    FACING_ORDER,
    FORKLIFT_KINDS,
    formatMeters,
    getDoorsOfKind,
    getSlotKey,
    MAX_LEVEL_COUNT,
    MAX_PICKER_COUNT,
    SIZE_LIMITS,
    type Door,
    type DoorKind,
    type Obstacle,
    type Rack,
    type WarehousePlan,
    type WarehouseSize,
} from './warehouse';
import { LAST_MINUTE, type ForkliftTask, type PalletSource, type PickerTask } from './work-schedule';

const FILE_VERSION = 1;
const LEGACY_APPEARANCE_MAX = 15;
const DOOR_KINDS: DoorKind[] = ['forklift', 'picker'];

type UnknownFields = Record<string, unknown>;

const isFields = (parsed: unknown): parsed is UnknownFields => typeof parsed === 'object' && parsed !== null;

const isLength = (parsed: unknown, min: number, max: number): parsed is number =>
    Number.isInteger(parsed) && Number(parsed) >= min && Number(parsed) <= max;

const isId = (parsed: unknown): parsed is number => isLength(parsed, 1, Number.MAX_SAFE_INTEGER);

function parseSize(parsed: unknown): WarehouseSize | null {
    if (!isFields(parsed)) return null;
    const { width, depth, height } = parsed;
    return isLength(width, SIZE_LIMITS.width.min, SIZE_LIMITS.width.max) &&
        isLength(depth, SIZE_LIMITS.depth.min, SIZE_LIMITS.depth.max) &&
        isLength(height, SIZE_LIMITS.height.min, SIZE_LIMITS.height.max)
        ? { width, depth, height }
        : null;
}

const isWeight = (parsed: unknown): parsed is number =>
    typeof parsed === 'number' && parsed >= CARGO_LIMITS.unitWeight.min && parsed <= CARGO_LIMITS.unitWeight.max;

const isProductName = (parsed: unknown): parsed is string =>
    typeof parsed === 'string' && parsed.trim().length > 0 && parsed.length <= CARGO_LIMITS.productNameLength;

/** 팔레트에 번호가 없던 예전 설계에 차례로 붙일 번호입니다. */
interface LegacyPalletIds {
    nextId: number;
}

function parseCargo(parsed: UnknownFields): PalletCargo | null {
    const { productName, unitWeight, quantity, maxQuantity, colorIndex } = parsed;
    return isProductName(productName) &&
        isWeight(unitWeight) &&
        isLength(maxQuantity, CARGO_LIMITS.maxQuantity.min, CARGO_LIMITS.maxQuantity.max) &&
        isLength(quantity, 0, maxQuantity) &&
        isLength(colorIndex, 0, PALLET_COLOR_COUNT - 1)
        ? { productName, unitWeight, quantity, maxQuantity, colorIndex }
        : null;
}

function parseCarriedCargo(parsed: UnknownFields, legacyIds: LegacyPalletIds): CarriedPallet | null {
    const { id, appearance } = parsed;
    // 물건 정보를 저장하기 전의 설계에는 모양 번호만 있어, 예시 물건으로 채웁니다.
    if (isLength(appearance, 0, LEGACY_APPEARANCE_MAX)) {
        return { ...createSampleCargo(appearance), id: legacyIds.nextId++ };
    }
    const cargo = parseCargo(parsed);
    return isId(id) && cargo ? { id, ...cargo } : null;
}

function parsePallets(parsedRack: UnknownFields, rack: Rack, legacyIds: LegacyPalletIds): Pallet[] | null {
    if (parsedRack.pallets === undefined) {
        // 칸마다 팔레트를 저장하기 전의 설계에는 pallets 대신 hasLoads만 있습니다.
        if (parsedRack.hasLoads !== true) return [];
        const { pallets } = fillRack(rack, legacyIds.nextId);
        legacyIds.nextId += pallets.length;
        return pallets;
    }
    if (!Array.isArray(parsedRack.pallets)) return null;

    const pallets = parsedRack.pallets.map((parsed: unknown): Pallet | null => {
        if (!isFields(parsed)) return null;
        const { level, slot } = parsed;
        const cargo = parseCarriedCargo(parsed, legacyIds);
        return cargo && isLength(level, 0, rack.levelCount - 1) && isLength(slot, 0, rack.palletCount - 1)
            ? { ...cargo, level, slot }
            : null;
    });
    const validPallets = pallets.filter((pallet) => pallet !== null);
    return new Set(validPallets.map(getSlotKey)).size === pallets.length ? validPallets : null;
}

function parseRack(parsed: unknown, size: WarehouseSize, legacyIds: LegacyPalletIds): Rack | null {
    if (!isFields(parsed)) return null;
    const { id, x, z, palletCount, levelCount } = parsed;
    const facing = FACING_ORDER.find((candidate) => candidate === parsed.facing);
    if (
        !isId(id) ||
        !isLength(x, 0, size.width) ||
        !isLength(z, 0, size.depth) ||
        !facing ||
        !(palletCount === 2 || palletCount === 3) ||
        !isLength(levelCount, 1, MAX_LEVEL_COUNT)
    ) {
        return null;
    }
    const rack: Rack = { id, x, z, facing, palletCount, levelCount, pallets: [] };
    const pallets = parsePallets(parsed, rack, legacyIds);
    return pallets && { ...rack, pallets };
}

/** 싣고 있지 않으면 null, 형식이 잘못됐으면 undefined입니다. */
function parseCarriedPallet(parsed: unknown, legacyIds: LegacyPalletIds): CarriedPallet | null | undefined {
    if (parsed === null) return null;
    return (isFields(parsed) && parseCarriedCargo(parsed, legacyIds)) || undefined;
}

function parseDoor(parsed: unknown, size: WarehouseSize): Door | null {
    if (!isFields(parsed)) return null;
    const { id, offset } = parsed;
    const wall = FACING_ORDER.find((candidate) => candidate === parsed.wall);
    // 피커 문이 생기기 전의 문은 모두 지게차 문입니다.
    const kind = DOOR_KINDS.find((candidate) => candidate === (parsed.kind ?? 'forklift'));
    return isId(id) && kind && wall && isLength(offset, 0, Math.max(size.width, size.depth))
        ? { id, kind, wall, offset }
        : null;
}

function parseObstacle(parsed: unknown, size: WarehouseSize): Obstacle | null {
    if (!isFields(parsed)) return null;
    const { id, x, z, width, depth, height } = parsed;
    return isId(id) &&
        isLength(x, 0, size.width) &&
        isLength(z, 0, size.depth) &&
        isLength(width, 1, size.width) &&
        isLength(depth, 1, size.depth) &&
        isLength(height, 1, size.height)
        ? { id, x, z, width, depth, height }
        : null;
}

const isMinute = (parsed: unknown): parsed is number => isLength(parsed, 0, LAST_MINUTE);

function parsePickerTask(parsed: unknown): PickerTask | null {
    if (!isFields(parsed)) return null;
    const { id, startMinute, pickerId, productName, quantity } = parsed;
    return isId(id) &&
        isMinute(startMinute) &&
        isLength(pickerId, 1, MAX_PICKER_COUNT) &&
        isProductName(productName) &&
        isLength(quantity, 1, CARGO_LIMITS.maxQuantity.max)
        ? { id, startMinute, pickerId, productName, quantity }
        : null;
}

function parsePalletSource(parsed: unknown): PalletSource | null {
    if (!isFields(parsed)) return null;
    const { kind, palletId, cargo } = parsed;
    if (kind === 'stored') return isId(palletId) ? { kind, palletId } : null;
    const inboundCargo = kind === 'inbound' && isFields(cargo) ? parseCargo(cargo) : null;
    return inboundCargo && { kind: 'inbound', cargo: inboundCargo };
}

function parseForkliftTask(parsed: unknown): ForkliftTask | null {
    if (!isFields(parsed) || !isFields(parsed.destination)) return null;
    const { id, startMinute } = parsed;
    const { rackId, level, slot } = parsed.destination;
    const source = parsePalletSource(parsed.source);
    return isId(id) &&
        isMinute(startMinute) &&
        source &&
        isId(rackId) &&
        isLength(level, 0, MAX_LEVEL_COUNT - 1) &&
        isLength(slot, 0, 2)
        ? { id, startMinute, source, destination: { rackId, level, slot } }
        : null;
}

/** 항목이 하나라도 잘못됐거나 id가 겹치면 null입니다. 항목 자체가 없는 예전 설계는 빈 목록으로 봅니다. */
function parseList<T extends { id: number }>(parsed: unknown, parseEntry: (entry: unknown) => T | null): T[] | null {
    if (parsed === undefined) return [];
    if (!Array.isArray(parsed)) return null;
    const entries = parsed.map(parseEntry).filter((entry) => entry !== null);
    const hasUniqueIds = new Set(entries.map(({ id }) => id)).size === entries.length;
    return entries.length === parsed.length && hasUniqueIds ? entries : null;
}

export const serializePlan = (plan: WarehousePlan) => JSON.stringify({ version: FILE_VERSION, ...plan }, null, 2);

/** 내려받은 파일이나 저장된 설계를 읽습니다. 형식이 맞지 않으면 null입니다. 배치 규칙은 확인하지 않습니다. */
export function parsePlan(text: string): WarehousePlan | null {
    let parsed: unknown;
    try {
        parsed = JSON.parse(text);
    } catch {
        return null;
    }
    if (!isFields(parsed) || (parsed.version ?? FILE_VERSION) !== FILE_VERSION) return null;

    const { forkliftKind: parsedForkliftKind } = parsed;
    const size = parseSize(parsed.size);
    const forkliftKind = FORKLIFT_KINDS.find((kind) => kind === parsedForkliftKind);
    if (!size || !forkliftKind) return null;

    const legacyIds: LegacyPalletIds = { nextId: 1 };
    const racks = parseList(parsed.racks, (rack) => parseRack(rack, size, legacyIds));
    const doors = parseList(parsed.doors, (door) => parseDoor(door, size));
    const obstacles = parseList(parsed.obstacles, (obstacle) => parseObstacle(obstacle, size));
    const carriedPallet = parseCarriedPallet(parsed.carriedPallet ?? null, legacyIds);
    const pickerCount = parsed.pickerCount ?? 0;
    const pickerTasks = parseList(parsed.pickerTasks, parsePickerTask);
    const forkliftTasks = parseList(parsed.forkliftTasks, parseForkliftTask);
    if (!pickerTasks || !forkliftTasks) return null;
    if (!racks || !doors || !obstacles || carriedPallet === undefined) return null;
    if (!isLength(pickerCount, 0, MAX_PICKER_COUNT)) return null;

    const storedPallets = [...racks.flatMap(({ pallets }) => pallets), ...(carriedPallet ? [carriedPallet] : [])];
    if (new Set(storedPallets.map(({ id }) => id)).size !== storedPallets.length) return null;

    const hasForkliftDoor = getDoorsOfKind({ doors }, 'forklift').length > 0;
    const nextDoorId = Math.max(0, ...doors.map(({ id }) => id)) + 1;
    return {
        size,
        forkliftKind,
        doors: hasForkliftDoor ? doors : [createCenteredDoor(nextDoorId, 'south', size, 'forklift'), ...doors],
        obstacles,
        racks,
        carriedPallet,
        pickerCount,
        pickerTasks,
        forkliftTasks,
    };
}

export function downloadPlan(plan: WarehousePlan) {
    const { width, depth, height } = plan.size;
    const fileUrl = URL.createObjectURL(new Blob([serializePlan(plan)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = `창고-${[width, depth, height].map(formatMeters).join('x')}.json`;
    link.click();
    // 바로 지우면 일부 모바일 브라우저가 파일을 받기 전에 주소가 사라집니다.
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 60_000);
}
