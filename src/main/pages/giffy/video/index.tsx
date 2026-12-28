import { useEffect, useState } from 'react';
import FilePicker from '../file-picker.component';
import FlipbookIllustration from './flipbook-illustration.component';
import GifEditorPartial from './gif-editor.partial';
import { detectVideoContainer, loadSourceVideo, type SourceVideo } from './source-video';

type VideoSelection =
    | { status: 'empty' }
    | { status: 'loading' }
    | { status: 'failed'; failure: string }
    | { status: 'loaded'; sourceVideo: SourceVideo };

export default function VideoToGif() {
    const [selection, setSelection] = useState<VideoSelection>({ status: 'empty' });
    const videoUrl = selection.status === 'loaded' ? selection.sourceVideo.url : null;

    useEffect(() => {
        if (!videoUrl) return;
        return () => URL.revokeObjectURL(videoUrl);
    }, [videoUrl]);

    const handlePickFile = async (file: File) => {
        setSelection({ status: 'loading' });
        try {
            const container = await detectVideoContainer(file);
            if (!container) {
                setSelection({
                    status: 'failed',
                    failure: 'MP4나 QuickTime 동영상이 아닙니다. 확장자가 .mp4나 .mov인 영상을 골라 주세요.',
                });
                return;
            }
            setSelection({ status: 'loaded', sourceVideo: await loadSourceVideo(file, container) });
        } catch {
            setSelection({
                status: 'failed',
                failure:
                    '이 브라우저에서 재생할 수 없는 영상입니다. 최신 Chrome이나 Safari에서 열거나, H.264로 저장한 영상을 골라 주세요.',
            });
        }
    };

    if (selection.status === 'loaded') {
        return (
            <GifEditorPartial sourceVideo={selection.sourceVideo} onReset={() => setSelection({ status: 'empty' })} />
        );
    }
    return (
        <FilePicker
            accept="video/mp4,video/quicktime,.mp4,.mov"
            label="영상 파일 고르기"
            hint="MP4와 QuickTime 동영상(맥 화면 녹화)을 읽습니다. 여기로 끌어다 놓아도 됩니다."
            illustration={<FlipbookIllustration />}
            failure={selection.status === 'failed' ? selection.failure : null}
            isLoading={selection.status === 'loading'}
            onPickFile={handlePickFile}
        />
    );
}
