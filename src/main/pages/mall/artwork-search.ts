import type { Artwork } from './artworks';
import type { FieldId } from './field-options';

export interface SearchConditions {
    /** 검색창에 직접 적은 글자입니다. */
    keyword: string;
    /** 상세 검색에서 고른 추천 검색어와 인기 검색어입니다. */
    pickedKeywords: string[];
    fieldIds: FieldId[];
}

export const EMPTY_CONDITIONS: SearchConditions = { keyword: '', pickedKeywords: [], fieldIds: [] };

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

const hasKeyword = ({ title, artistName, field, material, imageAlt }: Artwork, keyword: string) =>
    [title, artistName, field.name, material, imageAlt].some((text) =>
        normalizeText(text).includes(normalizeText(keyword)),
    );

/** 고른 검색어는 하나만 맞아도 되고, 직접 적은 검색어는 반드시 맞아야 합니다. */
export const searchArtworks = (
    artworks: Artwork[],
    { keyword, pickedKeywords }: Pick<SearchConditions, 'keyword' | 'pickedKeywords'>,
) =>
    artworks.filter(
        (artwork) =>
            hasKeyword(artwork, keyword) &&
            (pickedKeywords.length === 0 || pickedKeywords.some((picked) => hasKeyword(artwork, picked))),
    );

export const sortArtworks = (artworks: Artwork[], sortId: SortId) => artworks.toSorted(COMPARE_ARTWORKS[sortId]);
