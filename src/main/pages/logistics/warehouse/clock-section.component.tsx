import { FastForward, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import type { WarehouseClock } from './use-warehouse-clock';
import { formatMinute } from './work-schedule';

interface ClockSectionProps {
    clock: WarehouseClock;
    /** 아직 시작하지 않은 계획들의 시작 시각입니다. */
    upcomingMinutes: number[];
}

export default function ClockSection({ clock, upcomingMinutes }: ClockSectionProps) {
    const { minute, isRunning, speed, nextSpeed, speedUp, toggle, skipTo, reset } = clock;
    const nextMinute = upcomingMinutes.length > 0 ? Math.min(...upcomingMinutes) : null;
    const ToggleIcon = isRunning ? Pause : Play;

    return (
        <section aria-labelledby="clock-title">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h2 id="clock-title" className="text-lg font-bold">
                        창고 시각
                    </h2>
                    <p className="text-2xl font-bold tabular-nums">{formatMinute(minute)}</p>
                </div>
                <div className="flex gap-2">
                    <button
                        className="size-11 flex items-center justify-center rounded-xl bg-[#e6eef8] cursor-pointer hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        type="button"
                        aria-label="08:00으로 되돌리기"
                        onClick={reset}
                    >
                        <RotateCcw className="size-5" aria-hidden="true" />
                    </button>
                    <button
                        className="h-11 px-4 flex items-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        type="button"
                        onClick={toggle}
                    >
                        <ToggleIcon className="size-5" aria-hidden="true" />
                        {isRunning ? '일시정지' : '계획 진행'}
                    </button>
                </div>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-[#4a5a6c] break-keep">
                1초에 {speed}분씩 흐르고, 계획이 없으면 멈춥니다. 시각이 된 계획부터 차례로 진행합니다.
            </p>
            <button
                className="mt-2 w-full h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                type="button"
                aria-label={`빨리감기, 지금 ${speed}배속, 누르면 ${nextSpeed}배속`}
                onClick={speedUp}
            >
                <FastForward className="size-5" aria-hidden="true" />
                빨리감기 <span className="tabular-nums">{speed}배</span>
            </button>
            {nextMinute !== null && (
                <button
                    className="mt-2 w-full h-11 flex items-center justify-center gap-2 rounded-xl text-base font-semibold bg-[#e6eef8] cursor-pointer hover:bg-[#d3e1f2] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                    type="button"
                    onClick={() => skipTo(nextMinute)}
                >
                    <SkipForward className="size-5" aria-hidden="true" />
                    다음 계획({formatMinute(nextMinute)})으로 건너뛰기
                </button>
            )}
        </section>
    );
}
