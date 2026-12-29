import { createSampleCargo, SAMPLE_PRODUCT_COUNT, type CarriedPallet, type Pallet, type PalletCargo } from './pallet';
import { applyPalletWork, type PalletPlace } from './pallet-work';
import type { Rack, WarehousePlan } from './warehouse';

/** 시각은 자정부터 센 분입니다. */
export const LAST_MINUTE = 24 * 60 - 1;
export const MAX_TASK_COUNT = 200;

/** 피커 한 명이 정해진 시각부터 가져갈 물건입니다. quantity는 아직 가져가지 않은 개수입니다. */
export interface PickerTask {
    id: number;
    startMinute: number;
    pickerId: number;
    productName: string;
    quantity: number;
}

/** 랙에 있거나 지게차에 실린 팔레트, 또는 문에서 새로 들여올 팔레트입니다. */
export type PalletSource = { kind: 'stored'; palletId: number } | { kind: 'inbound'; cargo: PalletCargo };

/** 지게차가 정해진 시각부터 팔레트를 랙의 칸으로 옮기는 계획입니다. */
export interface ForkliftTask {
    id: number;
    startMinute: number;
    source: PalletSource;
    destination: PalletPlace;
}

/** 계획 모드의 지게차가 하는 작업입니다. 계획에 없던 팔레트를 치울 때는 taskId가 null입니다. */
export type ForkliftTaskWork =
    | { kind: 'load'; taskId: number; cargo: PalletCargo }
    | { kind: 'pick'; taskId: number; palletId: number; place: PalletPlace }
    | { kind: 'place'; taskId: number | null; palletId: number; place: PalletPlace }
    /** 팔레트가 이미 놓을 칸에 있어 더 할 일이 없습니다. */
    | { kind: 'finish'; taskId: number };

export const formatMinute = (minute: number) =>
    `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`;

/** `HH:MM`이 아니면 null입니다. */
export function parseMinute(text: string) {
    const [, hours, minutes] = /^(\d{2}):(\d{2})/.exec(text) ?? [];
    const minute = Number(hours) * 60 + Number(minutes);
    return minute >= 0 && minute <= LAST_MINUTE ? minute : null;
}

export const getNextTaskId = (tasks: { id: number }[]) => Math.max(0, ...tasks.map(({ id }) => id)) + 1;

export const sortTasks = <T extends { id: number; startMinute: number }>(tasks: T[]) =>
    [...tasks].sort((a, b) => a.startMinute - b.startMinute || a.id - b.id);

/** 시작할 시각이 된 계획을 먼저 할 것부터 늘어놓습니다. */
export const listDueTasks = <T extends { id: number; startMinute: number }>(tasks: T[], minute: number) =>
    sortTasks(tasks.filter(({ startMinute }) => startMinute <= minute));

export const formatPlace = ({ rackId, level, slot }: PalletPlace) => `랙 ${rackId} ${level + 1}단 ${slot + 1}번 칸`;

export const findPalletAt = (racks: Rack[], { rackId, level, slot }: PalletPlace) =>
    racks.find(({ id }) => id === rackId)?.pallets.find((pallet) => pallet.level === level && pallet.slot === slot);

export function findShelvedPallet(racks: Rack[], palletId: number): { pallet: Pallet; place: PalletPlace } | null {
    for (const { id: rackId, pallets } of racks) {
        const pallet = pallets.find(({ id }) => id === palletId);
        if (pallet) return { pallet, place: { rackId, level: pallet.level, slot: pallet.slot } };
    }
    return null;
}

export const listPlaces = (racks: Rack[]): PalletPlace[] =>
    racks.flatMap(({ id: rackId, levelCount, palletCount }) =>
        Array.from({ length: levelCount * palletCount }, (_, index) => ({
            rackId,
            level: Math.floor(index / palletCount),
            slot: index % palletCount,
        })),
    );

const keepFirstPerProduct = <T extends PalletCargo>(cargos: T[]) =>
    [...new Map([...cargos].reverse().map((cargo) => [cargo.productName, cargo])).values()].reverse();

