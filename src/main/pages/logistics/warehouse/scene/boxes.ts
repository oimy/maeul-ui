import { getCargoHeight, type PalletCargo } from '../pallet';
import type { PalletPlace } from '../pallet-work';
import { getEntryArea, type PlanEntry } from '../plan-entry';
import {
    DOOR_WIDTHS,
    getDoorwayArea,
    getRackArea,
    isFacingAlongDepth,
    LEVEL_HEIGHT,
    getSlotCenter,
    getSlotOffset,
    LOAD_HEIGHT,
    RACK_DEPTH,
    RACK_POST_THICKNESS,
    rotateOffset,
    RACK_WIDTHS,
    type Door,
    type DoorKind,
    type FloorArea,
    type Rack,
    type WarehouseSize,
} from '../warehouse';

/** 3D 공간의 상자입니다. 설계는 cm로 계산하고, 장면은 m로 그립니다. */
export interface Box {
    center: [x: number, y: number, z: number];
    size: [width: number, height: number, depth: number];
    color?: string;
}

const BEAM_HEIGHT = 11;
const BEAM_THICKNESS = 5;
const DECK_THICKNESS = 3;
const DOOR_HEIGHTS: Record<DoorKind, number> = { forklift: 280, picker: 220 };
const DOOR_FRAME_THICKNESS = 14;
const PALLET_HEIGHT = 14;
const PALLET_SIZE = 108;
export const PALLET_COLOR = '#b98f62';
const LOAD_SIZE = 98;
const LOAD_COLORS = ['#e6c9a0', '#dcb98d', '#efd8b6', '#d5c3ae'];

const getRackHeight = ({ levelCount }: Rack) => (levelCount - 1) * LEVEL_HEIGHT + 100;

export const createAreaBox = ({ x, z, width, depth }: FloorArea, height: number, bottom = 0): Box => ({
    center: [(x + width / 2) / 100, (bottom + height / 2) / 100, (z + depth / 2) / 100],
    size: [width / 100, height / 100, depth / 100],
});

/** 바닥 가운데가 원점인 팔레트 하나입니다. */
export function createPalletBoxes(cargo: PalletCargo): Box[] {
    const area = (size: number) => ({ x: -size / 2, z: -size / 2, width: size, depth: size });
    const pallet = { ...createAreaBox(area(PALLET_SIZE), PALLET_HEIGHT), color: PALLET_COLOR };
    if (cargo.quantity === 0) return [pallet];
    const load = createAreaBox(area(LOAD_SIZE), getCargoHeight(cargo), PALLET_HEIGHT);
    return [pallet, { ...load, color: LOAD_COLORS[cargo.colorIndex] }];
}

/** 지게차가 겨냥한 칸을 감싸는 상자입니다. */
export function createPlaceBox(rack: Rack, { slot, level }: PalletPlace): Box {
    const { x, z } = getSlotCenter(rack, slot);
    const size = PALLET_SIZE + 8;
    return createAreaBox(
        { x: x - size / 2, z: z - size / 2, width: size, depth: size },
        LOAD_HEIGHT,
        level * LEVEL_HEIGHT + 1,
    );
}

