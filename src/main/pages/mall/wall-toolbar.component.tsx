import { md } from '@css/container';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { type SearchConditions, SORT_OPTIONS, type SortId } from './artwork-search';
import type { Artwork } from './artworks';
import SearchBox from './search-box.component';

interface WallToolbarProps {
    conditions: SearchConditions;
    /** 유형 조건을 빼고 검색어에만 맞는 작품입니다. */
    matchedArtworks: Artwork[];
    /** 지금 목록에 보이는 작품 수입니다. */
    artworkCount: number;
    sortId: SortId;
    onChangeConditions: (conditions: SearchConditions) => void;
    onChangeSort: (sortId: SortId) => void;
}

export default function WallToolbar({
    conditions,
    matchedArtworks,
    artworkCount,
    sortId,
    onChangeConditions,
    onChangeSort,
}: WallToolbarProps) {
    const handleChangeSort = (sortName: string) => {
        const sortOption = SORT_OPTIONS.find(({ id }) => id === sortName);
        if (sortOption) onChangeSort(sortOption.id);
    };

    return (
        <div className={clsx('flex items-center justify-between gap-2.5', md('gap-5'))}>
            <SearchBox
                conditions={conditions}
                matchedArtworks={matchedArtworks}
                artworkCount={artworkCount}
                onChange={onChangeConditions}
            />
            <div className="relative shrink-0">
                <select
                    className="h-12 pl-5 pr-11 appearance-none rounded-full border border-art-ink/30 bg-white/80 text-base cursor-pointer transition-colors hover:border-art-ink/60 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                    aria-label="정렬 순서"
                    value={sortId}
                    onChange={(event) => handleChangeSort(event.target.value)}
                >
                    {SORT_OPTIONS.map(({ id, name }) => (
                        <option key={id} value={id}>
                            {name}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 size-5 pointer-events-none"
                    aria-hidden="true"
                />
            </div>
        </div>
    );
}
