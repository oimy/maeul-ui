import { Canvas, type ThreeEvent } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import { Plane, Vector3 } from 'three';
import type { DriveDirection, ForkliftPose } from '../drive-forklift';
import type { ForkliftSpot, PalletPlace, PalletTransfer } from '../pallet-work';
import { getEntryArea, getEntryId, listEntries, removeEntry, type PlanEntry, type PlanEntryKey } from '../plan-entry';
import type { Picker } from '../simulate-pickers';
import type { WarehousePlan } from '../warehouse';
import type { ForkliftTaskWork } from '../work-schedule';
import { createEntryBox, createPlaceBox } from './boxes';
import Building from './building.component';
import CameraControls, { type Viewpoint } from './camera-controls.component';
import Doors from './doors.component';
import { DraftMarker, SelectionMarker } from './entry-marker.component';
import DrivableForklift from './forklift.component';
import InstancedBoxes from './instanced-boxes.component';
import Obstacles from './obstacles.component';
import Pickers from './pickers.component';
import Racks from './racks.component';

interface WarehouseSceneProps {
    plan: WarehousePlan;
    draft: PlanEntry | null;
    selectedEntry: PlanEntry | null;
    isPlaceable: boolean;
    isDriving: boolean;
    minute: number;
    isRunning: boolean;
    /** 지게차와 피커가 움직이는 배속입니다. */
    speed: number;
    pressedDirections: DriveDirection[];
    forkLevel: number;
    /** 지게차가 겨냥한 칸입니다. */
    aimedPlace: PalletPlace | null;
    canWorkWithPallet: boolean;
    transfer: PalletTransfer | null;
    viewpoint: Viewpoint;
    onChangeSpot: (spot: ForkliftSpot | null) => void;
    onFinishTransfer: (transfer: PalletTransfer) => void;
    onStartTaskWork: (work: ForkliftTaskWork) => void;
    onChangeForkliftActivity: (activity: string | null) => void;
    onTakeItems: (taskId: number, palletId: number, quantity: number) => void;
    onGiveUpPickerTask: (taskId: number) => void;
    onShipItems: (quantity: number) => void;
    onChangePickerNearness: (isPickerNear: boolean) => void;
    onMoveDraft: (center: { x: number; z: number }) => void;
    onPlaceDraft: () => void;
    onSelect: (key: PlanEntryKey | null) => void;
}

const FLOOR_PLANE = new Plane(new Vector3(0, 1, 0), 0);
/** 이보다 많이 움직였으면 누른 것이 아니라 화면을 돌린 것으로 봅니다. */
const MAX_TAP_MOVEMENT_PX = 8;