export function createRackBoxes(racks: Rack[]) {
    const posts: Box[] = [];
    const beams: Box[] = [];
    const decks: Box[] = [];
    const pallets: Box[] = [];
    const loads: Box[] = [];

    for (const rack of racks) {
        const area = getRackArea(rack);
        const centerX = area.x + area.width / 2;
        const centerZ = area.z + area.depth / 2;
        const rackWidth = RACK_WIDTHS[rack.palletCount];
        const rackHeight = getRackHeight(rack);

        const createBox = (
            [offsetX, bottom, offsetZ]: [number, number, number],
            [width, height, depth]: [number, number, number],
            color?: string,
        ): Box => {
            const [rotatedX, rotatedZ] = rotateOffset(offsetX, offsetZ, rack.facing);
            const [sizeX, sizeZ] = isFacingAlongDepth(rack.facing) ? [width, depth] : [depth, width];
            return {
                center: [(centerX + rotatedX) / 100, (bottom + height / 2) / 100, (centerZ + rotatedZ) / 100],
                size: [sizeX / 100, height / 100, sizeZ / 100],
                color,
            };
        };

        const postOffsetX = (rackWidth - RACK_POST_THICKNESS) / 2;
        const postOffsetZ = (RACK_DEPTH - RACK_POST_THICKNESS) / 2;
        for (const sideX of [-1, 1]) {
            for (const sideZ of [-1, 1]) {
                posts.push(
                    createBox(
                        [postOffsetX * sideX, 0, postOffsetZ * sideZ],
                        [RACK_POST_THICKNESS, rackHeight, RACK_POST_THICKNESS],
                    ),
                );
            }
        }

        for (let level = 0; level < rack.levelCount; level++) {
            const shelfHeight = level * LEVEL_HEIGHT;
            if (level > 0) {
                for (const sideZ of [-1, 1]) {
                    beams.push(
                        createBox(
                            [0, shelfHeight - BEAM_HEIGHT, postOffsetZ * sideZ],
                            [rackWidth - RACK_POST_THICKNESS * 2, BEAM_HEIGHT, BEAM_THICKNESS],
                        ),
                    );
                }
            }
            if (level > 0) {
                decks.push(
                    createBox(
                        [0, shelfHeight - DECK_THICKNESS, 0],
                        [rackWidth - RACK_POST_THICKNESS * 2, DECK_THICKNESS, RACK_DEPTH - BEAM_THICKNESS * 4],
                    ),
                );
            }
        }

        for (const pallet of rack.pallets) {
            const slotOffset = getSlotOffset(rack, pallet.slot);
            const shelfHeight = pallet.level * LEVEL_HEIGHT;
            pallets.push(createBox([slotOffset, shelfHeight, 0], [PALLET_SIZE, PALLET_HEIGHT, PALLET_SIZE]));
            if (pallet.quantity === 0) continue;
            loads.push(
                createBox(
                    [slotOffset, shelfHeight + PALLET_HEIGHT, 0],
                    [LOAD_SIZE, getCargoHeight(pallet), LOAD_SIZE],
                    LOAD_COLORS[pallet.colorIndex],
                ),
            );
        }
    }

    return { posts, beams, decks, pallets, loads };
}

export const getDoorHeight = ({ kind }: Door, size: WarehouseSize) => Math.min(DOOR_HEIGHTS[kind], size.height);

/** 어느 쪽에서 보아도 문이 보이도록 벽을 감싸는 문틀입니다. */
export function createDoorFrameBoxes(door: Door, size: WarehouseSize): Box[] {
    const doorway = getDoorwayArea(door, size);
    const doorHeight = getDoorHeight(door, size);
    const isAlongWidth = isFacingAlongDepth(door.wall);
    const lastPostOffset = DOOR_WIDTHS[door.kind] - DOOR_FRAME_THICKNESS;
    const posts = [0, lastPostOffset].map((offset) =>
        createAreaBox(
            isAlongWidth
                ? { ...doorway, x: doorway.x + offset, width: DOOR_FRAME_THICKNESS }
                : { ...doorway, z: doorway.z + offset, depth: DOOR_FRAME_THICKNESS },
            doorHeight,
        ),
    );
    return [...posts, createAreaBox(doorway, DOOR_FRAME_THICKNESS, doorHeight - DOOR_FRAME_THICKNESS)];
}

function getEntryHeight(entry: PlanEntry, size: WarehouseSize) {
    switch (entry.kind) {
        case 'rack':
            return getRackHeight(entry.rack) + 40;
        case 'door':
            return getDoorHeight(entry.door, size);
        case 'obstacle':
            return entry.obstacle.height;
    }
}

/** 누르거나 고른 표시를 할 때 쓰는, 물체 전체를 감싸는 상자입니다. */
export function createEntryBox(entry: PlanEntry, size: WarehouseSize, padding = 0): Box {
    const { x, z, width, depth } = getEntryArea(entry, size);
    return createAreaBox(
        { x: x - padding, z: z - padding, width: width + padding * 2, depth: depth + padding * 2 },
        getEntryHeight(entry, size) + padding,
    );
}
