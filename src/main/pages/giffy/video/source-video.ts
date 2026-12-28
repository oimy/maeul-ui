export type VideoContainer = 'MP4' | 'QuickTime';

export interface SourceVideo {
    file: File;
    container: VideoContainer;
    url: string;
    width: number;
    height: number;
    durationSeconds: number;
}

// ftyp 없이 시작하는 예전 QuickTime 파일의 첫 블록 이름입니다.
const LEGACY_QUICKTIME_BLOCKS = ['moov', 'mdat', 'wide', 'free', 'skip'];

/**
 * 확장자는 실제 형식과 다를 수 있어 파일 앞부분을 읽어 확인합니다.
 * 두 형식 모두 4바이트 길이 다음에 블록 이름이 오고, ftyp 블록이면 세부 형식 이름이 이어집니다.
 */
export const detectVideoContainer = async (file: File): Promise<VideoContainer | null> => {
    const header = String.fromCharCode(...new Uint8Array(await file.slice(0, 12).arrayBuffer()));
    const blockName = header.slice(4, 8);
    if (blockName === 'ftyp') return header.slice(8, 12) === 'qt  ' ? 'QuickTime' : 'MP4';
    return LEGACY_QUICKTIME_BLOCKS.includes(blockName) ? 'QuickTime' : null;
};

/** 받은 url은 다 쓴 뒤 URL.revokeObjectURL로 해제해야 합니다. */
export const loadSourceVideo = (file: File, container: VideoContainer): Promise<SourceVideo> =>
    new Promise((resolve, reject) => {
        // 두 형식은 구조가 거의 같지만, video/quicktime이라는 이름만 보고 재생을 거부하는 브라우저가 있습니다.
        const url = URL.createObjectURL(file.slice(0, file.size, 'video/mp4'));
        const video = document.createElement('video');

        const rejectVideo = () => {
            URL.revokeObjectURL(url);
            reject(new Error('재생할 수 없는 영상입니다.'));
        };

        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.onerror = rejectVideo;
        // iOS는 재생 위치를 옮겨야 첫 장면을 읽기 시작합니다.
        video.onloadedmetadata = () => {
            video.currentTime = 0.001;
        };
        // 길이와 크기는 디코딩할 수 없는 영상에서도 읽히므로, 첫 장면이 나올 때까지 기다립니다.
        video.onloadeddata = () => {
            const { videoWidth, videoHeight, duration } = video;
            // 소리만 있거나 코덱을 지원하지 않으면 너비가 0이고, 길이를 알 수 없으면 Infinity입니다.
            if (!videoWidth || !videoHeight || !duration || !Number.isFinite(duration)) {
                rejectVideo();
                return;
            }
            resolve({
                file,
                container,
                url,
                width: videoWidth,
                height: videoHeight,
                durationSeconds: duration,
            });
            video.onerror = null;
            video.removeAttribute('src');
            video.load();
        };
        video.src = url;
    });