export default function WarehouseScene({
    plan,
    draft,
    selectedEntry,
    isPlaceable,
    isDriving,
    minute,
    isRunning,
    speed,
    pressedDirections,
    forkLevel,
    aimedPlace,
    canWorkWithPallet,
    transfer,
    viewpoint,
    onChangeSpot,
    onFinishTransfer,
    onStartTaskWork,
    onChangeForkliftActivity,
    onTakeItems,
    onGiveUpPickerTask,
    onShipItems,
    onChangePickerNearness,
    onMoveDraft,
    onPlaceDraft,
    onSelect,
}: WarehouseSceneProps) {
    const { size, forkliftKind } = plan;
    const [isDragging, setIsDragging] = useState(false);
    const grabOffsetRef = useRef({ x: 0, z: 0 });
    const isMousePointerRef = useRef(false);
    const forkliftPoseRef = useRef<ForkliftPose | null>(null);
    const pickersRef = useRef<Picker[]>([]);
    const isForkliftMovingRef = useRef(false);
    const width = size.width / 100;
    const depth = size.depth / 100;

    const draftKind = draft?.kind;
    const draftId = draft && getEntryId(draft);
    // 옮기는 중인 것은 원래 자리에 그리지 않습니다. 움직일 때마다 전부 다시 계산하지 않도록 결과를 유지합니다.
    const visiblePlan = useMemo(
        () => (draftKind && draftId ? removeEntry(plan, { kind: draftKind, id: draftId }) : plan),
        [plan, draftKind, draftId],
    );
    const entries = useMemo(() => listEntries(plan), [plan]);
    const entryBoxes = useMemo(() => entries.map((entry) => createEntryBox(entry, size, 5)), [entries, size]);

    const aimedPlaceBoxes = useMemo(() => {
        const aimedRack = plan.racks.find(({ id }) => id === aimedPlace?.rackId);
        return aimedRack && aimedPlace ? [createPlaceBox(aimedRack, aimedPlace)] : [];
    }, [plan.racks, aimedPlace]);

    // 터치에는 hover가 없으므로, 놓을 것을 직접 끌어서 옮길 수 있게 합니다.
    const handleGrab = (event: ThreeEvent<PointerEvent>) => {
        if (event.pointerType === 'mouse' || !draft || !event.nativeEvent.isPrimary) return;
        const floorPoint = event.ray.intersectPlane(FLOOR_PLANE, new Vector3());
        if (!floorPoint) return;
        const area = getEntryArea(draft, size);
        grabOffsetRef.current = {
            x: area.x + area.width / 2 - floorPoint.x * 100,
            z: area.z + area.depth / 2 - floorPoint.z * 100,
        };
        setIsDragging(true);
    };

    const handleFloorPointerMove = (event: ThreeEvent<PointerEvent>) => {
        if (!draft) return;
        const floorX = event.point.x * 100;
        const floorZ = event.point.z * 100;
        if (isDragging && event.nativeEvent.isPrimary) {
            onMoveDraft({ x: floorX + grabOffsetRef.current.x, z: floorZ + grabOffsetRef.current.z });
        } else if (event.pointerType === 'mouse' && event.buttons === 0) {
            onMoveDraft({ x: floorX, z: floorZ });
        }
    };

    const handleFloorClick = (event: ThreeEvent<MouseEvent>) => {
        if (event.delta > MAX_TAP_MOVEMENT_PX || isDriving) return;
        if (!draft) onSelect(null);
        else if (isMousePointerRef.current) onPlaceDraft();
        else onMoveDraft({ x: event.point.x * 100, z: event.point.z * 100 });
    };

    const handleEntryClick = (entryIndex: number, event: ThreeEvent<MouseEvent>) => {
        if (event.delta > MAX_TAP_MOVEMENT_PX) return;
        event.stopPropagation();
        const entry = entries[entryIndex];
        onSelect({ kind: entry.kind, id: getEntryId(entry) });
    };

    return (
        <div
            className="w-full h-full"
            onPointerDownCapture={(event) => {
                isMousePointerRef.current = event.pointerType === 'mouse';
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
        >
            <Canvas
                frameloop="demand"
                dpr={[1, 2]}
                flat
                camera={{ fov: 40, near: 0.5, far: 1000 }}
                gl={{ powerPreference: 'high-performance' }}
            >
                <hemisphereLight args={['#ffffff', '#c9d3e2', 2.2]} />
                <directionalLight position={[width * 0.8, 30, depth * 1.4]} intensity={1.3} />
                <Building size={size} />
                <Doors doors={visiblePlan.doors} size={size} forkliftKind={forkliftKind} />
                <Obstacles obstacles={visiblePlan.obstacles} />
                <Racks racks={visiblePlan.racks} forkliftKind={forkliftKind} />
                <DrivableForklift
                    plan={plan}
                    pressedDirections={pressedDirections}
                    forkLevel={forkLevel}
                    transfer={transfer}
                    poseRef={forkliftPoseRef}
                    pickersRef={pickersRef}
                    isDriving={isDriving}
                    minute={minute}
                    isRunning={isRunning}
                    speed={speed}
                    isMovingRef={isForkliftMovingRef}
                    onStartTaskWork={onStartTaskWork}
                    onChangeActivity={onChangeForkliftActivity}
                    onChangeSpot={onChangeSpot}
                    onFinishTransfer={onFinishTransfer}
                />
                <Pickers
                    plan={plan}
                    pickersRef={pickersRef}
                    forkliftPoseRef={forkliftPoseRef}
                    isForkliftMovingRef={isForkliftMovingRef}
                    minute={minute}
                    isRunning={isRunning}
                    speed={speed}
                    onGiveUpTask={onGiveUpPickerTask}
                    onTakeItems={onTakeItems}
                    onShipItems={onShipItems}
                    onChangeNearness={onChangePickerNearness}
                />
                {aimedPlaceBoxes.length > 0 && (
                    <InstancedBoxes
                        boxes={aimedPlaceBoxes}
                        color={canWorkWithPallet ? '#35a878' : '#8b98a9'}
                        opacity={0.35}
                    />
                )}
                {/* 지게차가 움직인 뒤의 위치를 같은 프레임에 따라가도록 지게차 다음에 둡니다. */}
                <CameraControls
                    size={size}
                    viewpoint={viewpoint}
                    isEnabled={!isDragging}
                    forkliftPoseRef={forkliftPoseRef}
                />
                {selectedEntry && <SelectionMarker entry={selectedEntry} size={size} forkliftKind={forkliftKind} />}
                {draft && (
                    <DraftMarker
                        entry={draft}
                        size={size}
                        forkliftKind={forkliftKind}
                        isPlaceable={isPlaceable}
                        onGrab={handleGrab}
                    />
                )}
                {!draft && !isDriving && (
                    <InstancedBoxes boxes={entryBoxes} isVisible={false} onClick={handleEntryClick} />
                )}
                {/* 벽 밖을 가리켜도 벽에 붙도록, 누를 수 있는 바닥을 창고보다 넓게 둡니다. */}
                <mesh
                    position={[width / 2, 0, depth / 2]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    visible={false}
                    onPointerMove={handleFloorPointerMove}
                    onClick={handleFloorClick}
                >
                    <planeGeometry args={[width * 3, depth * 3]} />
                </mesh>
            </Canvas>
        </div>
    );
}
