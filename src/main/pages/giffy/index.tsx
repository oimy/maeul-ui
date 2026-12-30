import { md } from '@css/container';
import clsx from 'clsx';
import { Link, useSearchParams } from 'react-router';
import ImageToImage from './image';
import VideoToGif from './video';

const TABS = [
    {
        id: 'video',
        label: '영상 → GIF',
        title: '영상을 GIF로',
        description: '필요한 구간만 골라 GIF로 저장하세요.',
    },
    {
        id: 'image',
        label: '이미지 → 이미지',
        title: '이미지를 다른 형식으로',
        description: '형식과 크기, 화질을 바꾸고 결과를 바로 확인하세요. SVG도 선명하게 키워 저장할 수 있습니다.',
    },
];

export default function GiffyPage() {
    const [searchParams] = useSearchParams();
    const activeTab = TABS.find(({ id }) => id === searchParams.get('tab')) ?? TABS[0];

    return (
        <div className="w-full min-h-full text-[#2f2640] bg-linear-to-br from-[#ffeef3] via-[#f5f0fc] to-[#e0f3ee] scheme-light">
            <div className={clsx('mx-auto max-w-6xl px-5 pt-10 pb-20', md('px-10 pt-14 pb-28'))}>
                <nav className="w-fit p-1.5 flex gap-1 rounded-full bg-white/70" aria-label="변환 종류">
                    {TABS.map(({ id, label }) => (
                        <Link
                            key={id}
                            className={clsx(
                                'min-h-11 px-5 flex items-center rounded-full text-base transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6a45a8] motion-reduce:transition-none',
                                id === activeTab.id ? 'font-bold text-white bg-[#5b3a94]' : 'hover:bg-white',
                            )}
                            to={`?tab=${id}`}
                            replace
                            aria-current={id === activeTab.id ? 'page' : undefined}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <h1 className={clsx('mt-10 text-4xl font-bold leading-tight break-keep', md('text-5xl leading-tight'))}>
                    {activeTab.title}
                </h1>
                <p className="mt-5 mb-10 text-lg leading-relaxed break-keep">
                    {activeTab.description} 파일은 서버로 보내지 않고 이 브라우저 안에서만 변환합니다.
                </p>
                {/* 탭을 오가도 고른 파일과 진행 중인 변환이 사라지지 않도록 숨기기만 합니다. */}
                <div hidden={activeTab.id !== 'video'}>
                    <VideoToGif />
                </div>
                <div hidden={activeTab.id !== 'image'}>
                    <ImageToImage />
                </div>
            </div>
        </div>
    );
}
