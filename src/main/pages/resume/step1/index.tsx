import screwVideo from '@assets/toys/toy-0-screw.mp4';
import pileVideo from '@assets/toys/toy-1-file.mp4';
import towerVideo from '@assets/toys/toy-2-tower.mp4';
import rockVideo from '@assets/toys/toy-3-rock.mp4';
import bubbleVideo from '@assets/toys/toy-4-bubble.mp4';
import colorVideo from '@assets/toys/toy-5-color.mp4';
import BusinessCard from './business-card.component';
import ToyCard, { type Toy } from './toy-card.component';

const TOYS: Toy[] = [
    {
        id: 'peg-board',
        name: '콕콕 그림 친구들',
        category: '핀 꽂기 그림판',
        description: '강아지와 애벌레 그림의 구멍에 알록달록한 핀을 콕콕 꽂아 그림을 완성해요.',
        videoUrl: screwVideo,
        blockClassName: 'bg-linear-to-br from-[#d6f5df] to-[#a9e6c0]',
        studClassName: 'bg-[#a9e6c0]',
    },
    {
        id: 'shape-tower',
        name: '차곡차곡 모양탑',
        category: '도형 끼워 쌓기',
        description: '공, 원판, 사각판을 기둥에 끼워요. 순서를 바꾸면 매번 다른 탑이 됩니다.',
        videoUrl: pileVideo,
        blockClassName: 'bg-linear-to-br from-[#d9efff] to-[#a9d8fb]',
        studClassName: 'bg-[#a9d8fb]',
    },
    {
        id: 'rainbow-tower',
        name: '딸깍딸깍 무지개탑',
        category: '연결 블록',
        description: '블록을 위로 딸깍 끼워 길게 이어요. 색 규칙을 만들고 길이도 견줘 봅니다.',
        videoUrl: towerVideo,
        blockClassName: 'bg-linear-to-br from-[#e8e0ff] to-[#cbbcfb]',
        studClassName: 'bg-[#cbbcfb]',
    },
    {
        id: 'balance-stones',
        name: '기우뚱 조약돌',
        category: '균형 쌓기 블록',
        description: '모양이 제각각인 돌을 조심조심 쌓아요. 와르르 무너질 때가 가장 재미있습니다.',
        videoUrl: rockVideo,
        blockClassName: 'bg-linear-to-br from-[#fff3bd] to-[#ffdd80]',
        studClassName: 'bg-[#ffdd80]',
    },
    {
        id: 'wind-play',
        name: '빙글방울 바람놀이',
        category: '바람개비와 비눗방울',
        description: '바람개비를 돌리고 비눗방울을 불어요. 보이지 않는 바람과 노는 장난감입니다.',
        videoUrl: bubbleVideo,
        blockClassName: 'bg-linear-to-br from-[#ffe0ea] to-[#ffbdd0]',
        studClassName: 'bg-[#ffbdd0]',
    },
    {
        id: 'color-cars',
        name: '알록달록 붕붕이',
        category: '색깔 맞추기 판',
        description: '자동차 판의 동그란 구멍에 같은 색 조각을 채워요. 다 채우면 출발 준비 완료!',
        videoUrl: colorVideo,
        blockClassName: 'bg-linear-to-br from-[#ffdfd6] to-[#ffb9aa]',
        studClassName: 'bg-[#ffb9aa]',
    },
];

export default function ResumeStepPage1() {
    return (
        <div className="min-h-full w-full overflow-x-hidden bg-linear-to-b from-[#dff1ff] via-[#f7f4ff] to-[#ffeef0] text-base text-[#2b3350]">
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap" />

            <div className="flex min-h-svh flex-col">
                <header className="mx-auto flex w-full flex-1 max-w-6xl flex-col items-center justify-center gap-12 px-5 py-14 md:px-8">
                    <BusinessCard />
                    <a
                        className="inline-block rounded-2xl bg-[#2b3350] px-7 py-4 text-lg font-bold text-white shadow-[0_6px_0_#141a30] transition-transform hover:-translate-y-1 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b3350] active:translate-y-1 motion-reduce:transition-none"
                        href="#toys"
                    >
                        대표작 가지고 놀기
                    </a>
                </header>
            </div>

            <section
                className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-28 md:px-8"
                id="toys"
                aria-labelledby="toys-title"
            >
                <h2 className="font-['Jua'] text-4xl" id="toys-title">
                    대표작
                </h2>
                <p className="mt-3 text-lg leading-relaxed break-keep text-[#3f4866]">
                    장난감에 마우스를 올리면 움직이고, 누르면 화면 가득 커집니다.
                </p>
                <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {TOYS.map((toy) => (
                        <li key={toy.id}>
                            <ToyCard toy={toy} />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
