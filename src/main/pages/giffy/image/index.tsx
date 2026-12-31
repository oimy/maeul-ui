import { useEffect, useState } from 'react';
import FilePicker from '../file-picker.component';
import { loadBitmap, type SourceImage } from './convert-image';
import FormatIllustration from './format-illustration.component';
import ImageEditorPartial from './image-editor.partial';
import { isSvgFile, loadSvg } from './load-svg';

type ImageSelection =
    { status: 'empty' } | { status: 'loading' } | { status: 'failed' } | { status: 'loaded'; sourceImage: SourceImage };

export default function ImageToImage() {
    const [selection, setSelection] = useState<ImageSelection>({ status: 'empty' });
    const picture = selection.status === 'loaded' ? selection.sourceImage.picture : null;

    useEffect(() => {
        if (!(picture instanceof ImageBitmap)) return;
        return () => picture.close();
    }, [picture]);

    const handlePickFile = async (file: File) => {
        setSelection({ status: 'loading' });
        try {
            const sourceImage = await (isSvgFile(file) ? loadSvg(file) : loadBitmap(file));
            setSelection({ status: 'loaded', sourceImage });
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
            accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/bmp,image/svg+xml,.svg"
            label="이미지 파일 고르기"
            hint="PNG, JPG, WebP, AVIF, GIF, BMP, SVG를 읽습니다. 움직이는 GIF는 첫 장면만 변환하고, SVG 밖에서 불러오는 글꼴과 이미지는 결과에 나오지 않습니다."
            illustration={<FormatIllustration />}
            failure={
                selection.status === 'failed'
                    ? '이 브라우저에서 열 수 없는 파일입니다. PNG, JPG, WebP, SVG 이미지를 골라 주세요.'
                    : null
            }
            isLoading={selection.status === 'loading'}
            onPickFile={handlePickFile}
        />
    );
}
