import { lg, md } from '@css/container';
import clsx from 'clsx';
import { X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type KeyboardEvent, useEffect, useRef } from 'react';
import type { Artwork } from './artworks';
import { FIELD_OPTIONS } from './field-options';
import MagnifiedImage from './magnified-image.component';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from './price';
import { scrollToElement } from './scroll-to-element';

interface ArtworkDetailProps {
    artwork: Artwork;
    isInCart: boolean;
    onAddToCart: () => void;
    onOpenCart: () => void;
    onBuy: () => void;
    onClose: () => void;
}

const TITLE_ID = 'mall-artwork-title';

const getStockLabel = (stockCount: number) => {
    if (stockCount === 0) return '판매 완료';
    return stockCount === 1 ? '단 한 점' : `${stockCount}점 남음`;
};

export default function ArtworkDetail({
    artwork,
    isInCart,
    onAddToCart,
    onOpenCart,
    onBuy,
    onClose,
}: ArtworkDetailProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const isSoldOut = artwork.stockCount === 0;
    const wallClassName = FIELD_OPTIONS.find(({ name }) => name === artwork.field.name)?.wallClassName;
    const details = [
        { label: '재료', content: artwork.material },
        { label: '크기', content: artwork.size },
        { label: '수량', content: getStockLabel(artwork.stockCount) },
        {
            label: '받는 방법',
            content:
                artwork.delivery === 'download'
                    ? '결제 후 파일로 전달'
                    : `택배, ${formatPrice(FREE_SHIPPING_THRESHOLD)} 이상 무료 배송`,
        },
    ];

    // 펼쳐진 자리로 화면을 옮기고, 키보드와 화면 낭독기도 설명부터 이어서 읽게 합니다.
    useEffect(() => {
        titleRef.current?.focus({ preventScroll: true });
        if (sectionRef.current) return scrollToElement(sectionRef.current, 'start');
    }, []);

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') onClose();
    };

    return (
        <motion.section
            ref={sectionRef}
            className={clsx(
                'relative w-full min-h-[calc(100svh-var(--header-height))] scroll-mt-(--header-height) bg-white [--image-height:62svh]',
                md('grid grid-cols-[1.4fr_1fr] [--image-height:calc(100svh-var(--header-height)-9rem)]'),
                lg('grid-cols-[1fr_28rem]'),
            )}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            aria-labelledby={TITLE_ID}
            onKeyDown={handleKeyDown}
        >
            <div className={clsx('px-5 pt-16 pb-6 flex items-center', md('p-10'), wallClassName)}>
                <MagnifiedImage artwork={artwork} />
            </div>
            <div className={clsx('px-6 pt-6 flex flex-col', md('px-10 py-10 justify-center'))}>
                <h2
                    ref={titleRef}
                    id={TITLE_ID}
                    className="font-['Nanum_Myeongjo',serif] pr-12 text-3xl font-extrabold leading-snug break-keep outline-none"
                    tabIndex={-1}
                >
                    {artwork.title}
                </h2>
                <p className="mt-1.5 text-base text-art-muted">
                    {artwork.artistName} {artwork.field.group.creatorLabel}, {artwork.field.name}
                </p>
                <p className="mt-5 text-base leading-loose break-keep">{artwork.description}</p>
                <dl className="mt-6 mb-6 flex flex-col gap-2.5 text-base leading-relaxed">
                    {details.map(({ label, content }) => (
                        <div key={label} className="flex gap-4">
                            <dt className="shrink-0 w-18 text-art-muted">{label}</dt>
                            <dd className="break-keep">{content}</dd>
                        </div>
                    ))}
                </dl>
                <div
                    className={clsx(
                        'sticky bottom-0 mt-auto -mx-6 px-6 pt-4 pb-5 bg-white border-t border-art-ink/12',
                        md('static mx-0 mt-0 px-0 pb-0'),
                    )}
                >
                    <p className="text-2xl font-bold leading-snug">{formatPrice(artwork.price)}</p>
                    {isSoldOut ? (
                        <p className="mt-3 text-base leading-relaxed text-art-muted break-keep">
                            이미 새 주인을 만난 작품입니다.
                        </p>
                    ) : (
                        <div className="mt-3 flex gap-2.5">
                            <button
                                className="flex-1 h-13 px-3 rounded-full border border-art-ink/40 text-base font-bold whitespace-nowrap cursor-pointer transition duration-200 hover:border-art-ink hover:bg-art-ink/5 active:scale-97 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                type="button"
                                onClick={isInCart ? onOpenCart : onAddToCart}
                            >
                                {isInCart ? '장바구니 보기' : '장바구니 담기'}
                            </button>
                            <button
                                className="flex-1 h-13 px-3 rounded-full text-base font-bold whitespace-nowrap bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer transition duration-200 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-97 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                type="button"
                                onClick={onBuy}
                            >
                                구매하기
                            </button>
                        </div>
                    )}
                    <p className="sr-only" role="status">
                        {isInCart && '장바구니에 담겨 있습니다.'}
                    </p>
                </div>
            </div>
            <button
                className="absolute top-3 right-3 size-11 flex items-center justify-center rounded-full bg-white/85 cursor-pointer transition-colors hover:bg-[#e9eeed] focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                type="button"
                aria-label="작품 설명 닫기"
                onClick={onClose}
            >
                <X className="size-5" aria-hidden="true" />
            </button>
        </motion.section>
    );
}
