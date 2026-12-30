import { lg, md } from '@css/container';
import clsx from 'clsx';
import { useState } from 'react';
import BlobImage from '../blob-image.component';
import ChoiceGroup from '../choice-group.component';
import ConversionPanel from '../conversion-panel.component';
import { formatFileSize } from '../format-file-size';
import useConversion from '../use-conversion';
import { convertImage, getImageSize, IMAGE_FORMATS, type ImageSettings, type SourceImage } from './convert-image';
import useConvertedImage, { type ConvertedImage } from './use-converted-image';

interface ImageEditorPartialProps {
    sourceImage: SourceImage;
    onReset: () => void;
}

const FORMAT_LABELS: Record<ImageSettings['format'], string> = { webp: 'WebP', jpg: 'JPG', png: 'PNG' };
const SCALE_CHOICES = [
    { value: 25, label: '25%' },
    { value: 50, label: '50%' },
    { value: 75, label: '75%' },
    { value: 100, label: '원본' },
];
const VECTOR_LONG_SIDES_PX = [512, 1024, 2048, 4096];
const DEFAULT_VECTOR_LONG_SIDE_PX = 1024;
const QUALITY_CHOICES = [
    { value: 60, label: '보통' },
    { value: 80, label: '높음' },
    { value: 95, label: '아주 높음' },
];
const FORMAT_DESCRIPTIONS: Record<ImageSettings['format'], string> = {
    webp: '파일이 작고 투명한 배경도 유지합니다.',
    jpg: '어디서나 열립니다. 투명한 부분은 흰색으로 채웁니다.',
    png: '화질을 그대로 유지합니다. 사진은 파일이 커질 수 있습니다.',
};
const CONVERT_FAILURE = '이미지를 변환하지 못했습니다. 더 작은 크기를 골라 다시 시도해 주세요.';

const getScalePercent = ({ width, height }: SourceImage, longSidePx: number) =>
    (longSidePx / Math.max(width, height)) * 100;

const getVectorScaleChoices = (sourceImage: SourceImage) => [
    { value: 100, label: '원본' },
    ...VECTOR_LONG_SIDES_PX.map((longSidePx) => ({
        value: getScalePercent(sourceImage, longSidePx),
        label: `${longSidePx}px`,
    })).filter(({ value }) => value !== 100),
];

const describeSize = (convertedImage: ConvertedImage) => {
    if (convertedImage.status === 'converting') return '계산하는 중';
    if (convertedImage.status === 'failed') return '계산하지 못함';
    return formatFileSize(convertedImage.content.size);
};

const compareSize = (convertedSizeBytes: number, originalSizeBytes: number) => {
    const changePercent = Math.round((convertedSizeBytes / originalSizeBytes - 1) * 100);
    if (changePercent === 0) return '원본과 비슷합니다.';
    return changePercent < 0 ? `원본보다 ${-changePercent}% 작습니다.` : `원본보다 ${changePercent}% 큽니다.`;
};

