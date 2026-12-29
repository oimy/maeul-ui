import { X } from 'lucide-react';
import { formatMinute } from './work-schedule';

interface TaskListProps {
    label: string;
    emptyMessage: string;
    tasks: { id: number; startMinute: number; description: string; status: string }[];
    onRemove: (taskId: number) => void;
}

/** 피커와 지게차의 계획을 시각 순서로 보여 줍니다. */
export default function TaskList({ label, emptyMessage, tasks, onRemove }: TaskListProps) {
    if (tasks.length === 0) {
        return <p className="mt-2 text-base leading-relaxed text-[#4a5a6c] break-keep">{emptyMessage}</p>;
    }
    return (
        <ul className="mt-2 max-h-72 flex flex-col gap-1.5 overflow-y-auto" aria-label={label}>
            {tasks.map(({ id, startMinute, description, status }) => (
                <li key={id} className="pl-3 py-1 flex items-center gap-3 rounded-xl bg-[#f1f5fa]">
                    <time className="shrink-0 text-base font-bold tabular-nums">{formatMinute(startMinute)}</time>
                    <div className="min-w-0 flex-1 py-1">
                        <p className="text-base leading-snug break-keep wrap-anywhere">{description}</p>
                        <p className="text-sm text-[#4a5a6c]">{status}</p>
                    </div>
                    <button
                        className="shrink-0 size-11 flex items-center justify-center rounded-xl cursor-pointer hover:bg-[#dde8f5] focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-[#2f6fc4]"
                        type="button"
                        aria-label={`${formatMinute(startMinute)} ${description} 계획 지우기`}
                        onClick={() => onRemove(id)}
                    >
                        <X className="size-4" aria-hidden="true" />
                    </button>
                </li>
            ))}
        </ul>
    );
}
