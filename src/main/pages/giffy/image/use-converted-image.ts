import { useEffect, useState } from 'react';
import { convertImage, type ImageSettings, type SourceImage } from './convert-image';

export type ConvertedImage = { status: 'converting' } | { status: 'failed' } | { status: 'converted'; content: Blob };

/** 설정을 바꿀 때마다 미리 변환해, 정확한 크기와 화질을 저장하기 전에 확인할 수 있게 합니다. */
export default function useConvertedImage(sourceImage: SourceImage, settings: ImageSettings): ConvertedImage {
    const [latest, setLatest] = useState<{ settings: ImageSettings; convertedImage: ConvertedImage } | null>(null);

    useEffect(() => {
        let isStale = false;
        const updateConvertedImage = async () => {
            let convertedImage: ConvertedImage;
            try {
                convertedImage = { status: 'converted', content: await convertImage(sourceImage, settings) };
            } catch {
                convertedImage = { status: 'failed' };
            }
            if (!isStale) setLatest({ settings, convertedImage });
        };
        void updateConvertedImage();
        return () => {
            isStale = true;
        };
    }, [sourceImage, settings]);

    return latest?.settings === settings ? latest.convertedImage : { status: 'converting' };
}
