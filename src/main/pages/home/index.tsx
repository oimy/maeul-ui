import artPreviewImage from '@assets/previews/art.jpg';
import fabricPreviewImage from '@assets/previews/fabric.jpg';
import resumePreviewImage from '@assets/previews/resume.jpg';
import { lg, md } from '@css/container';
import clsx from 'clsx';
import OilPaintBackground from './oil-paint-background';
import SampleCard, { type Sample } from './sample-card.component';

const SAMPLES: Sample[] = [
    {
        path: '/fabric',
        name: '마을 패브릭',
        category: '쇼핑몰',
        description: '린넨, 코튼, 울, 실크 원단을 소개하고 판매하는 홈페이지입니다.',
        previewImage: fabricPreviewImage,
        panelClassName: 'bg-linear-to-br from-[#e3f1e6] to-[#c9e2d6]',
    },
    {
        path: '/resume',
        name: '장난감 발명가 홍길동',
        category: '이력서',
        description: '뒤집어 보는 명함과 직접 만든 장난감 영상으로 자신을 소개하는 홈페이지입니다.',
        previewImage: resumePreviewImage,
        panelClassName: 'bg-linear-to-br from-[#ffeadb] to-[#f8d3d6]',
    },
    {
        path: '/art',
        name: '첫획',
        category: '미술 거래 플랫폼',
        description: '아마추어 작가의 그림을 붓질 한 줄을 따라 감상하고 살 수 있는 홈페이지입니다.',
        previewImage: artPreviewImage,
        panelClassName: 'bg-linear-to-br from-[#e6e3fa] to-[#c9e4f2]',
    },
];

export default function HomePage() {
    return (
        <div className="relative isolate w-full min-h-full text-[#263042] bg-linear-to-b from-white to-[#edf3fa] text-shadow-[0_0_10px_rgb(255_255_255/85%)] overflow-x-clip">
            <OilPaintBackground />
            <div className={clsx('w-full mx-auto px-5 pt-14 pb-20', md('px-8 pt-16 pb-28'))}>
                <header className={clsx('grid items-center gap-10')}>
                    <div>
                        <h1
                            className={clsx(
                                'text-4xl font-bold leading-tight tracking-tight break-keep',
                                lg('text-6xl leading-tight'),
                            )}
                        >
                            우리 함께 홈페이지 키우기
                        </h1>
                        <h2>처음 홈페이지 만나기 예시</h2>
                        <p className="max-w-xl mt-5 text-[#536074] text-lg leading-relaxed break-keep">
                            샘플마다 세 단계의 화면이 있습니다. <br />
                            1단계부터 3단계까지 바꿔 보며 무엇이 달라지는지 확인해 보세요.
                        </p>
                    </div>
                </header>

                <section className={clsx('mt-14', md('mt-16'))} aria-label="홈페이지 샘플 목록">
                    <ul className={clsx('grid gap-12', md('grid-cols-2 gap-8'), lg('grid-cols-3'))}>
                        {SAMPLES.map((sample) => (
                            <li key={sample.path}>
                                <SampleCard sample={sample} />
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
}
