export type ServiceId = 'weekly-artist' | 'live-auction' | 'warm-art';

interface Service {
    id: ServiceId;
    name: string;
    summary: string;
    description: string;
    features: { name: string; description: string }[];
}

export const UPCOMING_SERVICES: Service[] = [
    {
        id: 'weekly-artist',
        name: '금주의 작가',
        summary: '새로 등록한 작가를 직접 만나고 돌아와 쓰는 주간 잡지입니다.',
        description:
            '작품만 봐서는 알 수 없는 이야기가 있습니다. 매주 한 명씩 새로 등록한 작가의 작업실을 찾아가 인터뷰하고, 사진과 글을 잡지처럼 엮어 게시물로 전합니다.',
        features: [
            { name: '작업실 인터뷰', description: '그림을 시작한 계기와 하루, 지금 그리는 작품을 직접 묻고 듣습니다.' },
            { name: '잡지처럼 읽는 글', description: '큰 사진과 인용구, 작업 과정을 한 편의 기사로 편집합니다.' },
            { name: '작품으로 이어지기', description: '글에 나온 작품을 바로 살펴보고 장바구니에 담을 수 있습니다.' },
            { name: '지난 호 모아보기', description: '이전에 만난 작가들을 호수와 분야별로 다시 찾아 읽습니다.' },
        ],
    },
    {
        id: 'live-auction',
        name: '실시간 경매',
        summary: '경매를 희망한 작품의 진행 현황을 보고 바로 입찰하는 곳입니다.',
        description:
            '작가가 경매를 희망한 작품은 정해진 시간 동안 경매로 판매합니다. 현재 가격과 남은 시간이 실시간으로 바뀌고, 마감 때 가장 높은 금액을 제시한 분이 작품을 가져갑니다.',
        features: [
            { name: '실시간 진행 현황', description: '현재 가격, 남은 시간, 입찰 횟수가 새로고침 없이 갱신됩니다.' },
            { name: '간편한 입찰', description: '정해진 단위로 금액을 올려 입찰하고, 확인 단계를 거쳐 실수를 막습니다.' },
            { name: '입찰 알림', description: '더 높은 금액이 나오거나 마감이 가까워지면 알려 드립니다.' },
            { name: '투명한 기록', description: '시작 가격부터 낙찰까지의 입찰 기록을 누구나 볼 수 있습니다.' },
        ],
    },
    {
        id: 'warm-art',
        name: '따뜻한 아트',
        summary: '작품 수익금의 일부가 어디로 전달되었는지 보여주는 현황판입니다.',
        description:
            '마을에서 작품이 판매되면 수익금의 일부를 신입 작가, 학생, 예술을 꿈꾸는 이웃에게 전합니다. 어떤 작품에서 나온 금액이 누구에게, 무엇을 위해 쓰였는지 한 건씩 공개합니다.',
        features: [
            { name: '작품별 전달 내역', description: '판매된 작품과 전달 금액, 받은 곳을 한 줄로 이어서 보여줍니다.' },
            { name: '누적 현황', description: '지금까지 모인 금액과 도움을 받은 사람 수를 한눈에 확인합니다.' },
            { name: '전달 이후 소식', description: '지원받은 분들의 수업, 전시, 새 작품 소식을 사진과 함께 전합니다.' },
            { name: '내가 보탠 마음', description: '내가 산 작품의 수익금이 어디에 쓰였는지 따로 찾아볼 수 있습니다.' },
        ],
    },
];
