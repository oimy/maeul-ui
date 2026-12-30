import { listSavableFormats, type SourceImage } from './convert-image';

const PIXELS_PER_UNIT: Record<string, number> = {
    '': 1,
    px: 1,
    pt: 96 / 72,
    pc: 16,
    in: 96,
    cm: 96 / 2.54,
    mm: 96 / 25.4,
};
/** 크기 정보가 전혀 없는 SVG를 브라우저가 그리는 기본 크기입니다. */
const DEFAULT_SIZE = { width: 300, height: 150 };

/** '100%'나 '2em'처럼 파일만 보고 알 수 없는 길이는 null을 돌려줍니다. */
const parseLength = (length: string | null) => {
    const [, digits, unit] = length?.trim().match(/^\+?([\d.]+(?:e[+-]?\d+)?)([a-z]*)$/i) ?? [];
    const pixels = Number(digits) * PIXELS_PER_UNIT[unit?.toLowerCase()];
    return Number.isFinite(pixels) && pixels > 0 ? pixels : null;
};

const parseViewBoxSize = (viewBox: string | null) => {
    const [, , width, height] = (viewBox ?? '')
        .trim()
        .split(/[\s,]+/)
        .map(Number);
    return width > 0 && height > 0 ? { width, height } : null;
};

const getSvgSize = (svg: Element) => {
    const width = parseLength(svg.getAttribute('width'));
    const height = parseLength(svg.getAttribute('height'));
    const viewBoxSize = parseViewBoxSize(svg.getAttribute('viewBox'));
    if (width && height) return { width, height };
    if (!viewBoxSize) return { width: width ?? DEFAULT_SIZE.width, height: height ?? DEFAULT_SIZE.height };

    const aspectRatio = viewBoxSize.width / viewBoxSize.height;
    if (width) return { width, height: width / aspectRatio };
    if (height) return { width: height * aspectRatio, height };
    return viewBoxSize;
};

export const isSvgFile = (file: File) => /\.svg$/i.test(file.name);

export const loadSvg = async (file: File): Promise<SourceImage> => {
    const svgDocument = new DOMParser().parseFromString(await file.text(), 'image/svg+xml');
    const svg = svgDocument.documentElement;
    if (!(svg instanceof SVGSVGElement) || svgDocument.querySelector('parsererror')) {
        throw new Error('SVG 파일이 아닙니다.');
    }

    // 크기가 없거나 '100%'이면 그려지지 않는 브라우저가 있어, 계산한 크기를 직접 적습니다.
    const { width, height } = getSvgSize(svg);
    if (!parseViewBoxSize(svg.getAttribute('viewBox'))) svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.setAttribute('width', `${width}`);
    svg.setAttribute('height', `${height}`);
    // style에 적힌 크기는 속성보다 우선하므로 함께 맞춥니다.
    Object.assign(svg.style, {
        width: `${width}px`,
        height: `${height}px`,
        minWidth: '0',
        minHeight: '0',
        maxWidth: 'none',
        maxHeight: 'none',
    });

    const picture = new Image();
    // blob 주소로 열면 HTML이 섞인 SVG를 캔버스에서 저장하지 못하는 브라우저가 있어 data 주소를 씁니다.
    picture.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svgDocument))}`;
    await picture.decode();

    return {
        file,
        picture,
        isVector: true,
        width,
        height,
        savableFormats: await listSavableFormats(['png', 'webp', 'jpg']),
    };
};
