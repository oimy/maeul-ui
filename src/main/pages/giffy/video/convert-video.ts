import { encodeFrames, type ConversionOptions, type FramePlan } from './encode-frames';
import { countFrames, getGifSize } from './gif-settings';

const ESTIMATE_SAMPLE_COUNT = 6;
const HEADER_SIZE_BYTES = 32;
const TRAILER = 0x3b;

/** 프레임마다 팔레트가 따로 있어 공용 팔레트는 두지 않고, 끝없이 반복하도록 설정합니다. */
const createHeader = (width: number, height: number) => {
    const header = new Uint8Array(HEADER_SIZE_BYTES);
    const encodeText = (text: string, offset: number) => new TextEncoder().encodeInto(text, header.subarray(offset));
    const view = new DataView(header.buffer);
    encodeText('GIF89a', 0);
    view.setUint16(6, width, true);
    view.setUint16(8, height, true);
    header[10] = 0x70; // 색 해상도 8비트, 공용 팔레트 없음
    header.set([0x21, 0xff, 11], 13); // 반복 설정 확장 블록
    encodeText('NETSCAPE2.0', 16);
    header.set([3, 1, 0, 0, 0], 27); // 반복 횟수 0은 무한 반복
    return header;
};

export const convertVideoToGif = async (options: ConversionOptions, onProgress: (progressRatio: number) => void) => {
    const { width, height } = getGifSize(options.sourceVideo, options.settings.shortSidePx);
    const frameCount = countFrames(options.settings);
    const framePlans = Array.from({ length: frameCount }, (_, frameIndex) => ({
        frameIndex,
        isKeyFrame: frameIndex === 0,
    }));
    const encodedFrames = await encodeFrames(options, framePlans, (encodedCount) =>
        onProgress(encodedCount / frameCount),
    );
    return new Blob([createHeader(width, height), ...encodedFrames, new Uint8Array([TRAILER])], { type: 'image/gif' });
};

/**
 * GIF 크기는 장면에 따라 크게 달라져 해상도와 프레임 수만으로는 알 수 없습니다.
 * 구간 곳곳에서 이어진 두 프레임을 실제로 인코딩해, 첫 프레임과 나머지 프레임의 크기를 어림합니다.
 */
export const estimateGifSizeBytes = async (options: ConversionOptions) => {
    const followingFrameCount = countFrames(options.settings) - 1;
    const sampleCount = Math.min(ESTIMATE_SAMPLE_COUNT, followingFrameCount);
    const samplePlans = Array.from({ length: sampleCount }, (_, sampleIndex): FramePlan[] => {
        const frameIndex = Math.floor(((sampleIndex + 0.5) * followingFrameCount) / sampleCount);
        return [
            { frameIndex, isKeyFrame: true },
            { frameIndex: frameIndex + 1, isKeyFrame: false },
        ];
    });
    const [firstFrame, ...sampledFrames] = await encodeFrames(options, [
        { frameIndex: 0, isKeyFrame: true },
        ...samplePlans.flat(),
    ]);

    const followingFrames = sampledFrames.filter((_, order) => order % 2 === 1);
    const followingSizeBytes = followingFrames.reduce((sizeBytes, frame) => sizeBytes + frame.length, 0);
    const averageSizeBytes = sampleCount > 0 ? followingSizeBytes / sampleCount : 0;
    return HEADER_SIZE_BYTES + firstFrame.length + averageSizeBytes * followingFrameCount;
};
