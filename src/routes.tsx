import ArtPage from '@pages/art/home';
import MallPage from '@pages/art/mall';
import WriterPage from '@pages/art/writer';
import FabricPage from '@pages/fabric';
import GiffyPage from '@pages/giffy';
import HomePage from '@pages/home';
import WarehousePage from '@pages/logistics/warehouse';
import OfficePage from '@pages/office';
import QueryPage from '@pages/query';
import ResumePage from '@pages/resume';
import type { ReactNode } from 'react';
import { PAGE_METAS } from './page-metas';

export interface RouteMilestone {
    title: string;
    path: string;
    page: ReactNode;
}

export const ROUTE_MILESTONES: RouteMilestone[] = [
    {
        title: PAGE_METAS.home.title,
        path: PAGE_METAS.home.path,
        page: <HomePage />,
    },
    {
        title: PAGE_METAS.fabric.title,
        path: PAGE_METAS.fabric.path,
        page: <FabricPage />,
    },
    {
        title: PAGE_METAS.resume.title,
        path: PAGE_METAS.resume.path,
        page: <ResumePage />,
    },
    {
        title: PAGE_METAS.art.title,
        path: PAGE_METAS.art.path,
        page: <ArtPage />,
    },
    {
        title: PAGE_METAS.mall.title,
        path: PAGE_METAS.mall.path,
        page: <MallPage />,
    },
    {
        title: PAGE_METAS.writer.title,
        path: PAGE_METAS.writer.path,
        page: <WriterPage />,
    },
    {
        title: PAGE_METAS.query.title,
        path: PAGE_METAS.query.path,
        page: <QueryPage />,
    },
    {
        title: PAGE_METAS.giffy.title,
        path: PAGE_METAS.giffy.path,
        page: <GiffyPage />,
    },
    {
        title: PAGE_METAS.office.title,
        path: PAGE_METAS.office.path,
        page: <OfficePage />,
    },
    {
        title: PAGE_METAS.warehouse.title,
        path: PAGE_METAS.warehouse.path,
        page: <WarehousePage />,
    },
];
