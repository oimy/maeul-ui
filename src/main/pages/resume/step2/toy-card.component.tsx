import { max_md } from '@css/container';
import clsx from 'clsx';
import { animate, motion, useReducedMotion } from 'motion/react';
import { useEffect, useEffectEvent, useRef, useState, type SyntheticEvent } from 'react';

export interface Toy {
    id: string;
    name: string;
    category: string;
    description: string;
    videoUrl: string;
    blockClassName: string;
    studClassName: string;
}

type PlaybackStatus = 'idle' | 'buffering' | 'playing' | 'error';

const PLAYBACK_LABELS: Record<PlaybackStatus, string> = {
    idle: '▶ 올려서 재생',
    buffering: '영상 불러오는 중',
    playing: '노는 중!',
    error: '영상을 불러오지 못했어요. 새로고침해 주세요.',
};

function getReceivedPercent(video: HTMLVideoElement) {
    if (!Number.isFinite(video.duration) || video.duration === 0) return 0;

    let receivedSeconds = 0;
    for (let rangeIndex = 0; rangeIndex < video.buffered.length; rangeIndex += 1) {
        receivedSeconds += video.buffered.end(rangeIndex) - video.buffered.start(rangeIndex);
    }
    return Math.min(100, Math.floor((receivedSeconds / video.duration) * 100));
}

// 화면 가운데에 펼쳐진 영상을 카드가 있는 자리와 크기로 옮기는 값입니다.
function getCardTransform(card: HTMLElement, frame: HTMLElement) {
    const cardBounds = card.getBoundingClientRect();
    const scale = card.offsetWidth / frame.offsetWidth;
    const offsetX = cardBounds.left + cardBounds.width / 2 - window.innerWidth / 2;
    const offsetY = cardBounds.top + cardBounds.height / 2 - window.innerHeight / 2;
    // 90도 돌린 영상은 이동 방향도 함께 돌아가므로, 돌아간 축에 맞춰 바꿉니다.
    const isRotated = getComputedStyle(frame).rotate === '90deg';

    return {
        x: isRotated ? offsetY : offsetX,
        y: isRotated ? -offsetX : offsetY,
        scale,
        borderRadius: parseFloat(getComputedStyle(card).borderRadius) / scale,
    };
}

