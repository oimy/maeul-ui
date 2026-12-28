import type { SourceVideo } from './source-video';

export interface VideoFrameImage {
    /** 워커로 옮길 수 있는 이미지입니다. 다 쓰면 close를 호출해야 디코더가 다음 프레임을 만듭니다. */
    image: VideoFrame | ImageBitmap;
    /** 화면에 바로 세우기 위해 시계 방향으로 돌려야 하는 각도입니다. */
    rotation: number;
}

interface VideoFramesOptions {
    sourceVideo: SourceVideo;
    /** 오름차순으로 정렬된 시각입니다. */
    timestamps: number[];
    signal: AbortSignal;
}

// 프레임 경계의 시각을 그대로 쓰면 반올림 때문에 바로 앞 프레임이 잡힐 수 있어 조금 뒤로 옮깁니다.
const TIMESTAMP_OFFSET_SECONDS = 0.001;

const openDecodableTrack = async (file: File) => {
    if (!('VideoDecoder' in globalThis)) return null;
    try {
        const { BlobSource, Input, MP4, QTFF, VideoSampleSink } = await import('mediabunny');
        const input = new Input({ source: new BlobSource(file), formats: [MP4, QTFF] });
        const track = await input.getPrimaryVideoTrack();
        if (!track || !(await track.canDecode())) {
            input.dispose();
            return null;
        }
        return { input, sink: new VideoSampleSink(track), firstTimestamp: await track.getFirstTimestamp() };
    } catch {
        // 분석하지 못하는 파일도 video로는 읽을 수 있습니다.
        return null;
    }
};

const waitForEvent = (video: HTMLVideoElement, eventName: 'loadeddata' | 'seeked', signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
        signal.throwIfAborted();
        const listeners = new AbortController();
        const settle = (callback: () => void) => () => {
            listeners.abort();
            callback();
        };
        const options = { signal: listeners.signal };
        video.addEventListener(eventName, settle(resolve), options);
        video.addEventListener(
            'error',
            settle(() => reject(new Error('영상을 읽지 못했습니다.'))),
            options,
        );
        signal.addEventListener(
            'abort',
            settle(() => reject(signal.reason)),
            options,
        );
    });

/** WebCodecs를 쓸 수 없는 브라우저를 위해, 별도의 video를 한 프레임씩 옮기며 읽습니다. */
async function* seekVideoFrames({ sourceVideo, timestamps, signal }: VideoFramesOptions) {
    const video = document.createElement('video');
    try {
        const loaded = waitForEvent(video, 'loadeddata', signal);
        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.src = sourceVideo.url;
        await loaded;

        for (const timestamp of timestamps) {
            const seeked = waitForEvent(video, 'seeked', signal);
            video.currentTime = Math.min(timestamp + TIMESTAMP_OFFSET_SECONDS, video.duration);
            await seeked;
            yield { image: await createImageBitmap(video), rotation: 0 };
        }
    } finally {
        video.removeAttribute('src');
        video.load();
    }
}

/** 시각마다 화면에 보이는 프레임을 차례로 돌려줍니다. 탐색을 되풀이하지 않도록 한 번에 이어서 디코딩합니다. */
export async function* readVideoFrames(options: VideoFramesOptions): AsyncGenerator<VideoFrameImage> {
    const { sourceVideo, timestamps, signal } = options;
    const decodableTrack = await openDecodableTrack(sourceVideo.file);
    let readCount = 0;

    if (decodableTrack) {
        const { input, sink, firstTimestamp } = decodableTrack;
        const sampleTimestamps = timestamps.map((timestamp) =>
            Math.max(timestamp + TIMESTAMP_OFFSET_SECONDS, firstTimestamp),
        );
        try {
            for await (const sample of sink.samplesAtTimestamps(sampleTimestamps)) {
                if (!sample) break;
                const { rotation } = sample;
                const image = sample.toVideoFrame();
                sample.close();
                if (signal.aborted) image.close();
                signal.throwIfAborted();
                readCount++;
                yield { image, rotation };
            }
        } catch {
            // HEVC처럼 디코딩할 수 있다고 답한 뒤 실패하는 경우가 있어, 남은 프레임은 아래에서 video로 읽습니다.
            signal.throwIfAborted();
        } finally {
            input.dispose();
        }
    }

    if (readCount < timestamps.length) {
        yield* seekVideoFrames({ sourceVideo, timestamps: timestamps.slice(readCount), signal });
    }
}
