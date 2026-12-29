import { useThree, type ThreeEvent } from '@react-three/fiber';
import { useLayoutEffect, useRef } from 'react';
import { Color, Matrix4, type InstancedMesh } from 'three';
import type { Box } from './boxes';

interface InstancedBoxesProps {
    boxes: Box[];
    color?: string;
    opacity?: number;
    isVisible?: boolean;
    onClick?: (boxIndex: number, event: ThreeEvent<MouseEvent>) => void;
}

/** 상자가 수만 개여도 휴대폰에서 끊기지 않도록, 같은 재질의 상자를 한 번에 그립니다. */
export default function InstancedBoxes({
    boxes,
    color = '#ffffff',
    opacity = 1,
    isVisible = true,
    onClick,
}: InstancedBoxesProps) {
    const meshRef = useRef<InstancedMesh>(null);
    const invalidate = useThree((state) => state.invalidate);
    // 랙을 하나 놓을 때마다 GPU 버퍼를 새로 만들지 않도록 넉넉하게 잡습니다.
    const capacity = 2 ** Math.ceil(Math.log2(Math.max(64, boxes.length)));

    useLayoutEffect(() => {
        const mesh = meshRef.current;
        if (!mesh) return;

        const matrix = new Matrix4();
        const boxColor = new Color();
        boxes.forEach(({ center, size, color: ownColor }, boxIndex) => {
            matrix.makeScale(...size).setPosition(...center);
            mesh.setMatrixAt(boxIndex, matrix);
            if (ownColor) mesh.setColorAt(boxIndex, boxColor.set(ownColor));
        });
        mesh.count = boxes.length;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.computeBoundingSphere();
        invalidate();
    }, [boxes, capacity, invalidate]);

    return (
        <instancedMesh
            key={capacity}
            ref={meshRef}
            args={[undefined, undefined, capacity]}
            visible={isVisible}
            onClick={
                onClick &&
                ((event) => {
                    if (event.instanceId !== undefined) onClick(event.instanceId, event);
                })
            }
        >
            <boxGeometry />
            <meshLambertMaterial color={color} transparent={opacity < 1} opacity={opacity} depthWrite={opacity === 1} />
        </instancedMesh>
    );
}
