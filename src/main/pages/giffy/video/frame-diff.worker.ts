import type { FrameColors } from './frame-reader.worker';

export interface FrameDiffRequest {
    colors: FrameColors;
    width: number;
    height: number;
    /** true이면 이전 프레임과 비교하지 않고 화면 전체를 기록합니다. */
    isKeyFrame: boolean;
}

/** 이전 프레임에서 달라진 픽셀을 감싸는 가장 작은 사각형과, 그 안에서 달라진 픽셀의 색입니다. */
export interface FrameDiff {
    left: number;
    top: number;
    width: number;
    height: number;
    colors: FrameColors;
    /** 사각형 안에서 각 색이 놓일 위치입니다. null이면 모든 픽셀이 달라진 것입니다. */
    pixelIndexes: Uint32Array<ArrayBuffer> | null;
}

// 영상 압축 때문에 멈춘 화면도 색이 조금씩 흔들리므로, 이 이하의 차이는 같은 색으로 봅니다.
const UNCHANGED_CHANNEL_DIFFERENCE = 6;

/** 화면의 각 픽셀이 마지막으로 기록됐을 때의 원본 색입니다. */
let drawnColors = new Uint32Array();
let changedIndexes = new Uint32Array();

const isChanged = (color: number, drawnColor: number) =>
    Math.abs((color & 0xff) - (drawnColor & 0xff)) > UNCHANGED_CHANNEL_DIFFERENCE ||
    Math.abs(((color >> 8) & 0xff) - ((drawnColor >> 8) & 0xff)) > UNCHANGED_CHANNEL_DIFFERENCE ||
    Math.abs(((color >> 16) & 0xff) - ((drawnColor >> 16) & 0xff)) > UNCHANGED_CHANNEL_DIFFERENCE;

const createKeyFrame = (colors: FrameColors, width: number, height: number): FrameDiff => {
    drawnColors = colors.slice();
    return { left: 0, top: 0, width, height, colors, pixelIndexes: null };
};

const createDiff = (colors: FrameColors, frameWidth: number, frameHeight: number): FrameDiff => {
    if (changedIndexes.length < colors.length) changedIndexes = new Uint32Array(colors.length);

    let changedCount = 0;
    let left = frameWidth;
    let right = -1;
    for (let y = 0, index = 0; y < frameHeight; y++) {
        for (let x = 0; x < frameWidth; x++, index++) {
            const color = colors[index];
            if (color === drawnColors[index] || !isChanged(color, drawnColors[index])) continue;
            drawnColors[index] = color;
            changedIndexes[changedCount++] = index;
            if (x < left) left = x;
            if (x > right) right = x;
        }
    }
    if (changedCount === 0) {
        // GIF에는 빈 프레임을 넣을 수 없어, 투명한 픽셀 하나로 시간만 보냅니다.
        return { left: 0, top: 0, width: 1, height: 1, colors: new Uint32Array(), pixelIndexes: new Uint32Array() };
    }

    const top = Math.floor(changedIndexes[0] / frameWidth);
    const height = Math.floor(changedIndexes[changedCount - 1] / frameWidth) - top + 1;
    const width = right - left + 1;
    const changedColors = new Uint32Array(changedCount);
    const pixelIndexes = new Uint32Array(changedCount);
    for (let order = 0; order < changedCount; order++) {
        const index = changedIndexes[order];
        const y = Math.floor(index / frameWidth);
        changedColors[order] = colors[index];
        pixelIndexes[order] = (y - top) * width + (index - y * frameWidth - left);
    }
    return { left, top, width, height, colors: changedColors, pixelIndexes };
};

self.onmessage = ({ data: request }: MessageEvent<FrameDiffRequest>) => {
    const { colors, width, height, isKeyFrame } = request;
    const frameDiff = isKeyFrame ? createKeyFrame(colors, width, height) : createDiff(colors, width, height);
    const transfer = [frameDiff.colors.buffer];
    if (frameDiff.pixelIndexes) transfer.push(frameDiff.pixelIndexes.buffer);
    self.postMessage(frameDiff, { transfer });
};
