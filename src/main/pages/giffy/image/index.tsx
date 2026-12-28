import { useEffect, useState } from 'react';
import FilePicker from '../file-picker.component';
import { loadSourceImage, type SourceImage } from './convert-image';
import FormatIllustration from './format-illustration.component';
import ImageEditorPartial from './image-editor.partial';

type ImageSelection =
    { status: 'empty' } | { status: 'loading' } | { status: 'failed' } | { status: 'loaded'; sourceImage: SourceImage };

export default function ImageToImage() {
    const [selection, setSelection] = useState<ImageSelection>({ status: 'empty' });
    const bitmap = selection.status === 'loaded' ? selection.sourceImage.bitmap : null;

    useEffect(() => {
        if (!bitmap) return;
        return () => bitmap.close();
    }, [bitmap]);

    const handlePickFile = async (file: File) => {
        setSelection({ status: 'loading' });
        try {
            setSelection({ status: 'loaded', sourceImage: await loadSourceImage(file) });
        } catch {
            setSelection({ status: 'failed' });
        }
    };

    if (selection.status === 'loaded') {
        return (
            <ImageEditorPartial sourceImage={selection.sourceImage} onReset={() => setSelection({ status: 'empty' })} />
        );
    }
    return (
        <FilePicker
            accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/bmp"
            label="이미지 파일 고르기"
            hint="PNG, JPG, WebP, AVIF, GIF, BMP를 읽습니다. 움직이는 GIF는 첫 장면만 변환합니다."
            illustration={<FormatIllustration />}
            failure={
                selection.status === 'failed'
                    ? '이 브라우저에서 열 수 없는 파일입니다. PNG, JPG, WebP 이미지를 골라 주세요.'
                    : null
            }
            isLoading={selection.status === 'loading'}
            onPickFile={handlePickFile}
        />
    );
}
