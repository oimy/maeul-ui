export interface ArtworkImage {
    url: string;
    width: number;
    height: number;
}

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const IMAGE_MAX_MEGABYTES = 20;

/** 브라우저 저장 공간(약 5MB)에 여러 점을 담을 수 있게 줄이는 긴 변의 길이입니다. */
const STORED_IMAGE_MAX_SIDE = 1200;
const STORED_IMAGE_QUALITY = 0.82;

/** 사용자에게 그대로 보여줄 문장을 message로 갖습니다. */
export class ArtworkImageError extends Error {}

export const readArtworkImage = async (file: File): Promise<ArtworkImage> => {
    if (!IMAGE_TYPES.includes(file.type)) throw new ArtworkImageError('JPG, PNG, WebP 이미지만 올릴 수 있습니다.');
    if (file.size > IMAGE_MAX_MEGABYTES * 1024 * 1024) {
        throw new ArtworkImageError(`${IMAGE_MAX_MEGABYTES}MB보다 작은 이미지를 골라 주세요.`);
    }

    const bitmap = await createImageBitmap(file).catch(() => {
        throw new ArtworkImageError('이미지를 열 수 없습니다. 다른 파일을 골라 주세요.');
    });
    try {
        const scale = Math.min(1, STORED_IMAGE_MAX_SIDE / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));

        const context = canvas.getContext('2d');
        if (!context) throw new ArtworkImageError('이 브라우저에서는 이미지를 처리할 수 없습니다.');
        // JPEG에는 투명한 부분이 없어, 칠하지 않으면 검게 바뀝니다.
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

        return {
            url: canvas.toDataURL('image/jpeg', STORED_IMAGE_QUALITY),
            width: canvas.width,
            height: canvas.height,
        };
    } finally {
        bitmap.close();
    }
};
