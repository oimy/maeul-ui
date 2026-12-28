import ArtPage from '@pages/art/home';
import MallPage from '@pages/art/mall';
import WriterPage from '@pages/art/writer';
import FabricPage from '@pages/fabric';
import GiffyPage from '@pages/giffy';
import HomePage from '@pages/home';
import OfficePage from '@pages/office';
import QueryPage from '@pages/query';
import ResumePage from '@pages/resume';
import type { ReactNode } from 'react';

export interface RouteMilestone {
    title: string;
    path: string;
    page: ReactNode;
}

export const ROUTE_MILESTONES: RouteMilestone[] = [
    {
        title: '마을 포트폴리오',
        path: '/',
        page: <HomePage />,
    },
    {
        title: '마을 패브릭',
        path: '/fabric',
        page: <FabricPage />,
    },
    {
        title: '장난감 발명가 홍길동',
        path: '/resume',
        page: <ResumePage />,
    },
    {
        title: '마을',
        path: '/art',
        page: <ArtPage />,
    },
    {
        title: '마을 작품 구경하기',
        path: '/mall',
        page: <MallPage />,
    },
    {
        title: '마을 작품 등록하기',
        path: '/writer',
        page: <WriterPage />,
    },
    {
        title: 'draw.io 표를 MySQL 쿼리로',
        path: '/query',
        page: <QueryPage />,
    },
    {
        title: 'GIF와 이미지 변환',
        path: '/giffy',
        page: <GiffyPage />,
    },
    {
        title: '조선 클로드 오피스',
        path: '/office',
        page: <OfficePage />,
    },
];