/** 창고에 있거나 지게차 계획으로 들어올 물건입니다. */
export function listAvailableProducts({ racks, carriedPallet, forkliftTasks }: WarehousePlan): PalletCargo[] {
    const cargos: PalletCargo[] = racks.flatMap(({ pallets }) => pallets);
    if (carriedPallet) cargos.push(carriedPallet);
    for (const { source } of forkliftTasks) if (source.kind === 'inbound') cargos.push(source.cargo);
    return keepFirstPerProduct(cargos.filter(({ quantity }) => quantity > 0));
}

/** 새로 들여올 수 있는 물건입니다. 창고에서 쓰는 물건과 예시 물건을 가득 담아 들여옵니다. */
export const listInboundCargos = (plan: WarehousePlan): PalletCargo[] =>
    keepFirstPerProduct([
        ...listAvailableProducts(plan),
        ...Array.from({ length: SAMPLE_PRODUCT_COUNT }, (_, index) => createSampleCargo(index)),
    ]).map(({ productName, unitWeight, maxQuantity, colorIndex }) => ({
        productName,
        unitWeight,
        maxQuantity,
        colorIndex,
        quantity: maxQuantity,
    }));

/** 랙이나 팔레트, 피커가 사라져 더는 할 수 없는 계획을 뺍니다. */
export function dropImpossibleTasks(plan: WarehousePlan): WarehousePlan {
    const { racks, carriedPallet, pickerCount } = plan;
    const pickerTasks = plan.pickerTasks.filter(({ pickerId }) => pickerId <= pickerCount);
    const forkliftTasks = plan.forkliftTasks.filter(({ source, destination }) => {
        const rack = racks.find(({ id }) => id === destination.rackId);
        const hasPlace = rack && destination.level < rack.levelCount && destination.slot < rack.palletCount;
        const hasPallet =
            source.kind === 'inbound' ||
            carriedPallet?.id === source.palletId ||
            findShelvedPallet(racks, source.palletId) !== null;
        return hasPlace && hasPallet;
    });
    const isUnchanged =
        pickerTasks.length === plan.pickerTasks.length && forkliftTasks.length === plan.forkliftTasks.length;
    return isUnchanged ? plan : { ...plan, pickerTasks, forkliftTasks };
}

export const removePickerTask = (plan: WarehousePlan, taskId: number): WarehousePlan => ({
    ...plan,
    pickerTasks: plan.pickerTasks.filter(({ id }) => id !== taskId),
});

export const removeForkliftTask = (plan: WarehousePlan, taskId: number | null): WarehousePlan => ({
    ...plan,
    forkliftTasks: plan.forkliftTasks.filter(({ id }) => id !== taskId),
});

/** 피커가 가져간 만큼 계획의 개수를 줄이고, 다 가져갔으면 계획을 지웁니다. */
export const advancePickerTask = (plan: WarehousePlan, taskId: number, takenQuantity: number): WarehousePlan => ({
    ...plan,
    pickerTasks: plan.pickerTasks
        .map((task) => (task.id === taskId ? { ...task, quantity: task.quantity - takenQuantity } : task))
        .filter(({ quantity }) => quantity > 0),
});

/**
 * 계획 모드의 지게차가 한 작업을 반영합니다. 되돌리기 기록에도 똑같이 적용하므로,
 * 그 계획이나 팔레트가 없는 설계는 그대로 둡니다.
 */
export function applyForkliftTaskWork(
    plan: WarehousePlan,
    work: ForkliftTaskWork,
    loadedPalletId: number,
): WarehousePlan {
    const unchangedPlan = { ...plan };
    const task = plan.forkliftTasks.find(({ id }) => id === work.taskId);
    if (work.taskId !== null && !task) return unchangedPlan;

    switch (work.kind) {
        case 'finish':
            return removeForkliftTask(plan, work.taskId);
        case 'load': {
            if (!task || plan.carriedPallet) return unchangedPlan;
            const carriedPallet: CarriedPallet = { ...work.cargo, id: loadedPalletId };
            const loadedTask: ForkliftTask = { ...task, source: { kind: 'stored', palletId: loadedPalletId } };
            return {
                ...plan,
                carriedPallet,
                forkliftTasks: plan.forkliftTasks.map((otherTask) => (otherTask === task ? loadedTask : otherTask)),
            };
        }
        case 'pick':
            if (findPalletAt(plan.racks, work.place)?.id !== work.palletId) return unchangedPlan;
            return applyPalletWork(plan, { kind: 'pick', place: work.place }) ?? unchangedPlan;
        case 'place': {
            if (plan.carriedPallet?.id !== work.palletId) return unchangedPlan;
            const placedPlan = applyPalletWork(plan, { kind: 'place', place: work.place });
            return placedPlan ? removeForkliftTask(placedPlan, work.taskId) : unchangedPlan;
        }
    }
}

