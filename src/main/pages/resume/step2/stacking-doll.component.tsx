import clsx from 'clsx';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';

gsap.registerPlugin(useGSAP);

// 조각이 움직여도 만지는 영역은 제자리에 있어야, 가만히 둔 마우스에 반복해서 반응하지 않습니다.
// 순서는 아래쪽 고리부터 갓까지, 그림의 조각 순서와 같습니다.
const TOUCH_AREAS = [
    { id: 'sky-ring', x: 60, y: 384, width: 280, height: 60 },
    { id: 'mint-ring', x: 82, y: 328, width: 236, height: 56 },
    { id: 'lemon-ring', x: 102, y: 274, width: 196, height: 54 },
    { id: 'coral-ring', x: 120, y: 226, width: 160, height: 48 },
    { id: 'head', x: 134, y: 136, width: 132, height: 90 },
    { id: 'hat', x: 82, y: 40, width: 236, height: 96 },
];
const HEAD_INDEX = 4;
const HAT_INDEX = 5;
const HAPPY_FACE_SECONDS = 0.9;

export default function StackingDoll({ onAssembled }: { onAssembled?: () => void }) {
    const dollRef = useRef<SVGSVGElement>(null);
    const isAssembledRef = useRef(false);
    const happyFaceTimerRef = useRef<gsap.core.Tween>(undefined);
    const [isHappy, setIsHappy] = useState(false);

    const { context } = useGSAP(
        () => {
            const media = gsap.matchMedia();

            media.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.timeline({
                    onComplete: () => {
                        isAssembledRef.current = true;
                    },
                })
                    .from('[data-piece]', {
                        y: -460,
                        opacity: 0,
                        duration: 0.8,
                        ease: 'bounce.out',
                        stagger: 0.16,
                    })
                    .to('[data-doll]', { rotation: 5, svgOrigin: '200 440', duration: 0.25, ease: 'sine.out' })
                    .to('[data-doll]', { rotation: 0, duration: 1.6, ease: 'elastic.out(1.4, 0.25)' })
                    // 흔들림이 거의 멎었을 때 알려, 다음 장면까지 기다리는 느낌을 줄입니다.
                    .call(() => onAssembled?.(), undefined, '-=0.7');

                return () => {
                    isAssembledRef.current = false;
                };
            });

            return () => media.revert();
        },
        { scope: dollRef },
    );

    const showHappyFace = () => {
        setIsHappy(true);
        happyFaceTimerRef.current?.kill();
        happyFaceTimerRef.current = gsap.delayedCall(HAPPY_FACE_SECONDS, () => setIsHappy(false));
    };

    const movePiece = (pieceIndex: number) => {
        // 조립이 끝나기 전이거나 움직임 축소 설정이 켜져 있으면 움직이지 않습니다.
        if (!isAssembledRef.current) return;

        const pieces = gsap.utils.toArray<SVGGElement>('[data-piece]', dollRef.current);
        const piece = pieces[pieceIndex];
        const timeline = gsap.timeline({ defaults: { overwrite: 'auto' } });

        if (pieceIndex === HAT_INDEX) {
            // 도는 중에 다시 만지면 각도가 어긋나므로, 내려앉은 뒤에만 다시 날립니다.
            if (gsap.getProperty(piece, 'rotation') !== 0) return;
            timeline
                .to(piece, { y: -130, duration: 0.4, ease: 'power2.out' })
                .to(piece, { rotation: 360, transformOrigin: '50% 50%', duration: 0.75, ease: 'power1.inOut' }, 0)
                .to(piece, { y: 0, duration: 0.6, ease: 'bounce.out' }, 0.4)
                .set(piece, { rotation: 0 });
            return;
        }

        if (pieceIndex === HEAD_INDEX) {
            timeline
                .to(piece, { rotation: -16, transformOrigin: '50% 100%', duration: 0.15, ease: 'power2.out' })
                .to(piece, { rotation: 0, duration: 1.3, ease: 'elastic.out(1.3, 0.25)' });
        } else {
            timeline
                .to(piece, { x: pieceIndex % 2 === 0 ? 52 : -52, duration: 0.15, ease: 'power2.out' })
                .to(piece, { x: 0, duration: 1.2, ease: 'elastic.out(1.2, 0.3)' });
        }

        // 만진 조각 위에 쌓인 조각들이 차례로 튀어 오릅니다.
        pieces.slice(pieceIndex + 1).forEach((upperPiece, stackIndex) => {
            const startTime = stackIndex * 0.04;
            timeline
                .to(upperPiece, { y: -22 - stackIndex * 10, duration: 0.18, ease: 'power2.out' }, startTime)
                .to(upperPiece, { y: 0, duration: 0.6, ease: 'bounce.out' }, startTime + 0.18);
        });
    };

    const playPiece = (pieceIndex: number) => {
        // context에 등록하면 언마운트할 때 useGSAP이 함께 정리합니다.
        context.add(() => {
            showHappyFace();
            movePiece(pieceIndex);
        });
    };

    const handlePiecePointerEnter = (event: PointerEvent<SVGRectElement>, pieceIndex: number) => {
        // 터치는 pointerdown에서 처리하므로 두 번 반응하지 않게 합니다.
        if (event.pointerType === 'mouse') playPiece(pieceIndex);
    };

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
        // 키보드로 누르면 맨 아래 고리를 튕겨 인형 전체가 움직입니다.
        if (event.detail === 0) playPiece(0);
    };

    return (
        <button
            className={clsx(
                'w-full max-w-xs mx-auto block',
                'cursor-pointer',
                'focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b3350] rounded-3xl',
            )}
            type="button"
            aria-label="홍길동 고리 쌓기 인형 튕기기"
            onClick={handleClick}
        >
            <svg
                ref={dollRef}
                className="w-full h-auto touch-manipulation overflow-visible"
                viewBox="0 0 400 480"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="doll-coral" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#ffc9bd" />
                        <stop offset="1" stopColor="#ff9d92" />
                    </linearGradient>
                    <linearGradient id="doll-lemon" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#fff0a8" />
                        <stop offset="1" stopColor="#ffd45e" />
                    </linearGradient>
                    <linearGradient id="doll-mint" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#c9f3d6" />
                        <stop offset="1" stopColor="#8bdcab" />
                    </linearGradient>
                    <linearGradient id="doll-sky" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#c6e8ff" />
                        <stop offset="1" stopColor="#85c5f7" />
                    </linearGradient>
                </defs>

                <ellipse cx="200" cy="452" rx="150" ry="14" fill="#2b3350" opacity="0.1" />

                <g data-doll>
                    <g data-piece>
                        <rect x="60" y="384" width="280" height="60" rx="30" fill="url(#doll-sky)" />
                        <rect x="88" y="396" width="90" height="10" rx="5" fill="#fff" opacity="0.6" />
                    </g>
                    <g data-piece>
                        <rect x="82" y="328" width="236" height="56" rx="28" fill="url(#doll-mint)" />
                        <rect x="108" y="339" width="74" height="10" rx="5" fill="#fff" opacity="0.6" />
                    </g>
                    <g data-piece>
                        <rect x="102" y="274" width="196" height="54" rx="27" fill="url(#doll-lemon)" />
                        <rect x="126" y="285" width="60" height="10" rx="5" fill="#fff" opacity="0.6" />
                    </g>
                    <g data-piece>
                        <rect x="120" y="222" width="160" height="52" rx="26" fill="url(#doll-coral)" />
                        <rect x="142" y="232" width="48" height="10" rx="5" fill="#fff" opacity="0.6" />
                    </g>
                    <g data-piece>
                        <circle cx="200" cy="162" r="66" fill="#ffe3cc" />
                        <circle cx="176" cy="162" r="7" fill="#2b3350" />
                        <circle cx="224" cy="162" r="7" fill="#2b3350" />
                        <circle cx="158" cy="182" r="10" fill="#ffb3a7" />
                        <circle cx="242" cy="182" r="10" fill="#ffb3a7" />
                        {isHappy ? (
                            <path d="M180 182 H220 Q218 208 200 208 Q182 208 180 182 Z" fill="#2b3350" />
                        ) : (
                            <path
                                d="M184 184 Q200 202 216 184"
                                fill="none"
                                stroke="#2b3350"
                                strokeWidth="5"
                                strokeLinecap="round"
                            />
                        )}
                    </g>
                    <g data-piece>
                        <path d="M160 118 L168 50 Q200 38 232 50 L240 118 Z" fill="#3b4468" />
                        <ellipse cx="200" cy="120" rx="118" ry="17" fill="#2b3350" />
                        <path d="M161 106 Q200 118 239 106" fill="none" stroke="#ffd45e" strokeWidth="8" />
                    </g>
                </g>

                {TOUCH_AREAS.map(({ id, ...bounds }, pieceIndex) => (
                    <rect
                        key={id}
                        {...bounds}
                        fill="transparent"
                        data-touch-area={id}
                        onPointerEnter={(event) => handlePiecePointerEnter(event, pieceIndex)}
                        onPointerDown={() => playPiece(pieceIndex)}
                    />
                ))}
            </svg>
        </button>
    );
}
