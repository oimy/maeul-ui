import { FIELD_OPTIONS } from '@pages/art/mall/field-options';
import { useState } from 'react';
import { type MyArtwork, PAST_ARTWORKS } from './artworks';

const ARTWORKS_STORAGE_KEY = 'maeul-writer-artworks';

const isStoredArtwork = (artwork: Partial<MyArtwork> | null) =>
    typeof artwork?.id === 'string' &&
    typeof artwork.title === 'string' &&
    typeof artwork.image === 'string' &&
    typeof artwork.price === 'number' &&
    typeof artwork.registeredDate === 'string' &&
    Array.isArray(artwork.sales) &&
    FIELD_OPTIONS.some(({ id }) => id === artwork.fieldId);

/** 저장된 값이 깨졌으면 버립니다. */
const readStoredArtworks = (): MyArtwork[] => {
    try {
        const storedArtworks: unknown = JSON.parse(localStorage.getItem(ARTWORKS_STORAGE_KEY) ?? '[]');
        return Array.isArray(storedArtworks) ? storedArtworks.filter(isStoredArtwork) : [];
    } catch {
        return [];
    }
};

const storeArtworks = (artworks: MyArtwork[]) => {
    try {
        localStorage.setItem(ARTWORKS_STORAGE_KEY, JSON.stringify(artworks));
        return true;
    } catch {
        return false;
    }
};

export default function useMyArtworks() {
    const [submittedArtworks, setSubmittedArtworks] = useState(readStoredArtworks);

    /** 브라우저에 저장하지 못하면 false를 돌려줍니다. 이때도 페이지를 여는 동안에는 목록에 남습니다. */
    const addArtwork = (artwork: MyArtwork) => {
        const nextArtworks = [artwork, ...submittedArtworks];
        setSubmittedArtworks(nextArtworks);
        return storeArtworks(nextArtworks);
    };

    const removeArtwork = (artworkId: string) => {
        const nextArtworks = submittedArtworks.filter(({ id }) => id !== artworkId);
        setSubmittedArtworks(nextArtworks);
        storeArtworks(nextArtworks);
    };

    return { artworks: [...submittedArtworks, ...PAST_ARTWORKS], addArtwork, removeArtwork };
}