export default function ToyCard({ toy }: { toy: Toy }) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const popoverRef = useRef<HTMLSpanElement>(null);
    const backdropRef = useRef<HTMLSpanElement>(null);
    const frameRef = useRef<HTMLSpanElement>(null);
    const expandAnimationsRef = useRef<ReturnType<typeof animate>[]>([]);
    const isClosingRef = useRef(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>('idle');
    const [hasFirstFrame, setHasFirstFrame] = useState(false);
    const [receivedPercent, setReceivedPercent] = useState(0);
    const [isReceiving, setIsReceiving] = useState(true);
    const shouldReduceMotion = useReducedMotion();
    const isLoading = playbackStatus === 'buffering' || (!hasFirstFrame && playbackStatus !== 'error');

    const handleReceivedChange = (event: SyntheticEvent<HTMLVideoElement>) => {
        const video = event.currentTarget;
        setReceivedPercent(getReceivedPercent(video));
        // 브라우저는 영상을 끝까지 받지 않고 멈추기도 하므로, 실제로 받는 중일 때만 진행률을 표시합니다.
        setIsReceiving(video.networkState === HTMLMediaElement.NETWORK_LOADING);
    };

    const playVideo = () => {
        // 재생이 시작되기 전에 마우스가 나가면 play()가 취소됩니다. 로딩 실패는 onError에서 처리합니다.
        videoRef.current?.play().catch(() => undefined);
    };

    const handlePreviewStart = () => {
        if (!shouldReduceMotion) playVideo();
    };

    const resetVideo = () => {
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        video.currentTime = 0;
    };

    const handlePreviewEnd = () => {
        if (!isExpanded) resetVideo();
    };

    const stopExpandAnimations = () => {
        expandAnimationsRef.current.forEach((animation) => animation.stop());
        expandAnimationsRef.current = [];
    };

    const openExpanded = () => {
        const button = buttonRef.current;
        const popover = popoverRef.current;
        const backdrop = backdropRef.current;
        const frame = frameRef.current;
        if (!button || !popover || !backdrop || !frame) return;

        popover.showPopover();
        // Safari와 Firefox는 버튼을 눌러도 포커스를 옮기지 않아, Enter로도 닫을 수 있게 직접 옮깁니다.
        button.focus({ preventScroll: true });
        setIsExpanded(true);
        playVideo();
        if (shouldReduceMotion) return;

        const cardTransform = getCardTransform(button, frame);
        const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };
        expandAnimationsRef.current = [
            animate(backdrop, { opacity: [0, 1] }, transition),
            animate(
                frame,
                {
                    x: [cardTransform.x, 0],
                    y: [cardTransform.y, 0],
                    scale: [cardTransform.scale, 1],
                    borderRadius: [cardTransform.borderRadius, 0],
                },
                transition,
            ),
        ];
    };

    const closeExpanded = async () => {
        const button = buttonRef.current;
        const popover = popoverRef.current;
        const backdrop = backdropRef.current;
        const frame = frameRef.current;
        if (!button || !popover || !backdrop || !frame || isClosingRef.current) return;

        if (!shouldReduceMotion) {
            isClosingRef.current = true;
            // 확대 도중에 닫아도 지금 크기에서 이어서 줄어듭니다.
            stopExpandAnimations();
            const transition = { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const };
            expandAnimationsRef.current = [
                animate(backdrop, { opacity: 0 }, transition),
                animate(frame, getCardTransform(button, frame), transition),
            ];
            await Promise.all(expandAnimationsRef.current);
            isClosingRef.current = false;
        }

        // 줄어드는 동안 다른 페이지로 이동했으면 이미 사라진 뒤입니다.
        if (!popover.isConnected) return;
        popover.hidePopover();
        setIsExpanded(false);

        // 닫힌 뒤의 마우스 위치를 알려주는 방식이 브라우저마다 달라, 항상 첫 장면으로 되돌립니다.
        resetVideo();
    };

    const handleClick = () => {
        if (isExpanded) closeExpanded();
        else openExpanded();
    };

    const handleExpandedKeyDown = useEffectEvent((event: KeyboardEvent) => {
        if (event.key === 'Escape') closeExpanded();
        // 영상에 가려진 뒤쪽 버튼으로 포커스가 넘어가지 않게 합니다.
        if (event.key === 'Tab') event.preventDefault();
    });

    useEffect(() => {
        if (!isExpanded) return;
        const handleKeyDown = (event: KeyboardEvent) => handleExpandedKeyDown(event);
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isExpanded]);

    return (
        <motion.article
            className="h-full flex flex-col rounded-2xl transition-shadow duration-300 ease-out hover:shadow-xl"
            whileHover={shouldReduceMotion ? undefined : { y: -8, rotate: -0.6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
        >
            <div className="px-6 flex justify-around" aria-hidden="true">
                <span className={clsx('w-12 h-4 rounded-t-lg', toy.studClassName)} />
                <span className={clsx('w-12 h-4 rounded-t-lg', toy.studClassName)} />
                <span className={clsx('w-12 h-4 rounded-t-lg', toy.studClassName)} />
                <span className={clsx('w-12 h-4 rounded-t-lg', toy.studClassName)} />
            </div>

            <div className={clsx('p-3 flex flex-1 flex-col rounded-2xl', toy.blockClassName)}>
                <button
                    ref={buttonRef}
                    className={clsx(
                        'w-full aspect-video relative block',
                        'bg-white/60',
                        'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#2b3350] overflow-hidden rounded-xl',
                        isExpanded ? 'cursor-zoom-out' : 'cursor-zoom-in',
                    )}
                    type="button"
                    aria-label={isExpanded ? `${toy.name} 영상 닫기` : `${toy.name} 영상 크게 보기`}
                    aria-busy={isLoading}
                    onMouseEnter={handlePreviewStart}
                    onMouseLeave={handlePreviewEnd}
                    onFocus={handlePreviewStart}
                    onBlur={handlePreviewEnd}
                    onClick={handleClick}
                >
                    {/* 같은 영상 요소를 최상위 레이어로 띄워, 받은 분량과 재생 위치를 유지한 채 창을 가득 채웁니다. */}
                    <span
                        ref={popoverRef}
                        className={clsx(
                            'w-full h-full relative block',
                            'text-inherit bg-transparent',
                            'overflow-hidden open:fixed open:inset-0 open:flex open:items-center open:justify-center',
                        )}
                        popover="manual"
                    >
                        <span ref={backdropRef} className="absolute inset-0 hidden bg-black [:popover-open>&]:block" />
                        {/* 확대·축소 값은 띄운 동안에만 적용해, 닫힌 카드에 남지 않게 합니다. */}
                        <span
                            ref={frameRef}
                            className={clsx(
                                'w-full h-full relative block shrink-0',
                                'overflow-hidden [:popover-open>&]:aspect-video [:popover-open>&]:h-auto [:popover-open>&]:w-[min(100vw,calc(100dvh*16/9))] [:not(:popover-open)>&]:transform-none! [:not(:popover-open)>&]:rounded-none!',
                                max_md(
                                    'portrait:[:popover-open>&]:w-[min(100dvh,calc(100vw*16/9))] portrait:[:popover-open>&]:rotate-90',
                                ),
                            )}
                        >
                            <video
                                ref={videoRef}
                                className="w-full h-full object-cover"
                                src={toy.videoUrl}
                                preload="auto"
                                muted
                                loop
                                playsInline
                                onLoadedData={(event) => {
                                    setHasFirstFrame(true);
                                    handleReceivedChange(event);
                                }}
                                onProgress={handleReceivedChange}
                                onSuspend={handleReceivedChange}
                                onWaiting={(event) => {
                                    if (!event.currentTarget.paused) setPlaybackStatus('buffering');
                                }}
                                onPlaying={() => setPlaybackStatus('playing')}
                                onPause={() => setPlaybackStatus('idle')}
                                onError={() => setPlaybackStatus('error')}
                            />
                            {isLoading ? (
                                <motion.span
                                    className={clsx(
                                        'absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#2b3350] text-base font-bold',
                                        hasFirstFrame ? 'bg-white/80' : 'bg-white',
                                    )}
                                    // 반복 재생으로 잠깐 멈출 때는 로딩바가 깜빡이지 않도록 조금 늦게 표시합니다.
                                    initial={{ opacity: hasFirstFrame ? 0 : 1 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.25, duration: shouldReduceMotion ? 0 : 0.15 }}
                                >
                                    {PLAYBACK_LABELS.buffering}
                                    {hasFirstFrame && ` ${receivedPercent}%`}
                                    <span className="w-3/5 max-w-md h-4 bg-[#2b3350]/10 overflow-hidden rounded-full">
                                        {hasFirstFrame ? (
                                            <span
                                                className={clsx(
                                                    'h-full block origin-left transition-transform duration-300 motion-reduce:transition-none',
                                                    toy.studClassName,
                                                )}
                                                style={{ transform: `scaleX(${receivedPercent / 100})` }}
                                            />
                                        ) : (
                                            <motion.span
                                                className={clsx('w-2/5 h-full block rounded-full', toy.studClassName)}
                                                initial={{ x: shouldReduceMotion ? '75%' : '-100%' }}
                                                animate={shouldReduceMotion ? undefined : { x: '250%' }}
                                                transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity }}
                                            />
                                        )}
                                    </span>
                                </motion.span>
                            ) : (
                                <>
                                    {isReceiving && playbackStatus !== 'error' && (
                                        <>
                                            <span
                                                className={clsx(
                                                    'px-3 py-1 absolute right-2 bottom-4',
                                                    'text-[#2b3350] bg-white/95 text-sm font-bold tabular-nums',
                                                    'rounded-full',
                                                )}
                                            >
                                                {receivedPercent}% 받음
                                            </span>
                                            <span className="h-2 absolute inset-x-0 bottom-0 bg-white/80">
                                                <span
                                                    className={clsx(
                                                        'h-full block',
                                                        'bg-[#2b3350]',
                                                        'origin-left transition-transform duration-300 motion-reduce:transition-none',
                                                    )}
                                                    style={{ transform: `scaleX(${receivedPercent / 100})` }}
                                                />
                                            </span>
                                        </>
                                    )}
                                </>
                            )}
                        </span>
                    </span>
                </button>

                <div className="px-2 pt-5 pb-3">
                    <h3 className="text-[#2b3350] text-xl font-bold">{toy.name}</h3>
                    <p className="mt-1 text-[#3f4866] text-sm font-bold">{toy.category}</p>
                    <p className="mt-3 text-[#2b3350] text-base leading-relaxed break-keep">{toy.description}</p>
                </div>
            </div>
        </motion.article>
    );
}
