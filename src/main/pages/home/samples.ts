import artPreviewImage from '@assets/previews/art.jpg';
import fabricPreviewImage from '@assets/previews/fabric.jpg';
import giffyPreviewImage from '@assets/previews/giffy.jpg';
import joseonOfficePreviewImage from '@assets/previews/joseon-office.jpg';
import queryPreviewImage from '@assets/previews/query.jpg';
import resumePreviewImage from '@assets/previews/resume.jpg';
import warehousePreviewImage from '@assets/previews/warehouse.jpg';
import { Sample } from './sample-card.component';

export const HOMEPAGE_FIRST_SAMPLES: Sample[] = [
    {
        path: '/fabric',
        name: '마을 패브릭',
        category: '쇼핑몰',
        description: '린넨, 코튼, 울, 실크 원단을 소개하고 판매하는 홈페이지입니다.',
        previewImage: fabricPreviewImage,
        panelClassName: 'bg-linear-to-br from-[#e3f1e6] to-[#c9e2d6]',
    },
    {
        path: '/resume',
        name: '장난감 발명가 홍길동',
        category: '이력서',
        description: '뒤집어 보는 명함과 직접 만든 장난감 영상으로 자신을 소개하는 홈페이지입니다.',
        previewImage: resumePreviewImage,
        panelClassName: 'bg-linear-to-br from-[#ffeadb] to-[#f8d3d6]',
    },
];

export const HOMEPAGE_GROW_SAMPLES: Sample[] = [
    {
        path: '/art',
        name: '마을 아트',
        category: '미술 거래 플랫폼',
        description: '아마추어 작가의 그림을 붓질 한 줄을 따라 감상하고 살 수 있는 홈페이지입니다.',
        previewImage: artPreviewImage,
        panelClassName: 'bg-linear-to-br from-[#e6e3fa] to-[#c9e4f2]',
    },
    {
        path: '/warehouse',
        name: '마을 물류 창고',
        category: '물류 관리 서비스',
        description:
            '물류 창고에 랙을 배치하고, 지게차와 피커가 시간대별로 일하는 시뮬레이션을 통해 생산성을 검증합니다.',
        previewImage: warehousePreviewImage,
        panelClassName: 'bg-linear-to-br from-[#dcebfa] to-[#fbe3c6]',
    },
];

export const GAME_PIXEL_SAMPLES: Sample[] = [
    {
        path: '/office',
        name: '조선 클로드 오피스',
        category: '픽셀 아트 게임',
        description: '동물이 되어 한옥에서 일하는 클로드들을 만나고 말을 거는 게임입니다.',
        previewImage: joseonOfficePreviewImage,
        panelClassName: 'bg-linear-to-br from-[#fbeccb] to-[#dfe3c4]',
    },
];

export const TOOL_SAMPLES: Sample[] = [
    {
        path: '/giffy',
        name: 'GIF와 이미지 변환',
        category: '변환 도구',
        description: '동영상에서 원하는 구간을 골라 GIF로 만들고, 이미지와 SVG 형식도 바꾸는 도구입니다.',
        previewImage: giffyPreviewImage,
        panelClassName: 'bg-linear-to-br from-[#dff0f5] to-[#d9dcf5]',
    },
    {
        path: '/query',
        name: 'draw.io 표를 MySQL 쿼리로',
        category: '개발 도구',
        description: 'draw.io에서 그린 표를 붙여 넣으면 테이블을 만드는 쿼리로 바꿔 주는 도구입니다.',
        previewImage: queryPreviewImage,
        panelClassName: 'bg-linear-to-br from-[#ffecd6] to-[#cfe6f3]',
    },
];
