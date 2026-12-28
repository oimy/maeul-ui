import { Pause, Play, SkipBack } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ClipSlider from './clip-slider.component';
import { moveClipEnd, moveClipStart, type Clip } from './gif-settings';
import type { SourceVideo } from './source-video';
import TimeField from './time-field.component';

/** clip은 고른 구간을 되풀이하고, full은 영상 전체를 한 번 재생합니다. */
type Playback = 'paused' | 'clip' | 'full';

interface ClipEditorProps {
    sourceVideo: SourceVideo;
    clip: Clip;
    onChangeClip: (clip: Clip) => void;
}

export default function ClipEditor({ sourceVideo, clip, onChangeClip }: ClipEditorProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playback, setPlayback] = useState<Playback>('paused');
    const { startSeconds, endSeconds } = clip;
    const { durationSeconds } = sourceVideo;

    useEffect(() => {
        const video = videoRef.current;
        if (!video || playback === 'paused') return;

        const play = () => {
            video.play().catch((error: unknown) => {
                // 재생을 시작하기 전에 멈추면 AbortError가 오며, 이때는 이미 멈춘 상태입니다.
                if (!(error instanceof DOMException && error.name === 'AbortError')) setPlayback('paused');
            });
        };
        let animationFrame = 0;
        const loopClip = () => {
            if (video.ended || video.currentTime >= endSeconds || video.currentTime < startSeconds - 0.1) {
                video.currentTime = startSeconds;
                if (video.paused) play();
            }
            animationFrame = requestAnimationFrame(loopClip);
        };

        play();
        // 완성될 GIF처럼 고른 구간만 되풀이합니다.
        if (playback === 'clip') loopClip();
        return () => {
            cancelAnimationFrame(animationFrame);
            video.pause();
        };
    }, [playback, startSeconds, endSeconds]);

    const showScene = (seconds: number) => {
        setPlayback('paused');
        if (videoRef.current) videoRef.current.currentTime = seconds;
    };

    const handleToggleFull = () => {
        if (playback === 'full') {
            setPlayback('paused');
            return;
        }
        if (videoRef.current) videoRef.current.currentTime = 0;
        setPlayback('full');
    };

    const handleMoveStart = (seconds: number) => {
        const nextClip = moveClipStart(clip, seconds);
        onChangeClip(nextClip);
        showScene(nextClip.startSeconds);
    };

    const handleMoveEnd = (seconds: number) => {
        const nextClip = moveClipEnd(clip, seconds, durationSeconds);
        onChangeClip(nextClip);
        showScene(nextClip.endSeconds);
    };

    return (
        <section aria-labelledby="clip-title">
            <video
                ref={videoRef}
                className="w-full max-h-[60vh] rounded-3xl object-contain bg-[#2a2338]"
                style={{ aspectRatio: `${sourceVideo.width} / ${sourceVideo.height}` }}
                src={sourceVideo.url}
                aria-label="고른 영상"
                muted
                playsInline
                preload="auto"
                onEnded={() => {
                    if (playback === 'full') setPlayback('paused');
                }}
            />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <h2 id="clip-title" className="text-lg font-bold">
                    구간
                    <span className="ml-3 text-base font-normal text-[#5a5069] tabular-nums">
                        {(endSeconds - startSeconds).toFixed(1)}초 / 전체 {durationSeconds.toFixed(1)}초
                    </span>
                </h2>
                <div className="flex flex-wrap gap-2">
                    <button
                        className="shrink-0 min-h-11 px-4 flex items-center gap-2 rounded-full text-base bg-white/80 cursor-pointer transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6a45a8] motion-reduce:transition-none"
                        type="button"
                        onClick={handleToggleFull}
                    >
                        {playback === 'full' ? (
                            <Pause className="size-4" aria-hidden="true" />
                        ) : (
                            <SkipBack className="size-4" aria-hidden="true" />
                        )}
                        {playback === 'full' ? '멈추기' : '처음부터 재생'}
                    </button>
                    <button
                        className="shrink-0 min-h-11 px-4 flex items-center gap-2 rounded-full text-base bg-white/80 cursor-pointer transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6a45a8] motion-reduce:transition-none"
                        type="button"
                        onClick={() => setPlayback(playback === 'clip' ? 'paused' : 'clip')}
                    >
                        {playback === 'clip' ? (
                            <Pause className="size-4" aria-hidden="true" />
                        ) : (
                            <Play className="size-4" aria-hidden="true" />
                        )}
                        {playback === 'clip' ? '멈추기' : '구간 재생'}
                    </button>
                </div>
            </div>
            <div className="mt-3">
                <ClipSlider
                    clip={clip}
                    durationSeconds={durationSeconds}
                    onMoveStart={handleMoveStart}
                    onMoveEnd={handleMoveEnd}
                />
            </div>
            <div className="mt-3 flex flex-wrap justify-between gap-3">
                <TimeField
                    label="시작"
                    seconds={startSeconds}
                    maxSeconds={durationSeconds}
                    onChangeSeconds={handleMoveStart}
                />
                <TimeField
                    label="끝"
                    seconds={endSeconds}
                    maxSeconds={durationSeconds}
                    onChangeSeconds={handleMoveEnd}
                />
            </div>
        </section>
    );
}
