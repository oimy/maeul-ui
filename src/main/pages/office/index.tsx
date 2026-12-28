import { useRef, useState } from 'react';
import { Link } from 'react-router';

const GAME_URL = '/joseon-office/index.html';

const canRunGame = () => document.createElement('canvas').getContext('webgl2') !== null;

export default function OfficePage() {
    const gameFrameRef = useRef<HTMLIFrameElement>(null);
    const [isSupported] = useState(canRunGame);
    const [isLoading, setIsLoading] = useState(true);

    const handleLoad = () => {
        setIsLoading(false);
        // 화면을 먼저 누르지 않아도 키보드로 바로 조작할 수 있게 합니다.
        gameFrameRef.current?.contentWindow?.focus();
    };

    if (!isSupported) {
        return (
            <div
                className="w-full h-full px-5 flex flex-col items-center justify-center gap-6 text-center text-[#f3ead6] bg-[#0d0f18]"
                role="alert"
            >
                <h1 className="text-3xl font-bold leading-snug break-keep">조선 클로드 오피스</h1>
                <p className="text-lg leading-relaxed break-keep">
                    동물이 되어 한옥에서 일하는 클로드들을 만나고 말을 거는 픽셀 아트 게임입니다.
                </p>
                <p className="text-lg leading-relaxed break-keep">
                    이 브라우저에서는 게임을 그릴 수 없습니다. <br />
                    브라우저를 업데이트하거나 다른 브라우저로 열어 주세요.
                </p>
                <Link
                    className="px-6 py-3 rounded-full text-[#1b1017] font-semibold bg-[#e08a68] transition-colors hover:bg-[#eb9b7a] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#ffe0a0] motion-reduce:transition-none"
                    to="/"
                >
                    처음 화면으로 가기
                </Link>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full bg-[#0d0f18] overflow-hidden">
            <iframe
                ref={gameFrameRef}
                className="block w-full h-full border-0"
                src={GAME_URL}
                title="조선 클로드 오피스 게임"
                allow="autoplay; fullscreen"
                onLoad={handleLoad}
            />
            {isLoading && (
                <p
                    className="absolute inset-0 flex items-center justify-center text-[#f3ead6] text-lg bg-[#0d0f18]"
                    role="status"
                >
                    한옥 마당을 준비하고 있습니다…
                </p>
            )}
        </div>
    );
}
