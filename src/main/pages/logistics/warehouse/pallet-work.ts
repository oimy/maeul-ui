import { FORK_LENGTH, getChassisLength, getForward, INWARD_HEADINGS, type ForkliftPose } from './drive-forklift';
import { createSampleCargo, getNextPalletId, type Pallet } from './pallet';
import {
    FORKLIFTS,
    getApronArea,
    getDoorsOfKind,
    getEntranceArea,
    getSlotCenter,
    getSlotWidth,
    RACK_DEPTH,
    type FloorArea,
    type Rack,
    type WarehousePlan,
} from './warehouse';

/** 지게차가 지금 팔레트를 다룰 수 있는 곳입니다. */
export type ForkliftSpot = { kind: 'slot'; rackId: number; slot: number } | { kind: 'door'; doorId: number };

export interface PalletPlace {
    rackId: number;
    slot: number;
    level: number;
}

/** 랙과 포크 사이에서 팔레트를 옮기는 작업입니다. */
export interface PalletTransfer {
    kind: 'pick' | 'place';
    place: PalletPlace;
}

export type PalletWork = PalletTransfer | { kind: 'load' | 'unload' };

export const PALLET_WORK_NAMES: Record<PalletWork['kind'], string> = {
    pick: '팔레트 빼기',
    place: '팔레트 놓기',
    load: '새 팔레트 싣기',
    unload: '팔레트 내보내기',
};

const MAX_ANGLE_COSINE = Math.cos(Math.PI / 9);
/** 포크 끝이 랙에 이만큼 가까우면 닿은 것으로 봅니다. */
const REACH_MARGIN = 50;

const isInside = ({ x, z }: { x: number; z: number }, area: FloorArea) =>
    x >= area.x && x <= area.x + area.width && z >= area.z && z <= area.z + area.depth;

export function findForkliftSpot(pose: ForkliftPose, plan: WarehousePlan): ForkliftSpot | null {
    const forklift = FORKLIFTS[plan.forkliftKind];
    const forward = getForward(pose.heading);
    const halfLength = getChassisLength(forklift) / 2;
    const front = { x: pose.x + forward.x * halfLength, z: pose.z + forward.z * halfLength };

    let nearestSpot: ForkliftSpot | null = null;
    let nearestDistance = Infinity;
    for (const rack of plan.racks) {
        const inward = getForward(INWARD_HEADINGS[rack.facing]);
        if (forward.x * inward.x + forward.z * inward.z < MAX_ANGLE_COSINE) continue;

        for (let slot = 0; slot < rack.palletCount; slot++) {
            const center = getSlotCenter(rack, slot);
            const toSlot = { x: center.x - front.x, z: center.z - front.z };
            const distance = toSlot.x * inward.x + toSlot.z * inward.z - RACK_DEPTH / 2;
            const sideOffset = Math.abs(toSlot.x * inward.z - toSlot.z * inward.x);
            const isReachable = distance > -REACH_MARGIN / 2 && distance <= FORK_LENGTH + REACH_MARGIN;
            if (isReachable && sideOffset <= getSlotWidth(rack) / 2 && distance < nearestDistance) {
                nearestSpot = { kind: 'slot', rackId: rack.id, slot };
                nearestDistance = distance;
            }
        }
    }
    if (nearestSpot) return nearestSpot;

    const door = getDoorsOfKind(plan, 'forklift').find(
        (candidate) =>
            isInside(pose, getEntranceArea(candidate, plan.size, forklift)) ||
            isInside(pose, getApronArea(candidate, plan.size)),
    );
    return door ? { kind: 'door', doorId: door.id } : null;
}

const findPallet = ({ pallets }: Rack, { slot, level }: Pick<PalletPlace, 'slot' | 'level'>) =>
    pallets.find((pallet) => pallet.slot === slot && pallet.level === level);

/** 지금 자리와 포크 높이에서 할 수 있는 작업과 안내 문구입니다. 할 수 없으면 work가 null입니다. */
export function getPalletWork(
    spot: ForkliftSpot | null,
    level: number,
    plan: WarehousePlan,
): { work: PalletWork | null; message: string } {
    const isCarrying = plan.carriedPallet !== null;
    if (spot?.kind === 'door') {
        return isCarrying
            ? { work: { kind: 'unload' }, message: '팔레트를 문밖으로 내보내거나, 랙으로 옮길 수 있습니다.' }
            : { work: { kind: 'load' }, message: '문 앞입니다. 새 팔레트를 실을 수 있습니다.' };
    }

    const rack = spot && plan.racks.find(({ id }) => id === spot.rackId);
    if (!spot || !rack) {
        const message = isCarrying
            ? '팔레트를 놓을 랙의 앞면을 보고 다가가세요.'
            : '랙의 앞면을 보고 다가가거나, 문 앞에서 새 팔레트를 실으세요.';
        return { work: null, message };
    }

    const shelfName = `랙 ${rack.id}의 ${level + 1}단`;
    if (level >= rack.levelCount) {
        return { work: null, message: `랙 ${rack.id}에는 ${level + 1}단이 없습니다. 포크를 내려 주세요.` };
    }
    const place = { rackId: rack.id, slot: spot.slot, level };
    if (findPallet(rack, place)) {
        return isCarrying
            ? { work: null, message: `${shelfName}에는 이미 팔레트가 있습니다. 다른 단이나 옆 칸을 골라 주세요.` }
            : { work: { kind: 'pick', place }, message: `${shelfName}에서 팔레트를 뺄 수 있습니다.` };
    }
    return isCarrying
        ? { work: { kind: 'place', place }, message: `${shelfName}에 팔레트를 놓을 수 있습니다.` }
        : { work: null, message: `${shelfName}은 비어 있습니다. 포크 높이를 바꿔 보세요.` };
}

/** 작업한 뒤의 설계입니다. 그사이 랙이 사라지는 등 할 수 없게 됐으면 null입니다. */
export function applyPalletWork(plan: WarehousePlan, work: PalletWork): WarehousePlan | null {
    if (!('place' in work)) {
        const isLoading = work.kind === 'load';
        if (isLoading === (plan.carriedPallet !== null)) return null;
        const id = getNextPalletId(plan);
        return { ...plan, carriedPallet: isLoading ? { ...createSampleCargo(id), id } : null };
    }

    const { rackId, slot, level } = work.place;
    const rack = plan.racks.find(({ id }) => id === rackId);
    if (!rack || level >= rack.levelCount || slot >= rack.palletCount) return null;

    const shelvedPallet = findPallet(rack, work.place);
    const replacePallets = (pallets: Pallet[]) =>
        plan.racks.map((otherRack) => (otherRack.id === rackId ? { ...rack, pallets } : otherRack));
    if (work.kind === 'pick') {
        if (!shelvedPallet || plan.carriedPallet) return null;
        return {
            ...plan,
            carriedPallet: shelvedPallet,
            racks: replacePallets(rack.pallets.filter((pallet) => pallet !== shelvedPallet)),
        };
    }
    if (shelvedPallet || !plan.carriedPallet) return null;
    const placedPallet = { ...plan.carriedPallet, level, slot };
    return { ...plan, carriedPallet: null, racks: replacePallets([...rack.pallets, placedPallet]) };
}
