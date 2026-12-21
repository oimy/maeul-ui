import FabricPage from '@pages/fabric';
import type { ReactNode } from 'react';

export interface RouteMilestone {
    title: string;
    path: string;
    page: ReactNode;
}

export const ROUTE_MILESTONES: RouteMilestone[] = [
    {
        title: '마을 패브릭',
        path: '/',
        page: <FabricPage />,
    },
    {
        title: '마을 패브릭',
        path: '/fabric',
        page: <FabricPage />,
    },
];
