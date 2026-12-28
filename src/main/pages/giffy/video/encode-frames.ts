import type { FrameDiff, FrameDiffRequest } from './frame-diff.worker';
import type { EncodedFrame, FrameEncodeRequest } from './frame-encoder.worker';
import type { FrameColors, FrameReadRequest } from './frame-reader.worker';
import { getGifSize, type GifSettings } from './gif-settings';
import type { SourceVideo } from './source-video';
import { readVideoFrames } from './video-frames';
import { createWorkerClient } from './worker-client';

export interface ConversionOptions {
    sourceVideo: SourceVideo;
    settings: GifSettings;
    signal: AbortSignal;
}

export interface FramePlan {
    frameIndex: number;
    isKeyFrame: boolean;
}

// 6코어 PC에서 잰 결과, 더 늘려도 빨라지지 않고 메모리만 더 썼습니다.
const MAX_ENCODER_COUNT = 4;
/** 디코더가 쉬지 않으면서도 큰 프레임이 메모리에 쌓이지 않을 만큼만 앞서 읽습니다. */
const MAX_WAITING_FRAME_COUNT = 2;

const getEncoderCount = (frameCount: number) =>
    // 디코딩과 비교, 화면 표시에 쓸 코어를 남깁니다.
    Math.max(1, Math.min(MAX_ENCODER_COUNT, navigator.hardwareConcurrency - 2, Math.ceil(frameCount / 2)));

/** GIF는 시간을 10ms 단위로만 기록하므로, 프레임마다 생기는 오차가 쌓이지 않게 나눕니다. */
const getFrameDelayMs = (frameIndex: number, framesPerSecond: number) => {
    const getTimestampMs = (index: number) => Math.round((index * 100) / framesPerSecond) * 10;
    return getTimestampMs(frameIndex + 1) - getTimestampMs(frameIndex);
};

/**
 * 프레임을 GIF 조각으로 바꿔 순서대로 돌려줍니다.
 * 이전 프레임과의 비교는 순서가 필요해 워커 하나가 맡고, 오래 걸리는 압축은 여러 워커가 나눠 맡습니다.
 */
export const encodeFrames = async (
    { sourceVideo, settings, signal }: ConversionOptions,
    framePlans: FramePlan[],
    onFrameEncoded?: (encodedCount: number) => void,
): Promise<EncodedFrame[]> => {
    signal.throwIfAborted();
    const { width, height } = getGifSize(sourceVideo, settings.shortSidePx);
    const { framesPerSecond, colorCount, clip } = settings;

    const readerClient = createWorkerClient<FrameReadRequest, FrameColors>(
        new Worker(new URL('./frame-reader.worker.ts', import.meta.url), { type: 'module' }),
    );
    const diffClient = createWorkerClient<FrameDiffRequest, FrameDiff>(
        new Worker(new URL('./frame-diff.worker.ts', import.meta.url), { type: 'module' }),
    );
    const encoderClients = Array.from({ length: getEncoderCount(framePlans.length) }, () =>
        createWorkerClient<FrameEncodeRequest, EncodedFrame>(
            new Worker(new URL('./frame-encoder.worker.ts', import.meta.url), { type: 'module' }),
        ),
    );
    const readings: Promise<FrameColors>[] = [];
    const closeWorkers = () => {
        [diffClient, ...encoderClients].forEach((client) => client.close());
        // 워커로 넘긴 프레임은 워커가 닫아야 디코더 메모리가 바로 풀리므로, 읽던 프레임은 마저 읽습니다.
        void Promise.allSettled(readings).then(() => readerClient.close());
    };
    signal.addEventListener('abort', closeWorkers);

    const encode = (request: FrameEncodeRequest) => {
        const { colors, pixelIndexes } = request.frameDiff;
        const idlestClient = encoderClients.reduce((idlest, client) =>
            client.getPendingCount() < idlest.getPendingCount() ? client : idlest,
        );
        return idlestClient.request(request, pixelIndexes ? [colors.buffer, pixelIndexes.buffer] : [colors.buffer]);
    };

    const diffs: Promise<FrameDiff>[] = [];
    const encodings: Promise<EncodedFrame>[] = [];
    let encodedCount = 0;

    try {
        const timestamps = framePlans.map(({ frameIndex }) => clip.startSeconds + frameIndex / framesPerSecond);
        for await (const { image, rotation } of readVideoFrames({ sourceVideo, timestamps, signal })) {
            const { frameIndex, isKeyFrame } = framePlans[diffs.length];
            const reading = readerClient.request({ image, rotation, width, height }, [image]);
            readings.push(reading);
            const diff = reading.then((colors) =>
                diffClient.request({ colors, width, height, isKeyFrame }, [colors.buffer]),
            );
            const encoding = diff.then(async (frameDiff) => {
                const delayMs = getFrameDelayMs(frameIndex, framesPerSecond);
                const encodedFrame = await encode({ frameDiff, delayMs, colorCount });
                onFrameEncoded?.(++encodedCount);
                return encodedFrame;
            });
            // 실패는 아래에서 await할 때 처리하므로, 그 전에 처리되지 않은 오류로 보고되지 않게 합니다.
            diff.catch(() => {});
            encoding.catch(() => {});
            diffs.push(diff);
            encodings.push(encoding);

            await diffs[diffs.length - MAX_WAITING_FRAME_COUNT];
            await encodings[encodings.length - encoderClients.length - MAX_WAITING_FRAME_COUNT];
        }
        return await Promise.all(encodings);
    } finally {
        signal.removeEventListener('abort', closeWorkers);
        closeWorkers();
    }
};
