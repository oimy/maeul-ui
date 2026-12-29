import { Upload } from 'lucide-react';
import { useRef } from 'react';

interface PlanUploadButtonProps {
    label: string;
    className: string;
    onUpload: (file: File) => void;
}

export default function PlanUploadButton({ label, className, onUpload }: PlanUploadButtonProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <>
            <input
                ref={inputRef}
                className="hidden"
                type="file"
                accept=".json,application/json"
                aria-label="창고 설계 파일"
                onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) onUpload(file);
                    // 같은 파일을 다시 골라도 불러올 수 있게 비웁니다.
                    event.target.value = '';
                }}
            />
            <button className={className} type="button" onClick={() => inputRef.current?.click()}>
                <Upload className="size-5" aria-hidden="true" />
                {label}
            </button>
        </>
    );
}
