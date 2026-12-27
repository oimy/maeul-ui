import heroPosterImage from '@assets/previews/art-hero-poster.jpg';
import clsx from 'clsx';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import EntrancePartial from '../entrance';
import HeroIntro from './hero-intro.component';
import HeroTitle from './hero-title';
import TideBackground from './tide-background.component';

const HERO_VIDEO_URL = 'https://file.soia.asia/videos/painting-main.mp4';

interface HeroPartialProps {
    /** 첫 화면을 벗어나면 남은 제목과 소개를 기다리지 않고 보여줍니다. */
    isLeft: boolean;
    onLeave: () => void;
    onEnterGallery: () => void;
}

export default function HeroPartial({ isLeft, onLeave, onEnterGallery }: HeroPartialProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [introStatus, setIntroStatus] = useState<'waiting' | 'playing' | 'finished'>('waiting');
    const shouldReduceMotion = useReducedMotion();
    const shownIntroStatus = isLeft && introStatus === 'waiting' ? 'playing' : introStatus;

    // 제목을 그리는 동안 누르면 제목을 완성하고, 그 뒤에는 첫 화면 어디를 눌러도 다음 화면으로 넘어갑니다.
    useEffect(() => {
        if (isLeft) return;

        const skipIntro = () => setIntroStatus(introStatus === 'waiting' ? 'playing' : 'finished');
        const handleClick = (event: MouseEvent) => {
            if (event.target instanceof Element && event.target.closest('button, a')) return;
            if (introStatus === 'waiting' && !shouldReduceMotion) skipIntro();
            else onLeave();
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') skipIntro();
        };

        window.addEventListener('click', handleClick);
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('click', handleClick);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [introStatus, isLeft, onLeave, shouldReduceMotion]);

    const handleTitleFinish = () => setIntroStatus((status) => (status === 'waiting' ? 'playing' : status));

    return (
        <div className="relative isolate w-full min-h-[200svh] flex flex-col text-white">
            <section data-scene className="relative isolate w-full h-svh shrink-0 bg-[#2b2622] cursor-pointer">
                <video
                    ref={videoRef}
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-[54%_center]"
                    src={HERO_VIDEO_URL}
                    poster={heroPosterImage}
                    autoPlay={!shouldReduceMotion}
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                    tabIndex={-1}
                />
                <div
                    className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-linear-to-t from-[#1d1512]/90 via-[#1d1512]/65 via-50% to-transparent"
                    aria-hidden="true"
                />
                {/* 다음 화면의 첫 색과 만나는 자리에서 영상을 완전히 덮어 경계를 없앱니다. */}
                <div
                    className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-linear-to-t from-[#1d1512] to-transparent"
                    aria-hidden="true"
                />
                <HeroTitle isSkipped={shownIntroStatus !== 'waiting'} onFinish={handleTitleFinish} />
            </section>

            <div data-scene className="absolute inset-x-0 top-[100svh] bottom-0 -z-10" aria-hidden="true">
                <TideBackground />
            </div>
            <div className={clsx('sticky bottom-0 z-10 shrink-0 mt-[3svh]', !isLeft && 'cursor-pointer')}>
                <HeroIntro status={shownIntroStatus} />
            </div>
            <EntrancePartial onBrowse={onEnterGallery} />
        </div>
    );
}
