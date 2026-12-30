export interface PageMeta {
    path: string;
    /** 브라우저 탭과 검색 결과에 함께 쓰이므로, 무엇을 하는 페이지인지 드러나게 적습니다. */
    title: string;
    description: string;
    /** src/assets/previews에 있는 1280x800 이미지입니다. */
    previewFileName: string;
    isHiddenFromSearch?: boolean;
}

export const SITE_URL = 'https://maeul.soia.asia';
export const SITE_NAME = '마을 포트폴리오';

// 빌드할 때 scripts/search-pages.plugin.ts도 읽으므로, 이 파일에서는 이미지나 컴포넌트를 import하지 않습니다.
export const PAGE_METAS = {
    home: {
        path: '/',
        title: `${SITE_NAME} | 홈페이지·게임·웹 도구 제작 샘플`,
        description:
            '쇼핑몰, 이력서, 미술 거래 플랫폼 홈페이지부터 웹 게임과 변환 도구까지, 직접 만들고 키운 샘플을 살펴보세요.',
        previewFileName: 'home.jpg',
    },
    fabric: {
        path: '/fabric',
        title: '마을 패브릭 | 원단 쇼핑몰 홈페이지 샘플',
        description:
            '린넨, 코튼, 울, 실크 원단을 소개하고 판매하는 쇼핑몰 홈페이지 샘플입니다. 1단계부터 3단계까지 달라지는 모습을 비교해 보세요.',
        previewFileName: 'fabric.jpg',
    },
    resume: {
        path: '/resume',
        title: '장난감 발명가 홍길동 | 이력서 홈페이지 샘플',
        description:
            '뒤집어 보는 명함과 직접 만든 장난감 영상으로 자신을 소개하는 이력서 홈페이지 샘플입니다. 1단계부터 3단계까지 비교해 보세요.',
        previewFileName: 'resume.jpg',
    },
    art: {
        path: '/art',
        title: '마을 아트 | 미술 거래 플랫폼 홈페이지 샘플',
        description: '아마추어 작가의 그림을 붓질 한 줄을 따라 감상하고 살 수 있는 미술 거래 플랫폼 홈페이지 샘플입니다.',
        previewFileName: 'art.jpg',
    },
    mall: {
        path: '/mall',
        title: '마을 작품 구경하기 | 온라인 그림 쇼핑몰 샘플',
        description: '분야와 재료, 작가 이름으로 그림을 찾아보고 장바구니에 담을 수 있는 온라인 그림 쇼핑몰 샘플입니다.',
        previewFileName: 'art.jpg',
    },
    writer: {
        path: '/writer',
        title: '마을 작품 등록하기 | 마을 아트',
        description: '작가가 로그인해 작품을 등록하고 관리하는 화면 샘플입니다.',
        previewFileName: 'art.jpg',
        isHiddenFromSearch: true,
    },
    query: {
        path: '/query',
        title: 'draw.io 표를 MySQL CREATE TABLE 쿼리로 변환',
        description:
            'draw.io(diagrams.net)에서 그린 표를 복사해 붙여 넣으면 MySQL CREATE TABLE 쿼리로 바꿔 주는 온라인 변환 도구입니다.',
        previewFileName: 'query.jpg',
    },
    giffy: {
        path: '/giffy',
        title: '동영상 GIF 변환·이미지 형식 변환 | 업로드 없는 온라인 도구',
        description:
            '동영상에서 원하는 구간을 골라 GIF로 만들고, 이미지와 SVG를 WebP, JPG, PNG로 바꾸세요. 파일을 서버로 보내지 않고 브라우저 안에서 변환합니다.',
        previewFileName: 'giffy.jpg',
    },
    office: {
        path: '/office',
        title: '조선 클로드 오피스 | 웹에서 즐기는 픽셀 아트 게임',
        description:
            '동물이 되어 한옥에서 일하는 클로드들을 만나고 말을 거는 픽셀 아트 게임입니다. 설치 없이 브라우저에서 바로 즐기세요.',
        previewFileName: 'joseon-office.jpg',
    },
    warehouse: {
        path: '/warehouse',
        title: '물류 창고 설계 | 3D 랙 배치 도구',
        description:
            '창고 크기를 입력해 3D 공간을 만들고 랙을 배치해 보세요. 지게차 통로와 적재 공간이 부족한 자리는 바로 알려 드립니다.',
        previewFileName: 'warehouse.jpg',
    },
} satisfies Record<string, PageMeta>;
