/** 붓질을 이루는 붓털입니다. 간격과 굵기는 붓 너비에 대한 비율입니다. */
export const BRISTLES = [
    { offsetRatio: 0, widthRatio: 1, opacity: 1, stroke: null },
    { offsetRatio: -0.47, widthRatio: 0.14, opacity: 0.8, stroke: null },
    { offsetRatio: 0.48, widthRatio: 0.1, opacity: 0.8, stroke: null },
    { offsetRatio: -0.3, widthRatio: 0.05, opacity: 0.55, stroke: 'white' },
    { offsetRatio: -0.08, widthRatio: 0.03, opacity: 0.6, stroke: 'white' },
    { offsetRatio: 0.14, widthRatio: 0.07, opacity: 0.4, stroke: 'white' },
    { offsetRatio: 0.34, widthRatio: 0.03, opacity: 0.6, stroke: 'white' },
];

/** 붓털을 옮길 때 세로 이동에 대한 가로 이동의 비율입니다. */
export const BRISTLE_SHIFT_X_RATIO = 0.6;

export const TRAIL_END_COLOR = '#bfe9e2';

export interface Trail {
    path: string;
    viewBoxWidth: number;
    viewBoxHeight: number;
    brushWidth: number;
    mediaQuery: string;
    /** 붓질이 전시 아래로 빠져나가는 자리와 방향입니다. `path`의 마지막 직선과 같아야 다음 장면의 획과 이어집니다. */
    exit: { x: number; directionX: number; directionY: number };
}

export const NARROW_TRAIL: Trail = {
    path: 'M 420 150 C 300 170 300 300 130 330 C -60 380 60 520 260 560 C 460 620 330 800 120 900 C -60 990 120 1120 230 1230 C 400 1400 320 1500 110 1680 C -80 1820 100 1950 240 2020 C 420 2120 300 2300 180 2400 C 20 2480 60 2640 230 2720 C 380 2790 330 2960 180 3020 C 20 3090 60 3280 230 3340 C 300 3365 322 3455 316 3560 L 300 3840',
    viewBoxWidth: 360,
    viewBoxHeight: 3700,
    brushWidth: 64,
    mediaQuery: '(width < 64rem)',
    exit: { x: 308, directionX: -8, directionY: 140 },
};

export const WIDE_TRAIL: Trail = {
    path: 'M 1700 120 C 1400 60 1300 420 1130 480 C 900 570 700 360 400 500 C 100 650 60 1000 420 1010 C 800 1020 1400 900 1250 1300 C 1150 1560 700 1300 330 1450 C 20 1580 60 1960 410 2020 C 760 2080 700 2330 1080 2350 C 1480 2380 1440 2740 1100 2760 C 760 2780 500 2800 440 3050 C 380 3330 800 3300 1080 3250 C 1350 3200 1400 3500 1100 3520 C 800 3540 300 3560 300 3850 C 300 4080 540 4040 680 4080 C 820 4120 870.4 4215 856 4350 L 820.8 4680',
    viewBoxWidth: 1440,
    viewBoxHeight: 4500,
    brushWidth: 110,
    mediaQuery: '(width >= 64rem)',
    exit: { x: 840, directionX: -16, directionY: 150 },
};
