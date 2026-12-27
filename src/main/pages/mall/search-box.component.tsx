import { md } from '@css/container';
import clsx from 'clsx';
import { Search, X } from 'lucide-react';
import { type FocusEvent, type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { EMPTY_CONDITIONS, type SearchConditions } from './artwork-search';
import type { Artwork } from './artworks';
import { FIELD_OPTIONS } from './field-options';
import SearchPanel from './search-panel.component';

interface SearchBoxProps {
    conditions: SearchConditions;
    matchedArtworks: Artwork[];
    artworkCount: number;
    onChange: (conditions: SearchConditions) => void;
}

/** 검색창을 누르면 헤더 아래로 상세 검색이 펼쳐지고, 고른 조건은 검색창 안에 배지로 쌓입니다. */
export default function SearchBox({ conditions, matchedArtworks, artworkCount, onChange }: SearchBoxProps) {
    const boxRef = useRef<HTMLDivElement>(null);
    const badgesRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const panelId = useId();
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const { keyword, pickedKeywords, fieldIds } = conditions;

    const badges = [
        ...FIELD_OPTIONS.filter(({ id }) => fieldIds.includes(id)).map(({ id, name }) => ({
            id: `field-${id}`,
            name,
            className: 'bg-[#cfeee7]',
            remove: () => onChange({ ...conditions, fieldIds: fieldIds.filter((fieldId) => fieldId !== id) }),
        })),
        ...pickedKeywords.map((picked) => ({
            id: `keyword-${picked}`,
            name: picked,
            className: 'bg-[#fbeabf]',
            remove: () =>
                onChange({ ...conditions, pickedKeywords: pickedKeywords.filter((current) => current !== picked) }),
        })),
    ];
    const badgeCount = badges.length;

    useEffect(() => {
        if (!isPanelOpen) return;
        const handlePointerDown = (event: PointerEvent) => {
            if (event.target instanceof Node && !boxRef.current?.contains(event.target)) setIsPanelOpen(false);
        };
        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, [isPanelOpen]);

    // 배지가 넘치면 가로로 밀리므로, 늘어날 때마다 방금 고른 배지와 입력 칸이 보이게 합니다.
    useEffect(() => {
        badgesRef.current?.scrollTo({ left: badgesRef.current.scrollWidth });
    }, [badgeCount]);

    const handleBlur = (event: FocusEvent) => {
        if (event.relatedTarget && !boxRef.current?.contains(event.relatedTarget)) setIsPanelOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'Escape' || !isPanelOpen) return;
        event.preventDefault();
        inputRef.current?.focus();
        setIsPanelOpen(false);
    };

    const handleInputKeyDown = (event: KeyboardEvent) => {
        // 한글을 조합하는 중에 누른 Enter는 글자를 완성하는 데 쓰입니다.
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter') {
            inputRef.current?.blur();
            setIsPanelOpen(false);
        }
        if (event.key === 'ArrowDown') setIsPanelOpen(true);
        if (event.key === 'Backspace' && keyword === '') badges.at(-1)?.remove();
    };

    const handleClear = () => {
        onChange(EMPTY_CONDITIONS);
        inputRef.current?.focus();
    };

    return (
        <div
            ref={boxRef}
            className={clsx('min-w-0 flex-1', md('max-w-2xl'))}
            role="search"
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
        >
            <div className="h-12 pl-4 pr-1 flex items-center gap-2 rounded-full border border-art-ink/30 bg-white/80 transition-colors hover:border-art-ink/60 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-art-ink motion-reduce:transition-none">
                <Search className="shrink-0 size-5 text-art-muted" aria-hidden="true" />
                <div
                    ref={badgesRef}
                    className="min-w-0 flex-1 h-full flex items-center gap-1.5 overflow-x-auto scrollbar-none"
                >
                    {badges.map(({ id, name, className, remove }) => (
                        <span
                            key={id}
                            className={clsx(
                                'shrink-0 h-8 pl-3 flex items-center rounded-full text-sm font-bold whitespace-nowrap',
                                className,
                            )}
                        >
                            {name}
                            <button
                                className="h-8 w-8 flex items-center justify-center rounded-full cursor-pointer hover:bg-art-ink/10 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-art-ink"
                                type="button"
                                aria-label={`${name} 조건 빼기`}
                                onClick={remove}
                            >
                                <X className="size-4" aria-hidden="true" />
                            </button>
                        </span>
                    ))}
                    <input
                        ref={inputRef}
                        className={clsx(
                            'flex-1 h-full bg-transparent text-base outline-none placeholder:text-art-muted [&::-webkit-search-cancel-button]:hidden',
                            badgeCount > 0 ? 'w-9 min-w-9' : 'min-w-0',
                        )}
                        type="search"
                        enterKeyHint="search"
                        placeholder={badgeCount > 0 ? '추가' : '작품, 작가, 재료 검색'}
                        aria-label="작품 검색"
                        aria-haspopup="dialog"
                        aria-controls={isPanelOpen ? panelId : undefined}
                        value={keyword}
                        onClick={() => setIsPanelOpen(true)}
                        onChange={(event) => {
                            setIsPanelOpen(true);
                            onChange({ ...conditions, keyword: event.target.value });
                        }}
                        onKeyDown={handleInputKeyDown}
                    />
                </div>
                {(keyword || badgeCount > 0) && (
                    <button
                        className="shrink-0 size-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink"
                        type="button"
                        aria-label="검색 조건 모두 지우기"
                        onClick={handleClear}
                    >
                        <X className="size-5" aria-hidden="true" />
                    </button>
                )}
            </div>
            {isPanelOpen && (
                <SearchPanel
                    id={panelId}
                    conditions={conditions}
                    matchedArtworks={matchedArtworks}
                    artworkCount={artworkCount}
                    onChange={onChange}
                    onClear={() => onChange(EMPTY_CONDITIONS)}
                    onClose={() => setIsPanelOpen(false)}
                />
            )}
        </div>
    );
}
