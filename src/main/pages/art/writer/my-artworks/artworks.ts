import persimmonHouseImage from '@assets/artworks/persimmon-house.jpg';
import winterLighthouseImage from '@assets/artworks/winter-lighthouse.jpg';
import { type Artwork, ARTWORKS } from '@pages/art/mall/artworks';
import type { FieldId } from '@pages/art/mall/field-options';

interface Sale {
    id: string;
    soldDate: string;
    quantity: number;
}

/** 날짜는 모두 'YYYY-MM-DD'입니다. */
export interface MyArtwork extends Omit<Artwork, 'artistName' | 'field'> {
    fieldId: FieldId;
    registeredDate: string;
    /** 새로 올려 아직 전시에 걸리지 않은 작품입니다. */
    isReviewing: boolean;
    /** 최근에 판매된 순서입니다. */
    sales: Sale[];
}

export type ArtworkStatus = 'reviewing' | 'onSale' | 'soldOut';

export const getArtworkStatus = ({ isReviewing, stockCount }: MyArtwork): ArtworkStatus => {
    if (isReviewing) return 'reviewing';
    return stockCount === 0 ? 'soldOut' : 'onSale';
};

export const getSoldCount = ({ sales }: MyArtwork) => sales.reduce((count, { quantity }) => count + quantity, 0);

export const getSoldPrice = (artwork: MyArtwork) => getSoldCount(artwork) * artwork.price;

/** 전시에 걸린 작품은 제목, 가격, 남은 수량을 전시와 똑같이 보여줍니다. */
const getMallArtwork = (artworkId: string) => {
    const artwork = ARTWORKS.find(({ id }) => id === artworkId);
    if (!artwork) throw new Error(`전시에 없는 작품입니다: ${artworkId}`);
    return artwork;
};

/** 체험 계정이 그동안 올린 작품입니다. */
export const PAST_ARTWORKS: MyArtwork[] = [
    {
        ...getMallArtwork('moonlit-pond'),
        fieldId: 'pastel',
        registeredDate: '2026-11-18',
        isReviewing: false,
        sales: [],
    },
    {
        ...getMallArtwork('wheat-field'),
        fieldId: 'pastel',
        registeredDate: '2026-09-02',
        isReviewing: false,
        sales: [{ id: 'wheat-field-1', soldDate: '2026-10-11', quantity: 1 }],
    },
    {
        id: 'winter-lighthouse',
        title: '첫눈 오는 등대',
        fieldId: 'illustration',
        image: winterLighthouseImage,
        imageWidth: 1240,
        imageHeight: 880,
        imageAlt: '눈 내리는 저녁 바다를 등대 불빛이 비추는 그림',
        description:
            '첫눈이 온다는 소식에 막차를 타고 간 바닷가입니다. 돌아오는 배가 길을 잃지 않게 불빛을 조금 더 넓게 칠했습니다.',
        price: 32_000,
        material: '고급 용지에 디지털 인쇄',
        size: '50 × 35cm',
        stockCount: 0,
        delivery: 'parcel',
        registeredDate: '2026-01-14',
        isReviewing: false,
        sales: [
            { id: 'winter-lighthouse-3', soldDate: '2026-06-20', quantity: 5 },
            { id: 'winter-lighthouse-2', soldDate: '2026-03-08', quantity: 3 },
            { id: 'winter-lighthouse-1', soldDate: '2026-01-29', quantity: 2 },
        ],
    },
    {
        id: 'persimmon-house',
        title: '감나무 집',
        fieldId: 'pastel',
        image: persimmonHouseImage,
        imageWidth: 960,
        imageHeight: 1200,
        imageAlt: '감이 주렁주렁 열린 나무 뒤로 불 켜진 시골집이 보이는 그림',
        description: '할머니 댁 마당의 감나무입니다. 까치 몫으로 남겨 둔 감까지 하나씩 세어 가며 문질러 칠했습니다.',
        price: 190_000,
        material: '종이에 소프트 파스텔',
        size: '40 × 50cm',
        stockCount: 0,
        delivery: 'parcel',
        registeredDate: '2025-10-27',
        isReviewing: false,
        sales: [{ id: 'persimmon-house-1', soldDate: '2025-12-05', quantity: 1 }],
    },
];
