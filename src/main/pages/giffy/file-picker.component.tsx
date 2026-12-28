import { md } from '@css/container';
import clsx from 'clsx';
import { CircleAlert, FolderOpen } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type ChangeEvent, type DragEvent, type ReactNode } from 'react';

interface FilePickerProps {
    /** input의 accept 속성에 그대로 넘깁니다. */
    accept: string;
    label: string;
    hint: string;
    illustration: ReactNode;
    failure: string | null;
    isLoading: boolean;
    onPickFile: (file: File) => void;
}

export default function FilePicker({
    accept,
    label,
    hint,
    illustration,
    failure,
    isLoading,
    onPickFile,
}: FilePickerProps) {
    const shouldReduceMotion = useReducedMotion();
    const [isDragging, setIsDragging] = useState(false);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        // 같은 파일을 다시 골라도 change 이벤트가 오도록 비웁니다.
        event.target.value = '';
        if (file) onPickFile(file);
    };

    const handleDrop = (event: DragEvent) => {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files[0];
        if (file) onPickFile(file);
    };

    return (
        <div>
            <motion.label
                className={clsx(
                    'relative w-full px-5 py-10 flex flex-col items-center rounded-3xl border-2 border-dashed text-center cursor-pointer transition-colors motion-reduce:transition-none',
                    'has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-[#6a45a8]',
                    md('px-10 py-14'),
                    isDragging ? 'border-[#6a45a8] bg-white' : 'border-[#b9a6d6] bg-white/60 hover:bg-white/85',
                )}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                onDragOver={(event) => {
                    event.preventDefault();
                    setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
            >
                <input
                    className="sr-only"
                    type="file"
                    accept={accept}
                    aria-label={label}
                    disabled={isLoading}
                    onChange={handleChange}
                />
                {illustration}
                <span className="mt-8 h-14 px-8 flex items-center gap-3 rounded-full text-lg font-bold bg-linear-to-r from-[#ffc4d6] to-[#cdbcf5]">
                    <FolderOpen className="size-5" aria-hidden="true" />
                    {isLoading ? '파일을 읽는 중' : label}
                </span>
                <span className="mt-4 text-base leading-relaxed text-[#5a5069] break-keep">{hint}</span>
            </motion.label>
            {failure && (
                <p
                    className="mt-5 p-5 flex gap-3 rounded-3xl text-base leading-relaxed text-[#8c1d18] bg-[#fdeceb] break-keep"
                    role="alert"
                >
                    <CircleAlert className="shrink-0 mt-0.5 size-5" aria-hidden="true" />
                    {failure}
                </p>
            )}
        </div>
    );
}
