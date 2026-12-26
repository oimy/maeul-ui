import { FIELDS } from '@pages/art/gallery/fields';

export type FieldId = keyof typeof FIELDS | 'all';

interface FieldTab {
    id: FieldId;
    name: string;
    /** 작품이 걸리는 벽의 색입니다. */
    wallClassName: string;
    strokeColors: [string, string];
}

export const FIELD_TABS: FieldTab[] = [
    {
        id: 'all',
        name: '전체',
        wallClassName: 'bg-linear-to-br from-[#fdf6ec] via-[#f6f3f8] to-[#e6f2f2]',
        strokeColors: ['#ffc9a8', '#f7b6cd'],
    },
    {
        id: 'watercolor',
        name: FIELDS.watercolor.name,
        wallClassName: 'bg-linear-to-br from-[#f1f8fb] to-[#d9eaf2]',
        strokeColors: ['#b5dcea', '#9cc4e4'],
    },
    {
        id: 'oil',
        name: FIELDS.oil.name,
        wallClassName: 'bg-linear-to-br from-[#fff5ea] to-[#fbdfcc]',
        strokeColors: ['#ffd08a', '#f9a98b'],
    },
    {
        id: 'acrylic',
        name: FIELDS.acrylic.name,
        wallClassName: 'bg-linear-to-br from-[#fff1f1] to-[#f9d9e0]',
        strokeColors: ['#fbb4c4', '#f59ab8'],
    },
    {
        id: 'drawing',
        name: FIELDS.drawing.name,
        wallClassName: 'bg-linear-to-br from-[#f8f6f0] to-[#e6e2d8]',
        strokeColors: ['#d3ccbd', '#b9b3a8'],
    },
    {
        id: 'pastel',
        name: FIELDS.pastel.name,
        wallClassName: 'bg-linear-to-br from-[#f8f3fc] to-[#e4d9f3]',
        strokeColors: ['#d5bdf0', '#b9a4e6'],
    },
    {
        id: 'web',
        name: FIELDS.web.name,
        wallClassName: 'bg-linear-to-br from-[#f2faf2] to-[#d6ecdc]',
        strokeColors: ['#b9e2bd', '#93d0ae'],
    },
    {
        id: 'poster',
        name: FIELDS.poster.name,
        wallClassName: 'bg-linear-to-br from-[#fffaea] to-[#fbeabf]',
        strokeColors: ['#ffe08a', '#fbc56d'],
    },
    {
        id: 'branding',
        name: FIELDS.branding.name,
        wallClassName: 'bg-linear-to-br from-[#eef8f7] to-[#cfe8e6]',
        strokeColors: ['#a5dcd6', '#84c5c9'],
    },
    {
        id: 'illustration',
        name: FIELDS.illustration.name,
        wallClassName: 'bg-linear-to-br from-[#f2f3fc] to-[#d8dcf5]',
        strokeColors: ['#bcc6f5', '#a3aeec'],
    },
    {
        id: 'packaging',
        name: FIELDS.packaging.name,
        wallClassName: 'bg-linear-to-br from-[#fdf3e8] to-[#f3dcc3]',
        strokeColors: ['#f3cd9c', '#e6b184'],
    },
];
