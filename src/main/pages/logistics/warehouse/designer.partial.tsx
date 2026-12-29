import clsx from 'clsx';
import { Box, Forklift, Grid2x2, Undo2, Video } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { lazy, Suspense, useMemo, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react';
import DrivingPanel from './driving-panel.component';
import OverviewPanel from './overview-panel.component';
import { getNextPalletId } from './pallet';
import { getPalletWork, PALLET_WORK_NAMES, type ForkliftSpot, type PalletTransfer } from './pallet-work';
import PlacementPanel from './placement-panel.component';
import PlacementStatus from './placement-status.component';
import SceneErrorBoundary from './scene-error-boundary.component';
import SelectedEntry from './selected-entry.component';
import type { Viewpoint } from './scene/camera-controls.component';
import useForkliftDriving from './use-forklift-driving';
import useWarehouseClock from './use-warehouse-clock';
import type { WarehouseDesign } from './use-warehouse-design';
import { formatSize, getMaxLevelCount, GRID_STEP, type WarehousePlan } from './warehouse';
import type { ForkliftTaskWork } from './work-schedule';

// 3D 엔진은 용량이 커서, 창고를 만들었을 때만 내려받습니다.
const WarehouseScene = lazy(() => import('./scene'));

interface ViewpointOption {
    kind: Viewpoint['kind'];
    label: string;
    Icon: typeof Box;
}

const TOP_OPTION: ViewpointOption = { kind: 'top', label: '위에서', Icon: Grid2x2 };
const DESIGN_VIEWPOINT_OPTIONS: ViewpointOption[] = [{ kind: 'angled', label: '비스듬히', Icon: Box }, TOP_OPTION];
const DRIVING_VIEWPOINT_OPTIONS: ViewpointOption[] = [{ kind: 'follow', label: '따라가기', Icon: Video }, TOP_OPTION];
const COARSE_STEP = 100;

const canRenderScene = () => document.createElement('canvas').getContext('webgl2') !== null;

export default function DesignerPartial({ plan, design }: { plan: WarehousePlan; design: WarehouseDesign }) {
    const { draft, selectedEntry, isMoving, placementIssue } = design;
    const shouldReduceMotion = useReducedMotion();
    const [isDriving, setIsDriving] = useState(false);
    const [isSupported] = useState(canRenderScene);
    const [viewpoint, setViewpoint] = useState<Viewpoint>({ kind: 'angled' });
    const [chosenForkLevel, setChosenForkLevel] = useState(0);
    const [spot, setSpot] = useState<ForkliftSpot | null>(null);
    const [isPickerNear, setIsPickerNear] = useState(false);
    const [transfer, setTransfer] = useState<PalletTransfer | null>(null);
    const [forkliftActivity, setForkliftActivity] = useState<string | null>(null);
    const placingTaskWorkRef = useRef<ForkliftTaskWork | null>(null);
    const clock = useWarehouseClock({
        hasTasks: plan.pickerTasks.length + plan.forkliftTasks.length > 0,
        isDriving,
    });
    const sceneRef = useRef<HTMLDivElement>(null);

    // 배치를 시작하면 바로 방향키로 옮길 수 있게 3D 화면에 포커스를 둡니다.
    const focusScene = () => sceneRef.current?.focus({ preventScroll: true });

    const startDriving = () => {
        if (isDriving) return;
        setIsDriving(true);
        design.select(null);
        focusScene();
        // 화면 전체가 따라 도는 움직임을 줄이도록, 움직임 축소 설정에서는 위에서 내려다봅니다.
        setViewpoint({ kind: shouldReduceMotion ? 'top' : 'follow' });
    };
    const finishDriving = () => {
        setIsDriving(false);
        setViewpoint({ kind: 'angled' });
    };

    const maxForkLevel = getMaxLevelCount(plan.size.height) - 1;
    // 창고를 낮추면 고를 수 있는 단도 줄어듭니다.
    const forkLevel = Math.min(chosenForkLevel, maxForkLevel);
    const palletWork = getPalletWork(spot, forkLevel, plan);
    const aimedPlace = useMemo(
        () => (isDriving && !transfer && spot?.kind === 'slot' ? { ...spot, level: forkLevel } : null),
        [isDriving, transfer, spot, forkLevel],
    );
    const workWithPallet = () => {
        const { work } = palletWork;
        if (!work || transfer) return;
        // 놓을 때는 팔레트가 칸에 닿은 뒤에, 뺄 때는 먼저 설계를 바꾸고 포크로 옮기는 모습을 보여 줍니다.
        if (work.kind !== 'place') design.workWithPallet(work);
        if (work.kind === 'pick' || work.kind === 'place') setTransfer(work);
    };
    /** 계획 모드의 지게차가 도착했을 때입니다. 직접 할 때처럼, 놓는 작업은 팔레트가 칸에 닿은 뒤에 반영합니다. */
    const startTaskWork = (work: ForkliftTaskWork) => {
        if (work.kind === 'place') placingTaskWorkRef.current = work;
        else design.runForkliftWork(work);
        if (work.kind === 'pick' || work.kind === 'place') setTransfer({ kind: work.kind, place: work.place });
    };
    const finishTransfer = (finishedTransfer: PalletTransfer) => {
        const placingTaskWork = placingTaskWorkRef.current;
        placingTaskWorkRef.current = null;
        if (placingTaskWork) design.runForkliftWork(placingTaskWork);
        else if (finishedTransfer.kind === 'place') design.workWithPallet(finishedTransfer);
        setTransfer(null);
    };
    const changeForkLevel = (nextLevel: number) => {
        if (nextLevel >= 0 && nextLevel <= maxForkLevel && !transfer) setChosenForkLevel(nextLevel);
    };

    const { pressedDirections, pressDirection, releaseDirection } = useForkliftDriving({
        canDrive: draft === null,
        isDriving,
        forkLevel,
        onStart: startDriving,
        onWork: workWithPallet,
        onChangeForkLevel: changeForkLevel,
    });

    const startDraft = (start: () => void) => {
        start();
        focusScene();
    };

    const handleSceneKeyDown = (event: KeyboardEvent) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (isDriving) {
            if (event.key === 'Escape') finishDriving();
            return;
        }
        if (!draft) {
            if (selectedEntry && (event.key === 'Delete' || event.key === 'Backspace')) {
                event.preventDefault();
                design.removeSelectedEntry();
            }
            return;
        }

        const step = event.shiftKey ? COARSE_STEP : GRID_STEP;
        const actions: Record<string, () => void> = {
            ArrowLeft: () => design.nudgeDraft(-step, 0),
            ArrowRight: () => design.nudgeDraft(step, 0),
            ArrowUp: () => design.nudgeDraft(0, -step),
            ArrowDown: () => design.nudgeDraft(0, step),
            Enter: design.placeDraft,
            Escape: design.cancelDraft,
            KeyR: design.rotateDraft,
        };
        // 한글 입력 상태에서도 R 키로 돌릴 수 있게 글자가 아닌 키 위치로 확인합니다.
        const action = actions[event.code === 'KeyR' ? event.code : event.key];
        if (!action) return;
        event.preventDefault();
        action();
    };

    const getStatus = (): ComponentProps<typeof PlacementStatus> => {
        if (placementIssue) return { tone: 'blocked', message: placementIssue };
        if (draft?.kind === 'door') {
            return { tone: 'placeable', message: '여기에 놓을 수 있습니다. 벽 쪽을 누르거나 문을 끌어 옮기세요.' };
        }
        if (draft) return { tone: 'placeable', message: '여기에 놓을 수 있습니다. 바닥을 누르거나 끌어 옮기세요.' };
        if (isDriving && isPickerNear) {
            return { tone: 'blocked', message: '피커가 가까이 있습니다. 부딪히지 않도록 더 다가가지 않습니다.' };
        }
        if (isDriving) return { tone: palletWork.work ? 'placeable' : 'guide', message: palletWork.message };
        if (forkliftActivity) return { tone: 'guide', message: forkliftActivity };
        if (plan.racks.length === 0) return { tone: 'guide', message: '랙 놓기를 눌러 배치를 시작해 보세요.' };
        return { tone: 'guide', message: '랙을 누르면 단수와 팔레트를 관리할 수 있습니다.' };
    };

    return (
        <div
            // 마우스로 누른 버튼에 포커스가 남으면 스페이스가 그 버튼을 다시 누르므로, 운전 중에는 3D 화면으로 돌려놓습니다.
            onPointerUp={(event) => {
                if (isDriving && event.pointerType === 'mouse') focusScene();
            }}
            className="w-full h-full flex flex-col text-[#1f2d3d] bg-linear-to-br from-[#e4eefa] to-[#f6efe9] scheme-light landscape:flex-row"
        >
            <div className="relative min-w-0 min-h-0 flex-1">
                <div
                    ref={sceneRef}
                    className="absolute inset-0 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[#2f6fc4]"
                    role="application"
                    aria-label="3D 창고. 방향키로 지게차를 움직입니다. 랙, 문, 장애물을 놓는 중에는 방향키로 옮기고, R로 돌리고, 엔터로 놓고, ESC로 그만둡니다."
                    tabIndex={0}
                    onKeyDown={handleSceneKeyDown}
                >
                    {isSupported ? (
                        <SceneErrorBoundary>
                            <Suspense
                                fallback={
                                    <p className="w-full h-full flex items-center justify-center text-lg" role="status">
                                        3D 창고를 짓고 있습니다…
                                    </p>
                                }
                            >
                                <WarehouseScene
                                    plan={plan}
                                    draft={draft}
                                    selectedEntry={selectedEntry}
                                    isPlaceable={!placementIssue}
                                    isDriving={isDriving}
                                    pressedDirections={pressedDirections}
                                    minute={clock.minute}
                                    isRunning={clock.isRunning}
                                    speed={clock.speed}
                                    forkLevel={isDriving ? forkLevel : 0}
                                    aimedPlace={aimedPlace}
                                    canWorkWithPallet={palletWork.work !== null}
                                    transfer={transfer}
                                    viewpoint={viewpoint}
                                    onChangeSpot={setSpot}
                                    onFinishTransfer={finishTransfer}
                                    onStartTaskWork={startTaskWork}
                                    onChangeForkliftActivity={setForkliftActivity}
                                    onGiveUpPickerTask={design.giveUpPickerTask}
                                    onTakeItems={design.takeItems}
                                    onShipItems={design.shipItems}
                                    onChangePickerNearness={setIsPickerNear}
                                    onMoveDraft={design.moveDraft}
                                    onPlaceDraft={design.placeDraft}
                                    onSelect={design.select}
                                />
                            </Suspense>
                        </SceneErrorBoundary>
                    ) : (
                        <p
                            className="w-full h-full px-5 flex items-center justify-center text-center text-lg leading-relaxed break-keep"
                            role="alert"
                        >
                            이 브라우저에서는 3D 화면을 그릴 수 없습니다. 브라우저를 업데이트하거나 다른 브라우저로 열어
                            주세요.
                        </p>
                    )}
                </div>

                <div className="pointer-events-none absolute inset-x-3 top-3">
                    <PlacementStatus {...getStatus()} />
                </div>

                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between">
                    <div
                        className="pointer-events-auto p-1 flex rounded-2xl bg-white shadow-[0_4px_16px_rgb(31_45_61/12%)]"
                        role="group"
                        aria-label="보는 방향"
                    >
                        {(isDriving ? DRIVING_VIEWPOINT_OPTIONS : DESIGN_VIEWPOINT_OPTIONS).map(
                            ({ kind, label, Icon }) => (
                                <button
                                    key={kind}
                                    className={clsx(
                                        'h-11 px-3 flex items-center gap-2 rounded-xl text-base cursor-pointer transition-colors focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none',
                                        viewpoint.kind === kind ? 'font-bold bg-[#e1ecfa]' : 'hover:bg-[#f0f5fb]',
                                    )}
                                    type="button"
                                    aria-pressed={viewpoint.kind === kind}
                                    onClick={() => setViewpoint({ kind })}
                                >
                                    <Icon className="size-5" aria-hidden="true" />
                                    {label}
                                </button>
                            ),
                        )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        {!isDriving && !draft && (
                            <button
                                className="pointer-events-auto h-13 px-4 flex items-center gap-2 rounded-2xl text-base font-semibold bg-white shadow-[0_4px_16px_rgb(31_45_61/12%)] cursor-pointer transition-colors hover:bg-[#f0f5fb] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                                type="button"
                                onClick={startDriving}
                            >
                                <Forklift className="size-5" aria-hidden="true" />
                                지게차 운전
                            </button>
                        )}
                        <button
                            className="pointer-events-auto h-13 px-4 flex items-center gap-2 rounded-2xl text-base bg-white shadow-[0_4px_16px_rgb(31_45_61/12%)] cursor-pointer transition-colors hover:bg-[#f0f5fb] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:text-[#6b7888] disabled:cursor-not-allowed motion-reduce:transition-none"
                            type="button"
                            disabled={!design.canUndo}
                            onClick={design.undo}
                        >
                            <Undo2 className="size-5" aria-hidden="true" />
                            되돌리기
                        </button>
                    </div>
                </div>
            </div>

            <aside className="h-[46%] flex flex-col rounded-t-3xl bg-white shadow-[0_0_32px_rgb(31_45_61/10%)] landscape:w-80 landscape:h-full landscape:rounded-none lg:landscape:w-96">
                <header className="px-5 pt-4 landscape:pt-6">
                    <h1 className="text-lg font-bold landscape:text-2xl">물류 창고 설계</h1>
                    <p className="text-base text-[#4a5a6c] tabular-nums">{formatSize(plan.size)}</p>
                </header>
                {draft && (
                    <PlacementPanel
                        draft={draft}
                        warehouseSize={plan.size}
                        isMoving={isMoving}
                        isPlaceable={!placementIssue}
                        onChangeDraft={design.changeDraft}
                        onNudge={design.nudgeDraft}
                        onRotate={design.rotateDraft}
                        onPlace={design.placeDraft}
                        onCancel={design.cancelDraft}
                    />
                )}
                {!draft && isDriving && (
                    <DrivingPanel
                        carriedPallet={plan.carriedPallet}
                        pressedDirections={pressedDirections}
                        onPress={pressDirection}
                        onRelease={releaseDirection}
                        forkLevel={forkLevel}
                        maxForkLevel={maxForkLevel}
                        workName={palletWork.work ? PALLET_WORK_NAMES[palletWork.work.kind] : '팔레트 작업'}
                        canWork={palletWork.work !== null && !transfer}
                        onChangeForkLevel={changeForkLevel}
                        onWork={workWithPallet}
                        onFinish={finishDriving}
                    />
                )}
                {!draft && !isDriving && (
                    <OverviewPanel
                        plan={plan}
                        selectedEntry={selectedEntry}
                        shippedQuantity={design.shippedQuantity}
                        clock={clock}
                        forkliftActivity={forkliftActivity}
                        onAddPickerTasks={design.addPickerTasks}
                        onRemovePickerTask={design.removePickerTask}
                        onAddForkliftTask={design.addForkliftTask}
                        onRemoveForkliftTask={design.removeForkliftTask}
                        onChangePickerCount={design.changePickerCount}
                        onAdd={(kind) => startDraft(() => design.startAdding(kind))}
                        onSelect={design.select}
                        onChangeForklift={design.changeForklift}
                        onChangeSize={design.changeSize}
                        onUploadPlan={design.uploadPlan}
                    >
                        {selectedEntry && (
                            <SelectedEntry
                                entry={selectedEntry}
                                warehouseHeight={plan.size.height}
                                nextPalletId={getNextPalletId(plan)}
                                removalIssue={design.removalIssue}
                                onChangeRack={design.changeRack}
                                onMove={() => startDraft(() => design.startMoving(selectedEntry))}
                                onRemove={design.removeSelectedEntry}
                            />
                        )}
                    </OverviewPanel>
                )}
            </aside>
        </div>
    );
}
