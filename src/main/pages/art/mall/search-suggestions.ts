export const RECOMMENDED_KEYWORDS = ['고양이', '꽃', '노을', '마을', '화분', '책', '캔버스', '산'];

interface PopularKeyword {
    keyword: string;
    trend: 'up' | 'down' | 'same' | 'new';
}

// 검색 기록을 모으는 서버가 아직 없어 지어낸 순위입니다. 앞에 있을수록 순위가 높습니다.
export const POPULAR_KEYWORDS: PopularKeyword[] = [
    { keyword: '고래', trend: 'up' },
    { keyword: '라벤더', trend: 'new' },
    { keyword: '선인장', trend: 'down' },
    { keyword: '수영장', trend: 'up' },
    { keyword: '레몬', trend: 'same' },
    { keyword: '연꽃', trend: 'up' },
    { keyword: '텐트', trend: 'new' },
    { keyword: '자전거', trend: 'down' },
];
