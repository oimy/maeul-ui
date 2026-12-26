import { md } from '@css/container';
import clsx from 'clsx';
import { ArrowDown, ArrowUp, Check, Minus } from 'lucide-react';
import type { SearchConditions } from './artwork-search';
import type { Artwork } from './artworks';
import { FIELD_OPTIONS, type FieldId } from './field-options';
import { POPULAR_KEYWORDS, RECOMMENDED_KEYWORDS } from './search-suggestions';

interface SearchPanelProps {
    id: string;
    conditions: SearchConditions;
    /** 유형마다 몇 점인지 셀 작품입니다. */
    matchedArtworks: Artwork[];
    artworkCount: number;
    onChange: (conditions: SearchConditions) => void;
    onClear: () => void;
    onClose: () => void;
}

const TREND_MARKS = {
    up: { label: '순위 상승', mark: <ArrowUp className="size-4 text-[#b3261e]" aria-hidden="true" /> },
    down: { label: '순위 하락', mark: <ArrowDown className="size-4 text-[#2b5fa8]" aria-hidden="true" /> },
    same: { label: '순위 유지', mark: <Minus className="size-4 text-art-muted" aria-hidden="true" /> },
    new: {
        label: '새로 진입',
        mark: (
            <span className="text-sm font-bold text-art-teal" aria-hidden="true">
                NEW
            </span>
        ),
    },
};

const toggle = <Value,>(values: Value[], value: Value) =>
    values.includes(value) ? values.filter((current) => current !== value) : [...values, value];

export default function SearchPanel({
    id,
    conditions,
    matchedArtworks,
    artworkCount,
    onChange,
    onClear,
    onClose,
}: SearchPanelProps) {
    const { fieldIds, pickedKeywords } = conditions;

    const toggleField = (fieldId: FieldId) => onChange({ ...conditions, fieldIds: toggle(fieldIds, fieldId) });

    const toggleKeyword = (keyword: string) =>
        onChange({ ...conditions, pickedKeywords: toggle(pickedKeywords, keyword) });

    return (
        <div
            id={id}
            className={clsx(
                'absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] flex flex-col',
                'bg-white border-b border-art-ink/10 shadow-[0_24px_40px_rgb(32_48_47/16%)]',
                'transition duration-200 starting:opacity-0 starting:-translate-y-2 motion-reduce:transition-none',
            )}
            role="dialog"
            aria-label="상세 검색"
        >
            <div
                className={clsx(
                    'mx-auto w-full max-w-384 px-5 py-6 grid gap-8 overflow-y-auto overscroll-contain',
                    md('px-10 py-8 grid-cols-2 gap-x-12'),
                    'lg:grid-cols-[1.5fr_1fr_1fr]',
                )}
            >
                <fieldset className="md:max-lg:col-span-2">
                    <legend className="text-base font-bold">작품 유형</legend>
                    <div className={clsx('mt-3 grid grid-cols-2 gap-2', md('grid-cols-3'))}>
                        {FIELD_OPTIONS.map(({ id: fieldId, name }) => (
                            <label
                                key={fieldId}
                                className="h-11 px-3 flex items-center gap-2 rounded-xl border border-art-ink/20 text-base cursor-pointer transition-colors hover:border-art-teal has-checked:border-art-teal has-checked:bg-[#e3f5f1] has-checked:font-bold has-focus-visible:outline-3 has-focus-visible:outline-art-ink motion-reduce:transition-none"
                            >
                                <input
                                    className="shrink-0 size-4 accent-art-teal outline-none"
                                    type="checkbox"
                                    checked={fieldIds.includes(fieldId)}
                                    onChange={() => toggleField(fieldId)}
                                />
                                <span className="truncate">{name}</span>
                                <span className="ml-auto text-sm font-normal text-art-muted">
                                    {matchedArtworks.filter(({ field }) => field.name === name).length}
                                </span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="text-base font-bold">추천 검색어</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {RECOMMENDED_KEYWORDS.map((keyword) => (
                            <label
                                key={keyword}
                                className="h-11 px-4 flex items-center rounded-full border border-art-ink/20 text-base cursor-pointer transition-colors hover:border-art-ink has-checked:border-[#b98a1d] has-checked:bg-[#fbeabf] has-checked:font-bold has-focus-visible:outline-3 has-focus-visible:outline-art-ink motion-reduce:transition-none"
                            >
                                <input
                                    className="sr-only"
                                    type="checkbox"
                                    checked={pickedKeywords.includes(keyword)}
                                    onChange={() => toggleKeyword(keyword)}
                                />
                                {pickedKeywords.includes(keyword) && (
                                    <Check className="-ml-1 mr-1 size-4" aria-hidden="true" />
                                )}
                                {keyword}
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="text-base font-bold">실시간 인기 검색어</legend>
                    <div className="mt-2 grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-8">
                        {POPULAR_KEYWORDS.map(({ keyword, trend }, keywordIndex) => (
                            <label
                                key={keyword}
                                className="h-11 -mx-2 px-2 flex items-center gap-2.5 rounded-lg text-base cursor-pointer transition-colors hover:bg-art-ink/5 has-checked:bg-[#fbeabf] has-checked:font-bold has-focus-visible:outline-3 has-focus-visible:outline-art-ink motion-reduce:transition-none"
                            >
                                <input
                                    className="sr-only"
                                    type="checkbox"
                                    checked={pickedKeywords.includes(keyword)}
                                    onChange={() => toggleKeyword(keyword)}
                                />
                                <span className="w-3 font-bold text-art-pink">{keywordIndex + 1}</span>
                                <span className="truncate">{keyword}</span>
                                <span className="ml-auto">
                                    {TREND_MARKS[trend].mark}
                                    <span className="sr-only">{TREND_MARKS[trend].label}</span>
                                </span>
                            </label>
                        ))}
                    </div>
                    <p className="mt-2 text-sm text-art-muted break-keep">
                        아직 집계를 준비하고 있어 예시 순위를 보여드립니다.
                    </p>
                </fieldset>
            </div>

            <div className="shrink-0 border-t border-art-ink/10">
                <div
                    className={clsx('mx-auto max-w-384 px-5 py-3 flex items-center justify-end gap-2.5', md('px-10'))}
                >
                    <button
                        className="h-12 px-5 rounded-full text-base cursor-pointer transition-colors hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                        type="button"
                        onClick={onClear}
                    >
                        모두 지우기
                    </button>
                    <button
                        className="h-12 px-7 max-md:flex-1 rounded-full text-base font-bold bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer transition duration-200 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-97 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                        type="button"
                        onClick={onClose}
                    >
                        <span role="status">작품 {artworkCount}점 보기</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
