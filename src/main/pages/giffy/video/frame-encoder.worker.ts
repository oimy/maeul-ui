import { applyPalette, GIFEncoder, quantize } from 'gifenc';
import type { FrameDiff } from './frame-diff.worker';

export interface FrameEncodeRequest {
    frameDiff: FrameDiff;
    delayMs: number;
    colorCount: number;
}

/** 파일 머리말 없이 프레임 하나만 담은 GIF 조각입니다. */
export type EncodedFrame = Uint8Array<ArrayBuffer>;

const KEEP_PREVIOUS_FRAME = 1;
/** 프레임 조각에서 8바이트짜리 표시 설정과 구분자 다음에 왼쪽, 위쪽 위치가 2바이트씩 옵니다. */
const POSITION_OFFSET_BYTES = 9;

const encoder = GIFEncoder({ auto: false });

const encodeFrame = ({ frameDiff, delayMs, colorCount }: FrameEncodeRequest): EncodedFrame => {
    const { left, top, width, height, colors, pixelIndexes } = frameDiff;
    const rgba = new Uint8Array(colors.buffer);
    // 일부 픽셀만 기록할 때는 팔레트의 한 칸을 투명색이 차지합니다.
    const maxColors = pixelIndexes ? colorCount - 1 : colorCount;
    // 색을 4096가지로 묶어 고릅니다. 화질은 거의 같고, 색이 다양한 장면에서 수십 배 빠릅니다.
    const palette = colors.length > 0 ? quantize(rgba, maxColors, { format: 'rgb444' }) : [];
    const paletteIndexes = colors.length > 0 ? applyPalette(rgba, palette) : new Uint8Array();

    encoder.reset();
    if (pixelIndexes) {
        const transparentIndex = palette.length;
        const framePixels = new Uint8Array(width * height).fill(transparentIndex);
        for (let order = 0; order < pixelIndexes.length; order++) {
            framePixels[pixelIndexes[order]] = paletteIndexes[order];
        }
        encoder.writeFrame(framePixels, width, height, {
            palette: [...palette, [0, 0, 0]],
            delay: delayMs,
            transparent: true,
            transparentIndex,
            dispose: KEEP_PREVIOUS_FRAME,
        });
    } else {
        encoder.writeFrame(paletteIndexes, width, height, { palette, delay: delayMs, dispose: KEEP_PREVIOUS_FRAME });
    }

    const encodedFrame = encoder.bytes();
    // gifenc는 위치를 항상 (0, 0)으로 쓰므로 실제 위치로 바꿉니다.
    const position = new DataView(encodedFrame.buffer, POSITION_OFFSET_BYTES);
    position.setUint16(0, left, true);
    position.setUint16(2, top, true);
    return encodedFrame;
};

self.onmessage = ({ data: request }: MessageEvent<FrameEncodeRequest>) => {
    const encodedFrame = encodeFrame(request);
    self.postMessage(encodedFrame, { transfer: [encodedFrame.buffer] });
};
