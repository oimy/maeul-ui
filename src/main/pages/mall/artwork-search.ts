import type { Artwork } from './artworks';

export const SORT_OPTIONS = [
    { id: 'new', name: '최근 등록순' },
    { id: 'low-price', name: '낮은 가격순' },
    { id: 'high-price', name: '높은 가격순' },
    { id: 'title', name: '작품 이름순' },
] as const;

export type SortId = (typeof SORT_OPTIONS)[number]['id'];

const COMPARE_ARTWORKS: Record<SortId, (first: Artwork, second: Artwork) => number> = {
    // 정렬은 순서를 유지하므로, 0이면 목록에 적힌 순서 그대로입니다.
    new: () => 0,
    'low-price': (first, second) => first.price - second.price,
    'high-price': (first, second) => second.price - first.price,
    title: (first, second) => first.title.localeCompare(second.title, 'ko'),
};

/** 띄어쓰기를 다르게 적어도 찾을 수 있게 합니다. */
const normalizeText = (text: string) => text.toLowerCase().replace(/\s/g, '');

export const searchArtworks = (artworks: Artwork[], keyword: string) => {
    const normalizedKeyword = normalizeText(keyword);
    return artworks.filter(({ title, artistName, field, material }) =>
        [title, artistName, field.name, material].some((text) => normalizeText(text).includes(normalizedKeyword)),
    );
};

export const sortArtworks = (artworks: Artwork[], sortId: SortId) => artworks.toSorted(COMPARE_ARTWORKS[sortId]);
