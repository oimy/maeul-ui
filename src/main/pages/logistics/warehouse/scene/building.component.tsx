import { useMemo } from 'react';
import { BackSide, BoxGeometry, BufferGeometry, EdgesGeometry, Float32BufferAttribute } from 'three';
import type { WarehouseSize } from '../warehouse';

const FINE_GRID_MAX_LENGTH = 3000;
/** 벽이 모서리 선과 같은 자리에 있으면 선이 끊겨 보여, 벽을 조금 바깥에 둡니다. */
const WALL_OFFSET = 0.06;

function createGridGeometry({ width, depth }: WarehouseSize) {
    const gridSpacing = Math.max(width, depth) <= FINE_GRID_MAX_LENGTH ? 100 : 500;
    const vertices: number[] = [];
    for (let x = gridSpacing; x < width; x += gridSpacing) vertices.push(x / 100, 0, 0, x / 100, 0, depth / 100);
    for (let z = gridSpacing; z < depth; z += gridSpacing) vertices.push(0, 0, z / 100, width / 100, 0, z / 100);
    return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(vertices, 3));
}

export default function Building({ size }: { size: WarehouseSize }) {
    const width = size.width / 100;
    const depth = size.depth / 100;
    const height = size.height / 100;
    const gridGeometry = useMemo(() => createGridGeometry(size), [size]);
    const frameGeometry = useMemo(
        () => new EdgesGeometry(new BoxGeometry(width, height, depth)),
        [width, height, depth],
    );

    return (
        <>
            {/* 벽의 안쪽 면만 그려서, 어느 쪽에서 보아도 카메라 앞의 벽이 내부를 가리지 않게 합니다. */}
            <mesh position={[width / 2, height / 2, depth / 2]}>
                <boxGeometry args={[width + WALL_OFFSET, height + WALL_OFFSET, depth + WALL_OFFSET]} />
                <meshBasicMaterial color="#dfe8f3" side={BackSide} />
            </mesh>
            <lineSegments position={[width / 2, height / 2, depth / 2]} geometry={frameGeometry}>
                <lineBasicMaterial color="#8ea4be" />
            </lineSegments>
            <mesh position={[width / 2, 0.002, depth / 2]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[width, depth]} />
                <meshBasicMaterial color="#f4f6f8" />
            </mesh>
            <lineSegments position={[0, 0.006, 0]} geometry={gridGeometry}>
                <lineBasicMaterial color="#d3dce6" />
            </lineSegments>
        </>
    );
}
