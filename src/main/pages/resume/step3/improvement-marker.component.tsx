import Tooltip from '@components/tooltip';
import clsx from 'clsx';
import { Sparkles } from 'lucide-react';
import { useId } from 'react';

interface ImprovementMarkerProps {
    title: string;
    before: string;
    after: string;
}

export default function ImprovementMarker({ title, before, after }: ImprovementMarkerProps) {
    const tooltipId = useId();

    return (
        <Tooltip
            id={tooltipId}
            // 명함처럼 클릭을 통과시키는 영역 안에서도 반응하게 합니다.
            triggerClassName="pointer-events-auto"
            className="w-80! p-4! text-base!"
            content={
                <span className="block space-y-3 break-keep">
                    <span className="block text-lg font-bold">{title}</span>
                    <span className="block text-[#cbd3e1]">
                        <span className="block text-sm font-bold">개선 전</span>
                        {before}
                    </span>
                    <span className="block">
                        <span className="block text-[#ffdd80] text-sm font-bold">개선 후</span>
                        {after}
                    </span>
                </span>
            }
        >
            <button
                className={clsx(
                    'px-2.5 py-1 inline-flex items-center gap-1',
                    'text-[#2b3350] bg-linear-to-br from-[#fff3bd] to-[#ffd3c4] text-sm font-bold whitespace-nowrap cursor-help',
                    'rounded-full shadow-[0_2px_6px_rgb(43_51_80/0.25)] transition-transform hover:scale-105 motion-reduce:transition-none',
                    'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2b3350]',
                )}
                type="button"
                aria-describedby={tooltipId}
            >
                <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
                {title}
            </button>
        </Tooltip>
    );
}
