import { useState } from 'react';
import { CLIP_STEP_SECONDS } from './gif-settings';

interface TimeFieldProps {
    label: string;
    seconds: number;
    maxSeconds: number;
    onChangeSeconds: (seconds: number) => void;
}

export default function TimeField({ label, seconds, maxSeconds, onChangeSeconds }: TimeFieldProps) {
    // 입력하는 도중에 범위에 맞춰 고치면 숫자를 끝까지 적을 수 없어, 입력을 마친 뒤에 반영합니다.
    const [draft, setDraft] = useState<string | null>(null);

    const commitDraft = () => {
        const draftSeconds = Number(draft);
        if (draft?.trim() && Number.isFinite(draftSeconds)) onChangeSeconds(draftSeconds);
        setDraft(null);
    };

    return (
        <label className="flex items-center gap-2 text-base">
            {label}
            <input
                className="w-22 h-11 px-3 rounded-xl text-right tabular-nums border border-[#b9a6d6] bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#6a45a8]"
                type="number"
                min={0}
                max={maxSeconds}
                step={CLIP_STEP_SECONDS}
                value={draft ?? seconds.toFixed(1)}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={commitDraft}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') commitDraft();
                }}
            />
            초
        </label>
    );
}
