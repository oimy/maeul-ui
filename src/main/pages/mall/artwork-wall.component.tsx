import { lg, md } from '@css/container';
import clsx from 'clsx';
import { Fragment, type ReactNode, useEffect, useRef, useState } from 'react';
import ArtworkCard from './artwork-card.component';
import type { Artwork } from './artworks';

const MAX_ARTWORK_HEIGHT_REM = 34;

interface WallSize {
    /** 모바일에서는 그림 비율과 상관없이 한 줄에 두 점씩 겁니다. */
    isPaired: boolean;
    width: number;
    gap: number;
    rowHeight: number;
}

interface ArtworkWallProps {
    artworks: Artwork[];
    openedArtworkId: string | undefined;
    /** 마지막 줄에 남은 그림이 커지지 않게 원래 높이를 지킵니다. */
    isLastRowNatural: boolean;
    /** 열린 작품이 걸린 줄 바로 아래에 화면 너비로 펼칩니다. */
    detail: ReactNode;
    isInCart: (artwork: Artwork) => boolean;
    onToggleArtwork: (artwork: Artwork) => void;
    onAddToCart: (artwork: Artwork) => void;
    onOpenCart: () => void;
}

const getAspectRatio = ({ imageWidth, imageHeight }: Artwork) => imageWidth / imageHeight;

/** 두 점씩 걸 때 옆 작품과 높이가 같아지도록, 한 줄에서 차지할 너비의 비율을 구합니다. */
const getPairShare = (artworks: Artwork[], artworkIndex: number) => {
    const partner = artworks[artworkIndex % 2 === 0 ? artworkIndex + 1 : artworkIndex - 1];
    if (!partner) return 0.5;
    const aspectRatio = getAspectRatio(artworks[artworkIndex]);
    return aspectRatio / (aspectRatio + getAspectRatio(partner));
};

/** 화면에 걸린 것과 같은 규칙으로 줄을 나눠, 열린 작품과 같은 줄의 마지막 작품을 찾습니다. */
const findRowEndId = (artworks: Artwork[], openedArtworkId: string | undefined, wallSize: WallSize) => {
    if (wallSize.isPaired) {
        const openedIndex = artworks.findIndex(({ id }) => id === openedArtworkId);
        if (openedIndex === -1) return null;
        const rowEndIndex = openedIndex % 2 === 0 ? openedIndex + 1 : openedIndex;
        return artworks[Math.min(rowEndIndex, artworks.length - 1)].id;
    }

    let usedWidth = 0;
    let hasPassedOpened = false;

    for (const [artworkIndex, artwork] of artworks.entries()) {
        const artworkWidth = wallSize.rowHeight * getAspectRatio(artwork);
        const nextWidth = usedWidth === 0 ? artworkWidth : usedWidth + wallSize.gap + artworkWidth;
        const isNewRow = usedWidth > 0 && nextWidth > wallSize.width;
        if (isNewRow && hasPassedOpened) return artworks[artworkIndex - 1].id;
        usedWidth = isNewRow ? artworkWidth : nextWidth;
        if (artwork.id === openedArtworkId) hasPassedOpened = true;
    }
    return hasPassedOpened ? artworks[artworks.length - 1].id : null;
};

export default function ArtworkWall({
    artworks,
    openedArtworkId,
    isLastRowNatural,
    detail,
    isInCart,
    onToggleArtwork,
    onAddToCart,
    onOpenCart,
}: ArtworkWallProps) {
    const wallRef = useRef<HTMLUListElement>(null);
    const [wallSize, setWallSize] = useState<WallSize | null>(null);

    useEffect(() => {
        const wall = wallRef.current;
        if (!wall) return;

        const resizeObserver = new ResizeObserver(([{ contentRect }]) => {
            const wallStyle = getComputedStyle(wall);
            const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
            setWallSize({
                isPaired: wallStyle.getPropertyValue('--row-height') === '',
                width: contentRect.width,
                gap: parseFloat(wallStyle.columnGap),
                rowHeight: parseFloat(wallStyle.getPropertyValue('--row-height')) * rootFontSize,
            });
        });
        resizeObserver.observe(wall);
        return () => resizeObserver.disconnect();
    }, []);

    const rowEndId = wallSize && findRowEndId(artworks, openedArtworkId, wallSize);

    return (
        <ul
            ref={wallRef}
            className={clsx(
                'flex flex-wrap gap-x-4 gap-y-8',
                md('gap-x-9 gap-y-14 [--row-height:19rem]'),
                'after:content-[""] after:grow-999',
                isLastRowNatural ? lg('[--row-height:21rem]') : lg('[--row-height:17rem] after:hidden'),
            )}
        >
            {artworks.map((artwork, artworkIndex) => {
                const aspectRatio = getAspectRatio(artwork);
                return (
                    <Fragment key={artwork.id}>
                        <li
                            className="min-w-0"
                            style={{
                                // --row-height가 없는 모바일에서는 flexBasis가 무시되고 이 너비로 두 점씩 걸립니다.
                                // 1px은 반올림 때문에 줄이 바뀌지 않게 남긴 여유이며, flexGrow가 다시 채웁니다.
                                width: `calc((100% - 1rem) * ${getPairShare(artworks, artworkIndex)} - 1px)`,
                                flexGrow: aspectRatio,
                                flexBasis: `calc(var(--row-height) * ${aspectRatio})`,
                                maxWidth: `${MAX_ARTWORK_HEIGHT_REM * aspectRatio}rem`,
                            }}
                        >
                            <ArtworkCard
                                artwork={artwork}
                                isOpened={artwork.id === openedArtworkId}
                                isInCart={isInCart(artwork)}
                                onToggle={() => onToggleArtwork(artwork)}
                                onAddToCart={() => onAddToCart(artwork)}
                                onOpenCart={onOpenCart}
                            />
                        </li>
                        {artwork.id === rowEndId && (
                            <li className="shrink-0 w-[100cqw] mx-[calc(50%-50cqw)]">{detail}</li>
                        )}
                    </Fragment>
                );
            })}
        </ul>
    );
}
