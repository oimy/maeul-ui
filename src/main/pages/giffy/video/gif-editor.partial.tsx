import { lg, md } from '@css/container';
import clsx from 'clsx';
import { useState } from 'react';
import BlobImage from '../blob-image.component';
import ChoiceGroup from '../choice-group.component';
import ConversionPanel from '../conversion-panel.component';
import { formatFileSize } from '../format-file-size';
import useConversion from '../use-conversion';
import ClipEditor from './clip-editor.component';
import { convertVideoToGif } from './convert-video';
import {
    COLOR_COUNTS,
    countFrames,
    createDefaultSettings,
    FRAME_RATES,
    getGifSize,
    getShortSideOptions,
    type GifSettings,
} from './gif-settings';
import type { SourceVideo } from './source-video';
import useSizeEstimate, { type SizeEstimate } from './use-size-estimate';

interface GifEditorPartialProps {
    sourceVideo: SourceVideo;
    onReset: () => void;
}

const LARGE_GIF_SIZE_BYTES = 20_000_000;

const describeEstimate = (estimate: SizeEstimate) => {
    if (estimate.status === 'calculating') return '계산하는 중';
    if (estimate.status === 'failed') return '계산하지 못함';
    return `약 ${formatFileSize(estimate.sizeBytes)}`;
};

export default function GifEditorPartial({ sourceVideo, onReset }: GifEditorPartialProps) {
    const [settings, setSettings] = useState(() => createDefaultSettings(sourceVideo));
    const { conversion, startConversion, cancelConversion } = useConversion();
    const isConverting = conversion.status === 'converting';
    const estimate = useSizeEstimate({ sourceVideo, settings, isPaused: isConverting });
    const gifSize = getGifSize(sourceVideo, settings.shortSidePx);
    const originalShortSide = Math.min(sourceVideo.width, sourceVideo.height);

    const changeSettings = (changedSettings: Partial<GifSettings>) => setSettings({ ...settings, ...changedSettings });

    const handleConvert = () =>
        startConversion({
            suggestedName: `${sourceVideo.file.name.replace(/\.[^.]+$/, '')}.gif`,
            fileType: { description: 'GIF 이미지', mimeType: 'image/gif', extension: '.gif' },
            convertFailure: '영상을 변환하지 못했습니다. 해상도를 낮추거나 구간을 줄여 다시 시도해 주세요.',
            convert: (signal, onProgress) => convertVideoToGif({ sourceVideo, settings, signal }, onProgress),
        });

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="min-w-0 text-base leading-relaxed wrap-anywhere">
                    <strong>{sourceVideo.file.name}</strong>
                    <span className="ml-3 text-[#5a5069]">
                        {sourceVideo.container}, {sourceVideo.width} × {sourceVideo.height},{' '}
                        {formatFileSize(sourceVideo.file.size)}
                    </span>
                </p>
                <button
                    className="min-h-11 px-4 rounded-full text-base bg-white/80 cursor-pointer transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6a45a8] disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:transition-none"
                    type="button"
                    disabled={isConverting}
                    onClick={onReset}
                >
                    다른 영상 고르기
                </button>
            </div>

            <div className={clsx('mt-5 grid gap-10', lg('grid-cols-[minmax(0,1fr)_26rem] items-start'))}>
                <fieldset className="min-w-0" disabled={isConverting}>
                    <ClipEditor
                        sourceVideo={sourceVideo}
                        clip={settings.clip}
                        onChangeClip={(clip) => changeSettings({ clip })}
                    />
                </fieldset>

                <div className={clsx('p-6 rounded-3xl bg-white/80', md('p-8'))}>
                    <fieldset className="min-w-0 flex flex-col gap-7" disabled={isConverting}>
                        <ChoiceGroup
                            title="해상도"
                            choices={getShortSideOptions(sourceVideo).map((shortSidePx) => ({
                                value: shortSidePx,
                                label: shortSidePx === originalShortSide ? '원본' : `${shortSidePx}p`,
                            }))}
                            selectedValue={settings.shortSidePx}
                            onSelect={(shortSidePx) => changeSettings({ shortSidePx })}
                        />
                        <ChoiceGroup
                            title="프레임률"
                            description="1초에 보여 줄 장면 수입니다. 높을수록 부드럽고 파일이 커집니다."
                            choices={FRAME_RATES.map((frameRate) => ({ value: frameRate, label: `${frameRate}fps` }))}
                            selectedValue={settings.framesPerSecond}
                            onSelect={(framesPerSecond) => changeSettings({ framesPerSecond })}
                        />
                        <ChoiceGroup
                            title="색상 수"
                            description="줄이면 파일이 작아지지만 색 경계가 거칠어집니다."
                            choices={COLOR_COUNTS.map((colorCount) => ({
                                value: colorCount,
                                label: `${colorCount}색`,
                            }))}
                            selectedValue={settings.colorCount}
                            onSelect={(colorCount) => changeSettings({ colorCount })}
                        />
                    </fieldset>

                    <hr className="my-7 border-[#ddd2ee]" />

                    <ConversionPanel
                        conversion={conversion}
                        convertLabel="GIF로 변환하기"
                        onConvert={handleConvert}
                        onCancel={cancelConversion}
                    >
                        <p className="text-base text-[#5a5069]">예상 파일 크기</p>
                        <p className="mt-1 text-3xl font-bold tabular-nums" aria-live="polite">
                            {describeEstimate(estimate)}
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-[#5a5069] tabular-nums">
                            {gifSize.width} × {gifSize.height}, 장면 {countFrames(settings)}개
                        </p>
                        {estimate.status === 'calculated' && estimate.sizeBytes >= LARGE_GIF_SIZE_BYTES && (
                            <p className="mt-2 text-base leading-relaxed text-[#7a4300] break-keep">
                                주의: 파일이 커서 웹이나 메신저에서 느리게 열릴 수 있습니다. 구간이나 해상도를 줄여
                                보세요.
                            </p>
                        )}
                    </ConversionPanel>
                    {conversion.status === 'saved' && (
                        <BlobImage
                            className="mt-4 w-full h-60 rounded-2xl object-contain bg-white"
                            content={conversion.content}
                            alt="저장한 GIF"
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
