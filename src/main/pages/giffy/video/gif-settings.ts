import type { SourceVideo } from './source-video';

export interface Clip {
    startSeconds: number;
    endSeconds: number;
}

export interface GifSettings {
    clip: Clip;
    /** 가로와 세로 중 짧은 변의 길이입니다. 세로 영상에서도 480p가 같은 크기를 뜻합니다. */
    shortSidePx: number;
    framesPerSecond: number;
    colorCount: number;
}

export const CLIP_STEP_SECONDS = 0.1;
export const FRAME_RATES = [5, 10, 15, 20, 25];
export const COLOR_COUNTS = [32, 64, 128, 256];

const MIN_CLIP_SECONDS = 0.5;
const DEFAULT_SHORT_SIDE_PX = 480;
const REDUCED_SHORT_SIDES_PX = [240, 360, 480, 720, 1080];

const roundToTenth = (seconds: number) => Math.round(seconds * 10) / 10;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const getShortSideOptions = ({ width, height }: SourceVideo) => {
    const originalShortSide = Math.min(width, height);
    return [...REDUCED_SHORT_SIDES_PX.filter((shortSide) => shortSide < originalShortSide), originalShortSide];
};

export const getGifSize = ({ width, height }: SourceVideo, shortSidePx: number) => {
    const scale = shortSidePx / Math.min(width, height);
    return { width: Math.round(width * scale), height: Math.round(height * scale) };
};

export const createDefaultSettings = (sourceVideo: SourceVideo): GifSettings => ({
    clip: { startSeconds: 0, endSeconds: sourceVideo.durationSeconds },
    shortSidePx: Math.min(DEFAULT_SHORT_SIDE_PX, sourceVideo.width, sourceVideo.height),
    framesPerSecond: 10,
    colorCount: 256,
});

/** 시작을 옮길 때는 끝을, 끝을 옮길 때는 시작을 고정하고 최소 길이를 지킵니다. */
export const moveClipStart = (clip: Clip, startSeconds: number): Clip => ({
    ...clip,
    startSeconds: clamp(roundToTenth(startSeconds), 0, Math.max(0, roundToTenth(clip.endSeconds - MIN_CLIP_SECONDS))),
});

export const moveClipEnd = (clip: Clip, endSeconds: number, durationSeconds: number): Clip => ({
    ...clip,
    endSeconds: Math.min(
        Math.max(roundToTenth(endSeconds), roundToTenth(clip.startSeconds + MIN_CLIP_SECONDS)),
        durationSeconds,
    ),
});

export const countFrames = ({ clip, framesPerSecond }: GifSettings) =>
    Math.max(1, Math.round((clip.endSeconds - clip.startSeconds) * framesPerSecond));
