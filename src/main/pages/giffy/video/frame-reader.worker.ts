import type { VideoFrameImage } from './video-frames';

export interface FrameReadRequest extends VideoFrameImage {
    width: number;
    height: number;
}

/** 픽셀마다 RGBA를 32비트 정수 하나로 담은 색입니다. */
export type FrameColors = Uint32Array<ArrayBuffer>;

const canvas = new OffscreenCanvas(1, 1);
// 디코딩된 프레임은 GPU에 있으므로, 원본을 통째로 옮기지 않도록 GPU에서 줄인 뒤 작은 결과만 읽습니다.
const context = canvas.getContext('2d', { willReadFrequently: false });

const readColors = ({ image, rotation, width, height }: FrameReadRequest): FrameColors => {
    if (!context) throw new Error('캔버스를 만들지 못했습니다.');
    if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        context.imageSmoothingQuality = 'high';
    }
    const isSideways = rotation % 180 !== 0;
    const drawnWidth = isSideways ? height : width;
    const drawnHeight = isSideways ? width : height;
    context.setTransform(1, 0, 0, 1, width / 2, height / 2);
    context.rotate((rotation * Math.PI) / 180);
    context.drawImage(image, -drawnWidth / 2, -drawnHeight / 2, drawnWidth, drawnHeight);
    image.close();
    return new Uint32Array(context.getImageData(0, 0, width, height).data.buffer);
};

self.onmessage = ({ data: request }: MessageEvent<FrameReadRequest>) => {
    const colors = readColors(request);
    self.postMessage(colors, { transfer: [colors.buffer] });
};
