import LogoWhiteSvg from '@assets/logo-white.svg?react';
import { md } from '@css/container';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const INTRO_LINES = [
    { before: '마을은 ', highlight: '아마추어 작가의 예술', after: '을 사고파는 곳입니다.', highlighter: '#ffffff' },
    { before: '잠재력 있는 ', highlight: '원석', after: '을 찾아 -', highlighter: '#ffffff' },
    { before: '그들이 깎고 단련될 ', highlight: '시간', after: '을 만들어주고', highlighter: '#ffffff' },
    { before: '찬란히 빛날 ', highlight: '미래', after: '에 투자하세요.', highlighter: '#ffffff' },
];

const LOGO_SPIN_SECONDS = 2.4;
const LINE_INTERVAL_SECONDS = 1.2;
const HIGHLIGHTER_THICKNESS = '30%';

interface HeroIntroProps {
    status: 'waiting' | 'playing' | 'finished';
}

export default function HeroIntro({ status }: HeroIntroProps) {
    const introRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline>(null);

    useGSAP(
        () => {
            gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
                const timeline = gsap.timeline({ paused: true });

                timeline
                    .fromTo(
                        '[data-intro-logo]',
                        { rotation: -180, scale: 0.7 },
                        { rotation: 0, scale: 1, duration: LOGO_SPIN_SECONDS, ease: 'power1.inOut' },
                    )
                    .fromTo('[data-intro-logo]', { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'none' }, 0)
                    .fromTo('[data-intro-name]', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'sine.out' })
                    .addLabel('lines', 0)
                    .fromTo(
                        '[data-intro-line]',
                        { opacity: 0, y: 28 },
                        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: LINE_INTERVAL_SECONDS },
                        'lines',
                    )
                    .fromTo(
                        '[data-intro-highlight]',
                        { backgroundSize: `0% ${HIGHLIGHTER_THICKNESS}` },
                        {
                            backgroundSize: `100% ${HIGHLIGHTER_THICKNESS}`,
                            duration: 0.6,
                            ease: 'power2.inOut',
                            stagger: LINE_INTERVAL_SECONDS,
                        },
                        `lines+=${LINE_INTERVAL_SECONDS}`,
                    );

                timelineRef.current = timeline;
                return () => {
                    timelineRef.current = null;
                };
            });
        },
        { scope: introRef },
    );

    useGSAP(
        () => {
            if (status === 'playing') timelineRef.current?.play();
            if (status === 'finished') timelineRef.current?.progress(1);
        },
        { dependencies: [status] },
    );

    return (
        <div ref={introRef} className="w-full mt-auto flex flex-row items-end justify-center">
            <div className="w-fit flex flex-col gap-4 items-center m-6">
                <LogoWhiteSvg data-intro-logo className="w-30 h-30" aria-hidden="true" />
                <span
                    data-intro-name
                    className="text-lg tracking-wider"
                    style={{
                        fontFamily: '"Playwrite FR Trad", serif',
                        WebkitTextStroke: '0.6px currentColor',
                    }}
                >
                    MAEUL
                </span>
            </div>
            <div className={clsx('px-5 mb-6', md('px-8'))}>
                <p
                    className={clsx(
                        'max-w-xl mt-5 text-base leading-relaxed break-keep',
                        md('text-2xl leading-relaxed'),
                    )}
                >
                    {INTRO_LINES.map((line) => (
                        <span key={line.highlight} data-intro-line className="block">
                            {line.before}
                            <b
                                data-intro-highlight
                                className="bg-no-repeat bg-bottom-left"
                                style={{
                                    backgroundImage: `linear-gradient(${line.highlighter}50, ${line.highlighter}50)`,
                                    backgroundSize: `100% ${HIGHLIGHTER_THICKNESS}`,
                                }}
                            >
                                {line.highlight}
                            </b>
                            {line.after}{' '}
                        </span>
                    ))}
                </p>
            </div>
        </div>
    );
}
