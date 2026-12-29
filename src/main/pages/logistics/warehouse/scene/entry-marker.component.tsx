import type { ThreeEvent } from '@react-three/fiber';
import { useMemo } from 'react';
import type { PlanEntry } from '../plan-entry';
import { FORKLIFTS, getEntranceArea, getLoadingArea, type ForkliftKind, type WarehouseSize } from '../warehouse';
import { createAreaBox, createDoorFrameBoxes, createEntryBox, createRackBoxes, type Box } from './boxes';
import InstancedBoxes from './instanced-boxes.component';

interface EntryMarkerProps {
    entry: PlanEntry;
    size: WarehouseSize;
    forkliftKind: ForkliftKind;
}

const OUTLINE_PADDING = 6;

/** 비워 두어야 하는 앞쪽 바닥입니다. 장애물에는 없습니다. */
function createFrontAreaBoxes(entry: PlanEntry, size: WarehouseSize, forkliftKind: ForkliftKind): Box[] {
    const forklift = FORKLIFTS[forkliftKind];
    if (entry.kind === 'rack') return [createAreaBox(getLoadingArea(entry.rack, forklift), 0.5, 3)];
    if (entry.kind === 'door') return [createAreaBox(getEntranceArea(entry.door, size, forklift), 0.5, 3)];
    return [];
}

function createFrameBoxes(entry: PlanEntry, size: WarehouseSize): Box[] {
    if (entry.kind === 'door') return createDoorFrameBoxes(entry.door, size);
    if (entry.kind === 'obstacle') return [];
    const { posts, beams, decks } = createRackBoxes([{ ...entry.rack, pallets: [] }]);
    return [...posts, ...beams, ...decks];
}

export function SelectionMarker({ entry, size, forkliftKind }: EntryMarkerProps) {
    const outlines = useMemo(
        () => [createEntryBox(entry, size, OUTLINE_PADDING), ...createFrontAreaBoxes(entry, size, forkliftKind)],
        [entry, size, forkliftKind],
    );
    return <InstancedBoxes boxes={outlines} color="#4b86e0" opacity={0.35} />;
}

interface DraftMarkerProps extends EntryMarkerProps {
    isPlaceable: boolean;
    onGrab: (event: ThreeEvent<PointerEvent>) => void;
}

export function DraftMarker({ entry, size, forkliftKind, isPlaceable, onGrab }: DraftMarkerProps) {
    const frames = useMemo(() => createFrameBoxes(entry, size), [entry, size]);
    const volumes = useMemo(() => [createEntryBox(entry, size)], [entry, size]);
    const frontAreas = useMemo(() => createFrontAreaBoxes(entry, size, forkliftKind), [entry, size, forkliftKind]);
    const [volume] = volumes;
    const color = isPlaceable ? '#35a878' : '#dd4f4a';

    return (
        <>
            <InstancedBoxes boxes={frames} color={color} />
            <InstancedBoxes boxes={volumes} color={color} opacity={entry.kind === 'obstacle' ? 0.75 : 0.18} />
            <InstancedBoxes boxes={frontAreas} color={color} opacity={0.4} />
            <mesh position={volume.center} scale={volume.size} visible={false} onPointerDown={onGrab}>
                <boxGeometry />
            </mesh>
        </>
    );
}