/** 지금 할 수 있는 작업입니다. 할 수 없으면 work가 null이고, 이유가 있으면 message에 담습니다. */
export interface ForkliftDecision {
    work: ForkliftTaskWork | null;
    message: string | null;
}

/** 시각이 된 계획에서 지게차가 다음에 할 작업을 고릅니다. 막힌 계획은 건너뛰고 뒤의 것을 먼저 합니다. */
export function decideForkliftWork(
    plan: WarehousePlan,
    minute: number,
    isUnreachable: (place: PalletPlace) => boolean,
): ForkliftDecision {
    const { racks, carriedPallet, forkliftTasks } = plan;
    const dueTasks = listDueTasks(forkliftTasks, minute);

    if (carriedPallet) {
        const carriedTask = sortTasks(forkliftTasks).find(
            ({ source }) => source.kind === 'stored' && source.palletId === carriedPallet.id,
        );
        const palletId = carriedPallet.id;
        if (carriedTask) {
            const { id: taskId, destination } = carriedTask;
            const placeName = formatPlace(destination);
            if (findPalletAt(racks, destination)) {
                return { work: null, message: `${placeName}에 다른 팔레트가 있어 기다립니다.` };
            }
            if (isUnreachable(destination)) {
                return { work: null, message: `${placeName}까지 지게차가 돌아 들어갈 길이 없습니다.` };
            }
            return {
                work: { kind: 'place', taskId, palletId, place: destination },
                message: `팔레트 ${palletId}번을 ${placeName}에 놓으러 갑니다.`,
            };
        }
        if (dueTasks.length === 0) return { work: null, message: null };

        // 직접 운전하다 싣고 남긴 팔레트는 다음 계획을 위해 빈칸에 내려놓습니다.
        const reservedPlaces = new Set(forkliftTasks.map(({ destination }) => formatPlace(destination)));
        const emptyPlace = listPlaces(racks).find(
            (place) => !findPalletAt(racks, place) && !reservedPlaces.has(formatPlace(place)) && !isUnreachable(place),
        );
        return emptyPlace
            ? {
                  work: { kind: 'place', taskId: null, palletId, place: emptyPlace },
                  message: `실려 있던 팔레트를 ${formatPlace(emptyPlace)}에 먼저 내려놓습니다.`,
              }
            : { work: null, message: '실려 있는 팔레트를 내려놓을 빈칸이 없습니다.' };
    }

    let blockedMessage: string | null = null;
    const waitingPalletIds = new Set<number>();
    for (const { id: taskId, source, destination } of dueTasks) {
        const placeName = formatPlace(destination);
        const shelved = source.kind === 'stored' ? findShelvedPallet(racks, source.palletId) : null;
        if (source.kind === 'stored' && (!shelved || waitingPalletIds.has(source.palletId))) continue;

        const occupant = findPalletAt(racks, destination);
        if (shelved && occupant?.id === shelved.pallet.id) {
            return { work: { kind: 'finish', taskId }, message: null };
        }
        if (occupant || isUnreachable(destination) || (shelved && isUnreachable(shelved.place))) {
            if (shelved) waitingPalletIds.add(shelved.pallet.id);
            blockedMessage ??= occupant
                ? `${placeName}에 다른 팔레트가 있어 기다립니다.`
                : `${placeName}으로 옮길 때 지게차가 돌아 들어갈 길이 없습니다.`;
            continue;
        }
        if (source.kind === 'inbound') {
            return {
                work: { kind: 'load', taskId, cargo: source.cargo },
                message: `'${source.cargo.productName}' 팔레트를 실으러 문으로 갑니다.`,
            };
        }
        if (shelved) {
            return {
                work: { kind: 'pick', taskId, palletId: source.palletId, place: shelved.place },
                message: `팔레트 ${source.palletId}번을 가지러 ${formatPlace(shelved.place)}으로 갑니다.`,
            };
        }
    }
    return { work: null, message: blockedMessage };
}
