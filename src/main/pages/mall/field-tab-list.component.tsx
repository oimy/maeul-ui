import { lg } from '@css/container';
import clsx from 'clsx';
import { type KeyboardEvent, useRef } from 'react';
import type { Artwork } from './artworks';
import { FIELD_TABS, type FieldId } from './field-tabs';

interface FieldTabListProps {
    /** 탭마다 몇 점인지 셀 작품입니다. */
    artworks: Artwork[];
    selectedFieldId: FieldId;
    panelId: string;
    onSelectField: (fieldId: FieldId) => void;
}

const getNextTabIndex = (key: string, tabIndex: number) => {
    if (key === 'ArrowRight') return (tabIndex + 1) % FIELD_TABS.length;
    if (key === 'ArrowLeft') return (tabIndex - 1 + FIELD_TABS.length) % FIELD_TABS.length;
    if (key === 'Home') return 0;
    if (key === 'End') return FIELD_TABS.length - 1;
    return null;
};

export default function FieldTabList({ artworks, selectedFieldId, panelId, onSelectField }: FieldTabListProps) {
    const tabListRef = useRef<HTMLDivElement>(null);

    const handleKeyDown = (event: KeyboardEvent, tabIndex: number) => {
        const nextTabIndex = getNextTabIndex(event.key, tabIndex);
        if (nextTabIndex === null) return;
        event.preventDefault();
        onSelectField(FIELD_TABS[nextTabIndex].id);
        tabListRef.current?.querySelectorAll('button')[nextTabIndex].focus();
    };

    return (
        <div
            ref={tabListRef}
            className={clsx(
                'relative -mx-5 px-5 flex gap-1 overflow-x-auto scrollbar-none md:mx-0 md:px-0',
                lg('flex-wrap overflow-visible'),
            )}
            role="tablist"
            aria-label="작품 분야"
        >
            {FIELD_TABS.map(({ id, name }, tabIndex) => {
                const isSelected = id === selectedFieldId;
                return (
                    <button
                        key={id}
                        id={`mall-tab-${id}`}
                        className={clsx(
                            'shrink-0 h-12 px-3.5 flex items-center gap-1.5 text-base whitespace-nowrap cursor-pointer rounded-t-lg border-b-3',
                            'transition-colors motion-reduce:transition-none focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-art-ink',
                            isSelected
                                ? 'border-art-ink font-bold'
                                : 'border-transparent text-art-muted hover:text-art-ink hover:border-art-ink/25',
                        )}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={panelId}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={(event) => {
                            onSelectField(id);
                            event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' });
                        }}
                        onKeyDown={(event) => handleKeyDown(event, tabIndex)}
                    >
                        {name}
                        <span className="text-sm font-normal text-art-muted">
                            {id === 'all'
                                ? artworks.length
                                : artworks.filter(({ field }) => field.name === name).length}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
