import paperImage from '@assets/backgrounds/pexels-gabby-k-7794361.jpg';
import { lg, max_md, md, sm } from '@css/container';
import clsx from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import BusinessCard from './business-card.component';
import ToyCard, { type Toy } from './toy-card.component';
import ToyIntro from './toy-intro.component';

const TOYS: Toy[] = [
    {
        id: 'peg-board',
        name: '콕콕 그림 친구들',
        category: '핀 꽂기 그림판',
        description: '강아지와 애벌레 그림의 구멍에 알록달록한 핀을 콕콕 꽂아 그림을 완성해요.',
        videoUrl: 'https://file.soia.asia/videos/toy-0-screw.mp4',
        blockClassName: 'bg-linear-to-br from-[#d6f5df] to-[#a9e6c0]',
        studClassName: 'bg-[#a9e6c0]',
    },
    {
        id: 'shape-tower',
        name: '차곡차곡 모양탑',
        category: '도형 끼워 쌓기',
        description: '공, 원판, 사각판을 기둥에 끼워요. 순서를 바꾸면 매번 다른 탑이 됩니다.',
        videoUrl: 'https://file.soia.asia/videos/toy-1-file.mp4',
        blockClassName: 'bg-linear-to-br from-[#d9efff] to-[#a9d8fb]',
        studClassName: 'bg-[#a9d8fb]',
    },
    {
        id: 'rainbow-tower',
        name: '딸깍딸깍 무지개탑',
        category: '연결 블록',
        description: '블록을 위로 딸깍 끼워 길게 이어요. 색 규칙을 만들고 길이도 견줘 봅니다.',
        videoUrl: 'https://file.soia.asia/videos/toy-2-tower.mp4',
        blockClassName: 'bg-linear-to-br from-[#e8e0ff] to-[#cbbcfb]',
        studClassName: 'bg-[#cbbcfb]',
    },
    {
        id: 'balance-stones',
        name: '기우뚱 조약돌',
        category: '균형 쌓기 블록',
        description: '모양이 제각각인 돌을 조심조심 쌓아요. 와르르 무너질 때가 가장 재미있습니다.',
        videoUrl: 'https://file.soia.asia/videos/toy-3-rock.mp4',
        blockClassName: 'bg-linear-to-br from-[#fff3bd] to-[#ffdd80]',
        studClassName: 'bg-[#ffdd80]',
    },
    {
        id: 'wind-play',
        name: '빙글방울 바람놀이',
        category: '바람개비와 비눗방울',
        description: '바람개비를 돌리고 비눗방울을 불어요. 보이지 않는 바람과 노는 장난감입니다.',
        videoUrl: 'https://file.soia.asia/videos/toy-4-bubble.mp4',
        blockClassName: 'bg-linear-to-br from-[#ffe0ea] to-[#ffbdd0]',
        studClassName: 'bg-[#ffbdd0]',
    },
    {
        id: 'color-cars',
        name: '알록달록 붕붕이',
        category: '색깔 맞추기 판',
        description: '자동차 판의 동그란 구멍에 같은 색 조각을 채워요. 다 채우면 출발 준비 완료!',
        videoUrl: 'https://file.soia.asia/videos/toy-5-color.mp4',
        blockClassName: 'bg-linear-to-br from-[#ffdfd6] to-[#ffb9aa]',
        studClassName: 'bg-[#ffb9aa]',
    },
];

// 단계를 바꿨다가 돌아올 때는 등장 장면을 다시 보여주지 않습니다.
let hasPlayedIntro = false;

export default function ResumeStepPage2() {
    const [isIntroFinished, setIsIntroFinished] = useState(hasPlayedIntro);
    const shouldReduceMotion = useReducedMotion();
    const isPageVisible = isIntroFinished || shouldReduceMotion;

    const handleIntroFinish = () => {
        hasPlayedIntro = true;
        setIsIntroFinished(true);
    };

    return (
        <div
            className="w-full min-h-full text-[#2b3350] bg-[#e9e9ee] bg-cover bg-center text-base overflow-x-hidden"
            style={{ backgroundImage: `url(${paperImage})` }}
        >
            <AnimatePresence>{!isPageVisible && <ToyIntro onFinish={handleIntroFinish} />}</AnimatePresence>

            <div className="min-h-svh flex flex-col">
                <motion.header
                    className={clsx(
                        'w-full max-w-6xl mx-auto px-5 py-14 flex flex-1 flex-col items-center justify-center gap-12',
                        md('px-8'),
                    )}
                    initial={false}
                    animate={isPageVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.45, duration: 0.7, ease: 'easeOut' }}
                >
                    <BusinessCard />
                </motion.header>
            </div>

            <motion.section
                className={clsx('max-w-6xl mx-auto scroll-mt-8 px-5 pb-28', max_md('portrait:max-w-106'), md('px-8'))}
                id="toys"
                aria-labelledby="toys-title"
                initial={false}
                animate={isPageVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
                transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.65, duration: 0.7, ease: 'easeOut' }}
            >
                {/* 세로로 든 휴대폰에서는 명함처럼 제목과 카드를 90도 돌려, 휴대폰을 돌리면 옆으로 이어지게 보여줍니다. */}
                <div
                    className={clsx(
                        'flex flex-col gap-3',
                        max_md(
                            'portrait:w-full portrait:h-72',
                            'portrait:[text-orientation:sideways] portrait:[writing-mode:vertical-rl]',
                        ),
                    )}
                >
                    <h2 className="text-3xl font-bold" id="toys-title">
                        대표 창작 장난감
                    </h2>
                    <p className="text-[#3f4866] text-lg leading-relaxed break-keep">
                        장난감에 마우스를 올리면 움직이고, 누르면 화면 가득 커집니다.
                    </p>
                </div>
                <ul
                    className={clsx(
                        'mt-10 grid gap-x-6 gap-y-10',
                        max_md('portrait:grid-cols-1'),
                        sm('grid-cols-2'),
                        lg('grid-cols-3'),
                    )}
                >
                    {TOYS.map((toy) => (
                        <li className={max_md('portrait:aspect-[7/6] portrait:relative')} key={toy.id}>
                            <div
                                className={clsx(
                                    'h-full',
                                    max_md(
                                        'portrait:w-6/7 portrait:aspect-[6/7] portrait:h-auto portrait:absolute portrait:top-1/2 portrait:left-1/2',
                                        'portrait:-translate-1/2 portrait:rotate-90',
                                    ),
                                )}
                            >
                                <ToyCard toy={toy} />
                            </div>
                        </li>
                    ))}
                </ul>
            </motion.section>
        </div>
    );
}
