interface FieldGroup {
    creatorLabel: string;
    activity: string;
}

export interface Field {
    name: string;
    creatorCount: number;
    soldArtworkCount: number;
    group: FieldGroup;
}

const ART: FieldGroup = {
    creatorLabel: '작가',
    activity: '등록했습니다',
};

const DESIGN: FieldGroup = {
    creatorLabel: '디자이너',
    activity: '납품했습니다',
};

export const FIELDS = {
    watercolor: { name: '수채화', creatorCount: 912, soldArtworkCount: 1967, group: ART },
    oil: { name: '유화', creatorCount: 746, soldArtworkCount: 1284, group: ART },
    acrylic: { name: '아크릴', creatorCount: 538, soldArtworkCount: 903, group: ART },
    drawing: { name: '드로잉', creatorCount: 421, soldArtworkCount: 1152, group: ART },
    pastel: { name: '파스텔', creatorCount: 263, soldArtworkCount: 418, group: ART },
    web: { name: '웹 페이지', creatorCount: 468, soldArtworkCount: 1820, group: DESIGN },
    poster: { name: '포스터', creatorCount: 352, soldArtworkCount: 1536, group: DESIGN },
    branding: { name: '브랜딩', creatorCount: 297, soldArtworkCount: 974, group: DESIGN },
    illustration: { name: '일러스트', creatorCount: 241, soldArtworkCount: 1267, group: DESIGN },
    packaging: { name: '산업', creatorCount: 134, soldArtworkCount: 618, group: DESIGN },
} satisfies Record<string, Field>;