export default function ImageEditorPartial({ sourceImage, onReset }: ImageEditorPartialProps) {
    const [settings, setSettings] = useState<ImageSettings>({
        format: sourceImage.savableFormats[0],
        scalePercent: sourceImage.isVector ? getScalePercent(sourceImage, DEFAULT_VECTOR_LONG_SIDE_PX) : 100,
        qualityPercent: 80,
    });
    const convertedImage = useConvertedImage(sourceImage, settings);
    const { conversion, startConversion, cancelConversion } = useConversion();
    const isConverting = conversion.status === 'converting';
    const { file, isVector } = sourceImage;
    const originalSize = getImageSize(sourceImage, 100);
    const imageSize = getImageSize(sourceImage, settings.scalePercent);

    const changeSettings = (changedSettings: Partial<ImageSettings>) =>
        setSettings({ ...settings, ...changedSettings });

    const handleConvert = () => {
        const fileType = IMAGE_FORMATS[settings.format];
        return startConversion({
            suggestedName: `${file.name.replace(/\.[^.]+$/, '')}${fileType.extension}`,
            fileType,
            convertFailure: CONVERT_FAILURE,
            convert: async () =>
                convertedImage.status === 'converted' ? convertedImage.content : convertImage(sourceImage, settings),
        });
    };

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="min-w-0 text-base leading-relaxed wrap-anywhere">
                    <strong>{file.name}</strong>
                    <span className="ml-3 text-[#5a5069]">
                        {originalSize.width} × {originalSize.height}, {formatFileSize(file.size)}
                    </span>
                </p>
                <button
                    className="min-h-11 px-4 rounded-full text-base bg-white/80 cursor-pointer transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6a45a8] disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:transition-none"
                    type="button"
                    disabled={isConverting}
                    onClick={onReset}
                >
                    다른 이미지 고르기
                </button>
            </div>

            <div className={clsx('mt-5 grid gap-10', lg('grid-cols-[minmax(0,1fr)_26rem] items-start'))}>
                <figure>
                    {/* 투명한 부분이 드러나도록 격자무늬 위에 보여 줍니다. */}
                    <div
                        className="w-full max-h-[70vh] rounded-3xl overflow-hidden bg-[repeating-conic-gradient(#e9e3f3_0_25%,#ffffff_0_50%)] bg-size-[24px_24px]"
                        style={{ aspectRatio: `${originalSize.width} / ${originalSize.height}` }}
                    >
                        {convertedImage.status === 'converted' && (
                            <BlobImage
                                className="w-full h-full object-contain"
                                content={convertedImage.content}
                                alt="변환 결과 미리보기"
                            />
                        )}
                    </div>
                    <figcaption className="mt-3 text-base text-[#5a5069]">변환 결과 미리보기</figcaption>
                </figure>

                <div className={clsx('p-6 rounded-3xl bg-white/80', md('p-8'))}>
                    <fieldset className="min-w-0 flex flex-col gap-7" disabled={isConverting}>
                        <ChoiceGroup
                            title="형식"
                            description={FORMAT_DESCRIPTIONS[settings.format]}
                            choices={sourceImage.savableFormats.map((format) => ({
                                value: format,
                                label: FORMAT_LABELS[format],
                            }))}
                            selectedValue={settings.format}
                            onSelect={(format) => changeSettings({ format })}
                        />
                        <ChoiceGroup
                            title="크기"
                            description={isVector ? '긴 변의 길이입니다. SVG는 크게 바꿔도 선명합니다.' : undefined}
                            choices={isVector ? getVectorScaleChoices(sourceImage) : SCALE_CHOICES}
                            selectedValue={settings.scalePercent}
                            onSelect={(scalePercent) => changeSettings({ scalePercent })}
                        />
                        {settings.format !== 'png' && (
                            <ChoiceGroup
                                title="화질"
                                description="낮추면 파일이 작아지지만 세밀한 부분이 뭉개집니다."
                                choices={QUALITY_CHOICES}
                                selectedValue={settings.qualityPercent}
                                onSelect={(qualityPercent) => changeSettings({ qualityPercent })}
                            />
                        )}
                    </fieldset>

                    <hr className="my-7 border-[#ddd2ee]" />

                    <ConversionPanel
                        conversion={conversion}
                        convertLabel="이미지 변환하기"
                        onConvert={handleConvert}
                        onCancel={cancelConversion}
                    >
                        <p className="text-base text-[#5a5069]">변환한 파일 크기</p>
                        <p className="mt-1 text-3xl font-bold tabular-nums" aria-live="polite">
                            {describeSize(convertedImage)}
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-[#5a5069] tabular-nums">
                            {imageSize.width} × {imageSize.height}
                            {/* SVG는 도형을 적은 글이라, 픽셀로 바꾼 파일과 크기를 견주는 의미가 없습니다. */}
                            {!isVector &&
                                convertedImage.status === 'converted' &&
                                `, ${compareSize(convertedImage.content.size, file.size)}`}
                        </p>
                    </ConversionPanel>
                </div>
            </div>
        </div>
    );
}
