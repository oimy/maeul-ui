import { useEffect, useState } from 'react';
import { estimateGifSizeBytes } from './convert-video';
import type { GifSettings } from './gif-settings';
import type { SourceVideo } from './source-video';

export type SizeEstimate =
    { status: 'calculating' } | { status: 'failed' } | { status: 'calculated'; sizeBytes: number };

interface SizeEstimateOptions {
    sourceVideo: SourceVideo;
    settings: GifSettings;
    /** 변환하는 동안에는 CPU를 나눠 쓰지 않도록 계산을 멈춥니다. */
    isPaused: boolean;
}

const ESTIMATE_DELAY_MS = 250;

/** 설정을 바꾸는 동안에는 기다렸다가, 멈추면 예상 크기를 다시 계산합니다. */
export default function useSizeEstimate({ sourceVideo, settings, isPaused }: SizeEstimateOptions): SizeEstimate {
    const [latest, setLatest] = useState<{ settings: GifSettings; estimate: SizeEstimate } | null>(null);
    const isUpToDate = latest?.settings === settings;

    useEffect(() => {
        if (isPaused || isUpToDate) return;
        const abortController = new AbortController();
        const { signal } = abortController;

        const updateEstimate = async () => {
            let estimate: SizeEstimate;
            try {
                const sizeBytes = await estimateGifSizeBytes({ sourceVideo, settings, signal });
                estimate = { status: 'calculated', sizeBytes };
            } catch {
                estimate = { status: 'failed' };
            }
            if (!signal.aborted) setLatest({ settings, estimate });
        };

        const timer = window.setTimeout(updateEstimate, ESTIMATE_DELAY_MS);
        return () => {
            window.clearTimeout(timer);
            abortController.abort();
        };
    }, [sourceVideo, settings, isPaused, isUpToDate]);

    return isUpToDate ? latest.estimate : { status: 'calculating' };
}
