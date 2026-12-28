import type { SaveFileType } from '../save-target';

export const IMAGE_FORMATS = {
    png: { description: 'PNG 이미지', mimeType: 'image/png', extension: '.png' },
    jpg: { description: 'JPG 이미지', mimeType: 'image/jpeg', extension: '.jpg' },
    webp: { description: 'WebP 이미지', mimeType: 'image/webp', extension: '.webp' },
} satisfies Record<string, SaveFileType>;

export type ImageFormat = keyof typeof IMAGE_FORMATS;

export interface SourceImage {
    file: File;
    bitmap: ImageBitmap;
    /** Safari처럼 WebP로 저장하지 못하는 브라우저가 있어, 저장할 수 있는 형식만 담습니다. */
    savableFormats: ImageFormat[];
}

export interface ImageSettings {
    format: ImageFormat;
    scalePercent: number;
    /** PNG는 화질이 그대로 유지되어 이 값을 쓰지 않습니다. */
    qualityPercent: number;
}

const canSaveWebp = async () => {
    const canvas = new OffscreenCanvas(1, 1);
    canvas.getContext('2d');
    const { mimeType } = IMAGE_FORMATS.webp;
    // 지원하지 않는 형식을 요청하면 오류 없이 PNG를 돌려줍니다.
    return (await canvas.convertToBlob({ type: mimeType })).type === mimeType;
};

/** 휴대폰 사진의 회전 정보도 반영해 읽습니다. 다 쓴 bitmap은 close로 해제해야 합니다. */
export const loadSourceImage = async (file: File): Promise<SourceImage> => ({
    file,
    bitmap: await createImageBitmap(file),
    savableFormats: (await canSaveWebp()) ? ['webp', 'jpg', 'png'] : ['jpg', 'png'],
});

export const getImageSize = ({ bitmap }: SourceImage, scalePercent: number) => ({
    width: Math.max(1, Math.round((bitmap.width * scalePercent) / 100)),
    height: Math.max(1, Math.round((bitmap.height * scalePercent) / 100)),
});

export const convertImage = async (sourceImage: SourceImage, settings: ImageSettings) => {
    const { width, height } = getImageSize(sourceImage, settings.scalePercent);
    const { mimeType } = IMAGE_FORMATS[settings.format];
    const context = new OffscreenCanvas(width, height).getContext('2d');
    if (!context) throw new Error('캔버스를 만들지 못했습니다.');

    if (settings.format === 'jpg') {
        // JPG에는 투명도가 없어, 그대로 두면 투명한 부분이 검게 나옵니다.
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, width, height);
    }
    context.imageSmoothingQuality = 'high';
    context.drawImage(sourceImage.bitmap, 0, 0, width, height);

    return context.canvas.convertToBlob({ type: mimeType, quality: settings.qualityPercent / 100 });
};
