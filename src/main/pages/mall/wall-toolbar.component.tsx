import { md } from '@css/container';
import clsx from 'clsx';
import { ChevronDown, Search, X } from 'lucide-react';
import { useRef } from 'react';
import { SORT_OPTIONS, type SortId } from './artwork-search';

interface WallToolbarProps {
    keyword: string;
    sortId: SortId;
    artworkCount: number;
    onChangeKeyword: (keyword: string) => void;
    onChangeSort: (sortId: SortId) => void;
}

export default function WallToolbar({
    keyword,
    sortId,
    artworkCount,
    onChangeKeyword,
    onChangeSort,
}: WallToolbarProps) {
    const searchRef = useRef<HTMLInputElement>(null);

    const handleChangeSort = (sortName: string) => {
        const sortOption = SORT_OPTIONS.find(({ id }) => id === sortName);
        if (sortOption) onChangeSort(sortOption.id);
    };

    const handleClear = () => {
        onChangeKeyword('');
        searchRef.current?.focus();
    };

    return (
        <div className={clsx('flex items-center justify-between gap-2.5', md('gap-5'))}>
            <div className={clsx('relative min-w-0 flex-1', md('max-w-md'))} role="search">
                <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-art-muted pointer-events-none"
                    aria-hidden="true"
                />
                <input
                    ref={searchRef}
                    className={clsx(
                        'w-full h-12 pl-11 rounded-full border border-art-ink/30 bg-white/80 text-base',
                        'placeholder:text-art-muted transition-colors hover:border-art-ink/60 focus-visible:outline-3 focus-visible:outline-art-ink [&::-webkit-search-cancel-button]:hidden motion-reduce:transition-none',
                        keyword ? 'pr-12' : 'pr-3',
                    )}
                    type="search"
                    enterKeyHint="search"
                    placeholder="작품, 작가, 재료 검색"
                    aria-label="작품 검색"
                    value={keyword}
                    onChange={(event) => onChangeKeyword(event.target.value)}
                />
                {keyword && (
                    <button
                        className="absolute right-1 top-1 size-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink"
                        type="button"
                        aria-label="검색어 지우기"
                        onClick={handleClear}
                    >
                        <X className="size-5" aria-hidden="true" />
                    </button>
                )}
            </div>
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
