import { useMemo } from 'react';
import { FORKLIFTS, getLoadingArea, type ForkliftKind, type Rack } from '../warehouse';
import { createAreaBox, createRackBoxes, PALLET_COLOR } from './boxes';
import InstancedBoxes from './instanced-boxes.component';

export default function Racks({ racks, forkliftKind }: { racks: Rack[]; forkliftKind: ForkliftKind }) {
    const { posts, beams, decks, pallets, loads } = useMemo(() => createRackBoxes(racks), [racks]);
    const loadingAreas = useMemo(
        () => racks.map((rack) => createAreaBox(getLoadingArea(rack, FORKLIFTS[forkliftKind]), 0.5, 1)),
        [racks, forkliftKind],
    );

    return (
        <>
            <InstancedBoxes boxes={posts} color="#5f86bd" />
            <InstancedBoxes boxes={beams} color="#f29b62" />
            <InstancedBoxes boxes={decks} color="#dbe3ec" />
            <InstancedBoxes boxes={pallets} color={PALLET_COLOR} />
            <InstancedBoxes boxes={loads} />
            <InstancedBoxes boxes={loadingAreas} color="#ffd76b" opacity={0.28} />
        </>
    );
}
