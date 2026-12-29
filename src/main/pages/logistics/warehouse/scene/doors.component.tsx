import { useMemo } from 'react';
import {
    FORKLIFTS,
    getApronArea,
    getDoorwayArea,
    getEntranceArea,
    isFacingAlongDepth,
    type Door,
    type DoorKind,
    type Facing,
    type FloorArea,
    type ForkliftKind,
    type WarehouseSize,
} from '../warehouse';
import { createAreaBox, createDoorFrameBoxes, getDoorHeight, type Box } from './boxes';
import InstancedBoxes from './instanced-boxes.component';

interface DoorsProps {
    doors: Door[];
    size: WarehouseSize;
    forkliftKind: ForkliftKind;
}

const OPENING_THICKNESS = 1;

/** 벽 안쪽 면에 붙는 얇은 판의 자리입니다. */
function getOpeningArea({ x, z, width, depth }: FloorArea, wall: Facing): FloorArea {
    if (isFacingAlongDepth(wall)) {
        return { x, width, depth: OPENING_THICKNESS, z: wall === 'south' ? z - OPENING_THICKNESS : z + depth };
    }
    return { z, depth, width: OPENING_THICKNESS, x: wall === 'east' ? x - OPENING_THICKNESS : x + width };
}

const DOOR_COLORS: Record<DoorKind, { frame: string; opening: string; entrance: string }> = {
    forklift: { frame: '#4fa98a', opening: '#9fd3c0', entrance: '#7cc9ad' },
    picker: { frame: '#8d79cf', opening: '#c9bdf0', entrance: '#b3a3e6' },
};

export default function Doors({ doors, size, forkliftKind }: DoorsProps) {
    const { frames, openings, aprons, entrances } = useMemo(() => {
        const createBoxes = (part: keyof (typeof DOOR_COLORS)[DoorKind], createDoorBoxes: (door: Door) => Box[]) =>
            doors.flatMap((door) =>
                createDoorBoxes(door).map((box) => ({ ...box, color: DOOR_COLORS[door.kind][part] })),
            );
        return {
            frames: createBoxes('frame', (door) => createDoorFrameBoxes(door, size)),
            openings: createBoxes('opening', (door) => [
                createAreaBox(getOpeningArea(getDoorwayArea(door, size), door.wall), getDoorHeight(door, size)),
            ]),
            aprons: doors.map((door) => createAreaBox(getApronArea(door, size), 4, -4)),
            entrances: createBoxes('entrance', (door) => [
                createAreaBox(getEntranceArea(door, size, FORKLIFTS[forkliftKind]), 0.5, 1),
            ]),
        };
    }, [doors, size, forkliftKind]);

    return (
        <>
            <InstancedBoxes boxes={frames} />
            <InstancedBoxes boxes={openings} opacity={0.45} />
            <InstancedBoxes boxes={aprons} color="#cdd8e4" />
            <InstancedBoxes boxes={entrances} opacity={0.4} />
        </>
    );
}
