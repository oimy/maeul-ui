import { lg, md } from '@css/container';
import clsx from 'clsx';
import OilPaintBackground from './oil-paint-background';
import SamplePanelPartial from './sample-panel.partial';
import { GAME_PIXEL_SAMPLES, HOMEPAGE_FIRST_SAMPLES, HOMEPAGE_GROW_SAMPLES, TOOL_SAMPLES } from './samples';

export default function HomePage() {
    return (
        <div className="relative isolate w-full min-h-full text-[#263042] bg-linear-to-b from-white to-[#edf3fa] text-shadow-[0_0_10px_rgb(255_255_255/85%)] overflow-x-clip">
            <OilPaintBackground />
            <div className={clsx('w-full p-10', md('px-18 pt-26 pb-38'))}>
                <h1
                    className={clsx(
                        'text-4xl font-bold leading-tight tracking-tight break-keep',
                        lg('text-6xl leading-tight'),
                    )}
                >
                    우리 함께 키우기 샘플
                </h1>
                <SamplePanelPartial
                    title="홈페이지 처음 만나기"
                    subtitles={[
                        '처음 만나는 홈페이지의 예상 결과물입니다.',
                        '1단계부터 3단계까지 바꿔 보며 무엇이 달라지는지 확인해 보세요.',
                    ]}
                    samples={HOMEPAGE_FIRST_SAMPLES}
                />
                <hr className="w-20 mt-10 border-5 rounded border-gray-300" />
                <SamplePanelPartial
                    title="홈페이지 키우기"
                    subtitles={[
                        '홈페이지를 직접 키운 결과입니다.',
                        '한 번으로 끝이 아니라, 꾸준히 기능이나 디자인을 수정할 수 있습니다.',
                    ]}
                    samples={HOMEPAGE_GROW_SAMPLES}
                />
                <SamplePanelPartial
                    title="게임 키우기"
                    subtitles={[
                        'JS 기반 게임 엔진을 통해 웹에서 게임을 만들 수 있습니다.',
                        '휴리스틱 기법을 바탕으로 하루하루 달라지는 상호작용과 스토리라인이 강점입니다.',
                    ]}
                    samples={GAME_PIXEL_SAMPLES}
                />
                <SamplePanelPartial
                    title="도구 키우기"
                    subtitles={[
                        '필요한 기능을 웹에서 바로 쓰는 도구로 만들 수 있습니다.',
                        '파일을 서버로 보내지 않고 브라우저 안에서 처리합니다.',
                    ]}
                    samples={TOOL_SAMPLES}
                />
            </div>
        </div>
    );
}
