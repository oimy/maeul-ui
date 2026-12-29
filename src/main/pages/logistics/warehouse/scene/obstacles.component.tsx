import { useMemo } from 'react';
import type { Obstacle } from '../warehouse';
import { createAreaBox } from './boxes';
import InstancedBoxes from './instanced-boxes.component';

const WARNING_BAND_HEIGHT = 25;
const WARNING_BAND_BOTTOM = 40;

export default function Obstacles({ obstacles }: { obstacles: Obstacle[] }) {
    const bodies = useMemo(() => obstacles.map((obstacle) => createAreaBox(obstacle, obstacle.height)), [obstacles]);
    const warningBands = useMemo(
        () =>
            obstacles
                .filter(({ height }) => height > WARNING_BAND_BOTTOM + WARNING_BAND_HEIGHT)
                .map(({ x, z, width, depth }) =>
                    createAreaBox(
                        { x: x - 1, z: z - 1, width: width + 2, depth: depth + 2 },
                        WARNING_BAND_HEIGHT,
                        WARNING_BAND_BOTTOM,
                    ),
                ),
        [obstacles],
    );

    return (
        <>
            <InstancedBoxes boxes={bodies} color="#a7b1c4" />
            <InstancedBoxes boxes={warningBands} color="#f7c64b" />
        </>
    );
}
