import clsx from 'clsx';
import { Check, ShoppingBag } from 'lucide-react';
import type { Artwork } from './artworks';
import { getArtworkButtonId } from './artwork-ids';
import { formatPrice } from './price';

interface ArtworkCardProps {
    artwork: Artwork;
    isOpened: boolean;
    isInCart: boolean;
    onToggle: () => void;
    onAddToCart: () => void;
    onOpenCart: () => void;
}

export default function ArtworkCard({
    artwork,
    isOpened,
    isInCart,
    onToggle,
    onAddToCart,
    onOpenCart,
}: ArtworkCardProps) {
    const isSoldOut = artwork.stockCount === 0;

    return (
        <article className="group relative">
            <img
                className={clsx(
                    'w-full h-auto bg-white shadow-[0_2px_4px_rgb(32_48_47/18%),0_14px_28px_rgb(32_48_47/16%)]',
                    'transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_4px_8px_rgb(32_48_47/16%),0_26px_44px_rgb(32_48_47/24%)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0',
                    isOpened && 'outline-3 outline-offset-4 outline-art-ink',
                )}
                src={artwork.image}
                alt={artwork.imageAlt}
                width={artwork.imageWidth}
                height={artwork.imageHeight}
                loading="lazy"
            />
            <div className="mt-3.5 flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <h3 className="text-base font-bold leading-snug break-keep">
                        {/* 버튼의 영역을 카드 전체로 넓혀 그림을 눌러도 설명이 열립니다. */}
                        <button
                            className="text-left cursor-pointer after:absolute after:-inset-1.5 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-art-ink"
                            type="button"
                            id={getArtworkButtonId(artwork.id)}
                            aria-expanded={isOpened}
                            onClick={onToggle}
                        >
                            {artwork.title}
                        </button>
                    </h3>
                    <p className="mt-0.5 text-sm leading-snug text-art-muted break-keep">
                        {artwork.artistName}, {artwork.field.name}
                    </p>
                    <p className="mt-1.5 text-base font-bold leading-snug">
                        {isSoldOut ? (
                            <span className="font-normal text-art-muted">판매 완료</span>
                        ) : (
                            formatPrice(artwork.price)
                        )}
                    </p>
                </div>
                {!isSoldOut && (
                    <button
                        className={clsx(
                            // 모바일에서는 글이 놓일 자리가 좁아 그림의 오른쪽 아래에 겹쳐 놓습니다.
                            'max-md:absolute max-md:right-1.5 max-md:-translate-y-[calc(100%+1rem)]',
                            'relative shrink-0 size-11 -mt-1 flex items-center justify-center rounded-full border cursor-pointer',
                            'transition duration-200 active:scale-92 motion-reduce:transition-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink',
                            isInCart
                                ? 'text-white bg-art-ink border-art-ink hover:bg-art-muted'
                                : 'bg-white/70 max-md:bg-white/90 border-art-ink/25 hover:bg-white hover:border-art-ink',
                        )}
                        type="button"
                        aria-label={
                            isInCart ? `${artwork.title} 담김, 장바구니 보기` : `${artwork.title} 장바구니에 담기`
                        }
                        onClick={isInCart ? onOpenCart : onAddToCart}
                    >
                        {isInCart ? (
                            <Check className="size-5" aria-hidden="true" />
                        ) : (
                            <ShoppingBag className="size-5" aria-hidden="true" />
                        )}
                    </button>
                )}
            </div>
        </article>
    );
}
