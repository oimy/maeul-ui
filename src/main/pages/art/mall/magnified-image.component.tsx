import { Search } from 'lucide-react';
import { type KeyboardEvent, type MouseEvent, type PointerEvent, useRef, useState } from 'react';
import type { Artwork } from './artworks';

const ZOOM = 2.5;
const LENS_SIZE_PX = 220;
/** 좁은 화면에서 렌즈가 그림을 다 가리지 않게 하는 비율입니다. */
const MAX_LENS_RATIO = 0.42;
const KEYBOARD_STEP_RATIO = 0.05;

interface LensView {
    x: number;
    y: number;
    size: number;
    frameWidth: number;
    frameHeight: number;
}

const ARROW_DIRECTIONS: Record<string, { x: number; y: number }> = {
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
};

const limit = (length: number, maxLength: number) => Math.min(Math.max(0, length), maxLength);

/** 마우스는 움직이는 대로, 터치는 누른 자리로, 키보드는 방향키로 돋보기를 옮깁니다. */
export default function MagnifiedImage({ artwork }: { artwork: Artwork }) {
    const frameRef = useRef<HTMLButtonElement>(null);
    const [lensView, setLensView] = useState<LensView | null>(null);
    const [isGliding, setIsGliding] = useState(false);

    const moveLens = (getPoint: (bounds: DOMRect) => { x: number; y: number }) => {
        const bounds = frameRef.current?.getBoundingClientRect();
        if (!bounds) return;
        const { x, y } = getPoint(bounds);
        setLensView({
            x: limit(x, bounds.width),
            y: limit(y, bounds.height),
            size: Math.min(LENS_SIZE_PX, bounds.width * MAX_LENS_RATIO),
            frameWidth: bounds.width,
            frameHeight: bounds.height,
        });
    };

    const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        setIsGliding(false);
        moveLens((bounds) => ({ x: event.clientX - bounds.left, y: event.clientY - bounds.top }));
    };

    const handlePointerLeave = (event: PointerEvent) => {
        if (event.pointerType !== 'touch') setLensView(null);
    };

    // 손가락으로 화면을 밀어 넘길 때는 click이 생기지 않아 스크롤을 방해하지 않습니다.
    const handleClick = (event: MouseEvent) => {
        const isKeyboardClick = event.detail === 0;
        setIsGliding(true);
        moveLens((bounds) =>
            isKeyboardClick
                ? { x: bounds.width / 2, y: bounds.height / 2 }
                : { x: event.clientX - bounds.left, y: event.clientY - bounds.top },
        );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        const direction = ARROW_DIRECTIONS[event.key];
        if (!direction || !lensView) return;
        event.preventDefault();
        setIsGliding(true);
        moveLens((bounds) => ({
            x: lensView.x + direction.x * bounds.width * KEYBOARD_STEP_RATIO,
            y: lensView.y + direction.y * bounds.height * KEYBOARD_STEP_RATIO,
        }));
    };

    const aspectRatio = artwork.imageWidth / artwork.imageHeight;
    const glideClassName = isGliding ? 'transition-transform duration-250 ease-out motion-reduce:transition-none' : '';

    return (
        <div className="w-full flex flex-col items-center gap-4">
            <button
                ref={frameRef}
                className="relative block shadow-[0_3px_6px_rgb(32_48_47/20%),0_22px_44px_rgb(32_48_47/24%)] cursor-zoom-in focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-art-ink"
                style={{ aspectRatio, width: `min(100%, calc(var(--image-height) * ${aspectRatio}))` }}
                type="button"
                aria-label={`${artwork.imageAlt}, 돋보기로 보기`}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onClick={handleClick}
                onKeyDown={handleKeyDown}
                onBlur={() => setLensView(null)}
            >
                <img
                    className="w-full h-full object-cover"
                    src={artwork.image}
                    alt=""
                    width={artwork.imageWidth}
                    height={artwork.imageHeight}
                />
                {lensView && (
                    <span
                        data-lens
                        className={`absolute top-0 left-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_0_0_1px_rgb(32_48_47/30%),0_14px_34px_rgb(32_48_47/40%)] pointer-events-none ${glideClassName}`}
                        style={{
                            width: lensView.size,
                            height: lensView.size,
                            transform: `translate(${lensView.x - lensView.size / 2}px, ${lensView.y - lensView.size / 2}px)`,
                        }}
                        aria-hidden="true"
                    >
                        {/* 절대 위치는 테두리 안쪽에서 시작하므로 테두리만큼 되돌려 중심을 맞춥니다. */}
                        <img
                            className={`absolute -top-1 -left-1 max-w-none ${glideClassName}`}
                            style={{
                                width: lensView.frameWidth * ZOOM,
                                height: lensView.frameHeight * ZOOM,
                                transform: `translate(${lensView.size / 2 - lensView.x * ZOOM}px, ${lensView.size / 2 - lensView.y * ZOOM}px)`,
                            }}
                            src={artwork.image}
                            alt=""
                        />
                    </span>
                )}
            </button>
            <p className="flex items-center gap-1.5 text-sm text-art-muted">
                <Search className="size-4" aria-hidden="true" />
                <span className="pointer-coarse:hidden">그림 위에 마우스를 올리면 크게 볼 수 있습니다.</span>
                <span className="hidden pointer-coarse:inline">그림을 터치하면 그 자리를 크게 볼 수 있습니다.</span>
            </p>
        </div>
    );
}
