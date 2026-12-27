import { md } from '@css/container';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import type { KeyboardEvent } from 'react';
import { getPanelId, getTabId, STUDIO_TABS, type StudioTabId } from './studio-tabs';

interface StudioTabsProps {
    activeTabId: StudioTabId;
    artworkCount: number;
    onChangeTab: (tabId: StudioTabId) => void;
}

export default function StudioTabs({ activeTabId, artworkCount, onChangeTab }: StudioTabsProps) {
    const shouldReduceMotion = useReducedMotion();

    // 탭이 둘뿐이라 어느 쪽 화살표를 눌러도 다른 탭으로 옮겨 갑니다.
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const otherTab = STUDIO_TABS.find(({ id }) => id !== activeTabId);
        if (!otherTab) return;
        event.preventDefault();
        onChangeTab(otherTab.id);
        document.getElementById(getTabId(otherTab.id))?.focus();
    };

    return (
        <div
            className={clsx('h-full flex', md('gap-8'))}
            role="tablist"
            aria-label="작품 관리"
            onKeyDown={handleKeyDown}
        >
            {STUDIO_TABS.map(({ id, name }) => {
                const isActive = id === activeTabId;

                return (
                    <button
                        key={id}
                        id={getTabId(id)}
                        className={clsx(
                            'relative flex-1 h-full px-1 text-base whitespace-nowrap cursor-pointer transition-colors motion-reduce:transition-none',
                            md('flex-none text-lg'),
                            'focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-art-ink',
                            isActive ? 'font-bold' : 'text-art-muted hover:text-art-ink',
                        )}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={getPanelId(id)}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onChangeTab(id)}
                    >
                        {name}
                        {id === 'mine' && <span className="ml-1.5 text-art-pink font-bold">{artworkCount}</span>}
                        {isActive && (
                            <motion.span
                                layoutId="studio-tab-stroke"
                                className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-linear-to-r from-[#f59b3a] via-[#d13d6c] to-[#8a4cc0]"
                                transition={
                                    shouldReduceMotion
                                        ? { duration: 0 }
                                        : { type: 'spring', stiffness: 380, damping: 32 }
                                }
                                aria-hidden="true"
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
