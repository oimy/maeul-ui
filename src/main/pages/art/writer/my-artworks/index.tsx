import { md } from '@css/container';
import { formatPrice } from '@pages/art/mall/price';
import clsx from 'clsx';
import { useState } from 'react';
import { getArtworkStatus, getSoldCount, getSoldPrice, type MyArtwork } from './artworks';
import MyArtworkRow from './my-artwork-row.component';

const FILTERS = [
    { id: 'all', name: '전체', emptyMessage: '아직 올린 작품이 없습니다' },
    { id: 'reviewing', name: '확인 중', emptyMessage: '확인을 기다리는 작품이 없습니다' },
    { id: 'onSale', name: '판매 중', emptyMessage: '판매 중인 작품이 없습니다' },
    { id: 'sold', name: '판매된 작품', emptyMessage: '아직 판매된 작품이 없습니다' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

/** 여러 점 중 일부만 팔린 작품은 '판매 중'과 '판매된 작품'에 모두 나옵니다. */
const filterArtworks = (artworks: MyArtwork[], filterId: FilterId) => {
    if (filterId === 'all') return artworks;
    if (filterId === 'sold') return artworks.filter(({ sales }) => sales.length > 0);
    return artworks.filter((artwork) => getArtworkStatus(artwork) === filterId);
};

interface MyArtworksProps {
    artworks: MyArtwork[];
    onRemoveArtwork: (artwork: MyArtwork) => void;
    onStartNewArtwork: () => void;
}

export default function MyArtworks({ artworks, onRemoveArtwork, onStartNewArtwork }: MyArtworksProps) {
    const [filterId, setFilterId] = useState<FilterId>('all');
    const visibleArtworks = filterArtworks(artworks, filterId);
    const totalSoldCount = artworks.reduce((count, artwork) => count + getSoldCount(artwork), 0);
    const totalSoldPrice = artworks.reduce((price, artwork) => price + getSoldPrice(artwork), 0);

    return (
        <>
            <div className="bg-linear-to-br from-[#f8f3fc] via-[#fbeef2] to-[#fff1de]">
                <div className={clsx('mx-auto max-w-7xl px-5 py-10', md('px-10 py-14'))}>
                    <h1
                        className={clsx(
                            "font-['Nanum_Myeongjo',serif] text-3xl font-extrabold leading-snug break-keep",
                            md('text-4xl leading-snug'),
                        )}
                    >
                        지금까지 {totalSoldCount}점이 새 주인을 만났습니다
                    </h1>
                    <p className="mt-3 text-lg leading-relaxed">
                        누적 판매액 <span className="font-bold">{formatPrice(totalSoldPrice)}</span>
                    </p>
                </div>
            </div>
            <div className={clsx('mx-auto max-w-7xl px-5 pt-6 pb-24', md('px-10 pt-8'))}>
                <div className="flex flex-wrap gap-2" role="group" aria-label="작품 상태">
                    {FILTERS.map(({ id, name }) => (
                        <button
                            key={id}
                            className={clsx(
                                'h-11 px-4 rounded-full border text-base whitespace-nowrap cursor-pointer transition-colors motion-reduce:transition-none',
                                'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink',
                                id === filterId
                                    ? 'text-white bg-art-ink border-art-ink'
                                    : 'border-art-ink/25 hover:border-art-ink',
                            )}
                            type="button"
                            aria-pressed={id === filterId}
                            onClick={() => setFilterId(id)}
                        >
                            {name} {filterArtworks(artworks, id).length}
                        </button>
                    ))}
                </div>
                {visibleArtworks.length > 0 ? (
                    <ul className="mt-4 divide-y divide-art-ink/12">
                        {visibleArtworks.map((artwork) => (
                            <MyArtworkRow
                                key={artwork.id}
                                artwork={artwork}
                                onRemove={() => onRemoveArtwork(artwork)}
                            />
                        ))}
                    </ul>
                ) : (
                    <div className="py-20 flex flex-col items-center text-center">
                        <p className="text-lg font-bold break-keep">
                            {FILTERS.find(({ id }) => id === filterId)?.emptyMessage}
                        </p>
                        <button
                            className="mt-6 h-12 px-6 rounded-full border border-art-ink/40 text-base font-bold cursor-pointer transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                            type="button"
                            onClick={onStartNewArtwork}
                        >
                            신규 작품 올리기
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
