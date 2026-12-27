import { useEffect, useState } from 'react';
import { type Artwork, findArtwork } from './artworks';

const CART_STORAGE_KEY = 'maeul-mall-cart';

export interface CartLine {
    artwork: Artwork;
    quantity: number;
}

const limitQuantity = (artwork: Artwork, quantity: number) => Math.min(Math.max(1, quantity), artwork.stockCount);

/** 저장된 값이 깨졌거나 그사이 판매가 끝난 작품은 버립니다. */
const readStoredCart = (): CartLine[] => {
    try {
        const storedLines: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]');
        if (!Array.isArray(storedLines)) return [];

        return storedLines.flatMap(({ artworkId, quantity }) => {
            const artwork = findArtwork(artworkId);
            if (!artwork?.stockCount || !Number.isInteger(quantity)) return [];
            return [{ artwork, quantity: limitQuantity(artwork, quantity) }];
        });
    } catch {
        return [];
    }
};

export default function useCart() {
    const [cartLines, setCartLines] = useState(readStoredCart);

    useEffect(() => {
        try {
            const storedLines = cartLines.map(({ artwork, quantity }) => ({ artworkId: artwork.id, quantity }));
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(storedLines));
        } catch {
            // 저장소를 쓸 수 없는 브라우저에서는 페이지를 여는 동안에만 장바구니를 유지합니다.
        }
    }, [cartLines]);

    const addArtwork = (artwork: Artwork) =>
        setCartLines((lines) =>
            lines.some((line) => line.artwork.id === artwork.id) ? lines : [...lines, { artwork, quantity: 1 }],
        );

    const changeQuantity = (artworkId: string, quantity: number) =>
        setCartLines((lines) =>
            lines.map((line) =>
                line.artwork.id === artworkId ? { ...line, quantity: limitQuantity(line.artwork, quantity) } : line,
            ),
        );

    const removeArtwork = (artworkId: string) =>
        setCartLines((lines) => lines.filter((line) => line.artwork.id !== artworkId));

    return { cartLines, addArtwork, changeQuantity, removeArtwork };
}
