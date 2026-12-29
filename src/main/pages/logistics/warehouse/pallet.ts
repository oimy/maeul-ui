import { getSlotKey, type Rack, type WarehousePlan } from './warehouse';

/** 팔레트에 담긴 물건입니다. 무게의 단위는 kg입니다. */
export interface PalletCargo {
    productName: string;
    unitWeight: number;
    quantity: number;
    /** 팔레트를 가득 채웠을 때의 개수입니다. 남은 비율로 화물의 높이를 정합니다. */
    maxQuantity: number;
    /** 화물 상자의 색을 정하는 번호입니다. */
    colorIndex: number;
}

export interface CarriedPallet extends PalletCargo {
    id: number;
}

/** 랙의 한 칸에 놓인 팔레트입니다. level과 slot은 0부터 셉니다. */
export interface Pallet extends CarriedPallet {
    level: number;
    slot: number;
}

export const PALLET_BASE_WEIGHT = 25;
export const PALLET_COLOR_COUNT = 4;
export const CARGO_LIMITS = {
    productNameLength: 30,
    unitWeight: { min: 0.1, max: 1000 },
    maxQuantity: { min: 1, max: 9999 },
};

const FULL_LOAD_HEIGHT = 130;

const SAMPLE_PRODUCTS = [
    { productName: '생수 2L 6입', unitWeight: 12.3, maxQuantity: 60 },
    { productName: '라면 40입', unitWeight: 5.2, maxQuantity: 48 },
    { productName: '화장지 30롤', unitWeight: 4.5, maxQuantity: 24 },
    { productName: '세탁세제 3L 4입', unitWeight: 13, maxQuantity: 45 },
    { productName: '쌀 10kg', unitWeight: 10, maxQuantity: 80 },
    { productName: '커피믹스 8갑', unitWeight: 6.4, maxQuantity: 64 },
];

export const SAMPLE_PRODUCT_COUNT = SAMPLE_PRODUCTS.length;

/** 번호마다 정해진 예시 물건을 가득 담습니다. */
export function createSampleCargo(sampleNumber: number): PalletCargo {
    const product = SAMPLE_PRODUCTS[sampleNumber % SAMPLE_PRODUCTS.length];
    return { ...product, quantity: product.maxQuantity, colorIndex: sampleNumber % PALLET_COLOR_COUNT };
}

export const getPalletWeight = ({ unitWeight, quantity }: Pick<PalletCargo, 'unitWeight' | 'quantity'>) =>
    PALLET_BASE_WEIGHT + unitWeight * quantity;

export const formatWeight = (weight: number) => `${weight.toLocaleString(undefined, { maximumFractionDigits: 1 })}kg`;

/** 남은 물건이 줄어들수록 낮아집니다. 단위는 cm입니다. */
export const getCargoHeight = ({ quantity, maxQuantity }: PalletCargo) => (FULL_LOAD_HEIGHT * quantity) / maxQuantity;

export function getNextPalletId({ racks, carriedPallet }: WarehousePlan) {
    let lastId = carriedPallet?.id ?? 0;
    for (const { pallets } of racks) {
        for (const { id } of pallets) lastId = Math.max(lastId, id);
    }
    return lastId + 1;
}

/** 이미 놓인 팔레트는 그대로 두고, 빈칸에만 예시 물건을 담은 팔레트를 놓습니다. */
export function fillRack(rack: Rack, firstPalletId: number): Rack {
    const usedSlots = new Set(rack.pallets.map(getSlotKey));
    const pallets = [...rack.pallets];
    let palletId = firstPalletId;
    for (let level = 0; level < rack.levelCount; level++) {
        for (let slot = 0; slot < rack.palletCount; slot++) {
            if (usedSlots.has(getSlotKey({ level, slot }))) continue;
            pallets.push({ ...createSampleCargo(palletId), id: palletId, level, slot });
            palletId++;
        }
    }
    return { ...rack, pallets };
}

/** 남은 것보다 많이 꺼낼 수는 없습니다. */
const takeItems = <T extends CarriedPallet>(pallet: T, takenQuantity: number): T => ({
    ...pallet,
    quantity: Math.max(0, pallet.quantity - takenQuantity),
});

export function takeFromRack(rack: Rack, palletId: number, takenQuantity: number): Rack {
    if (!rack.pallets.some(({ id }) => id === palletId)) return rack;
    const pallets = rack.pallets.map((pallet) => (pallet.id === palletId ? takeItems(pallet, takenQuantity) : pallet));
    return { ...rack, pallets };
}

/** 되돌리기 기록에서는 같은 팔레트가 지게차에 실려 있을 수도 있어 함께 찾습니다. */
export function takeFromPallet(plan: WarehousePlan, palletId: number, takenQuantity: number): WarehousePlan {
    const { carriedPallet, racks } = plan;
    return {
        ...plan,
        racks: racks.map((rack) => takeFromRack(rack, palletId, takenQuantity)),
        carriedPallet: carriedPallet?.id === palletId ? takeItems(carriedPallet, takenQuantity) : carriedPallet,
    };
}
