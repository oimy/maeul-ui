import { CircleAlert, CircleCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { formatFileSize } from './format-file-size';
import { canPickSaveLocation } from './save-target';

export type Conversion =
    | { status: 'idle' }
    | { status: 'converting'; progressRatio: number }
    | { status: 'failed'; failure: string }
    | { status: 'saved'; fileName: string; content: Blob };

interface ConversionPanelProps {
    conversion: Conversion;
    convertLabel: string;
    /** 예상 크기처럼 변환하기 전에 확인할 내용입니다. */
    children: ReactNode;
    onConvert: () => void;
    onCancel: () => void;
}

export default function ConversionPanel({
    conversion,
    convertLabel,
    children,
    onConvert,
    onCancel,
}: ConversionPanelProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section aria-label="변환">
            {children}

            {conversion.status === 'converting' ? (
                <div className="mt-5">
                    <div className="flex items-center justify-between gap-4">
                        <p className="text-base font-bold tabular-nums">
                            변환하는 중 {Math.floor(conversion.progressRatio * 100)}%
                        </p>
                        <button
                            className="min-h-11 px-4 rounded-full text-base bg-[#f3eefb] cursor-pointer transition-colors hover:bg-[#e8dff8] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6a45a8] motion-reduce:transition-none"
                            type="button"
                            onClick={onCancel}
                        >
                            취소
                        </button>
                    </div>
                    <div
                        className="mt-2 h-3 rounded-full overflow-hidden bg-[#ddd2ee]"
                        role="progressbar"
                        aria-label="변환 진행률"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.floor(conversion.progressRatio * 100)}
                    >
                        <div
                            className="w-full h-full origin-left bg-linear-to-r from-[#f08bab] to-[#8d6bd0]"
                            style={{ transform: `scaleX(${conversion.progressRatio})` }}
                        />
                    </div>
                </div>
            ) : (
                <motion.button
                    className="mt-5 w-full h-15 px-6 rounded-full text-lg font-bold bg-linear-to-r from-[#ffc4d6] to-[#cdbcf5] cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#6a45a8]"
                    type="button"
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    onClick={onConvert}
                >
                    {convertLabel}
                </motion.button>
            )}
            {!canPickSaveLocation() && (
                <p className="mt-3 text-base leading-relaxed text-[#5a5069] break-keep">
                    이 브라우저는 저장할 위치를 물어볼 수 없어 다운로드 폴더에 저장합니다. 위치를 고르려면 PC의
                    Chrome이나 Edge에서 열어 주세요.
                </p>
            )}

            {conversion.status === 'failed' && (
                <p
                    className="mt-4 p-5 flex gap-3 rounded-2xl text-base leading-relaxed text-[#8c1d18] bg-[#fdeceb] break-keep"
                    role="alert"
                >
                    <CircleAlert className="shrink-0 mt-0.5 size-5" aria-hidden="true" />
                    {conversion.failure}
                </p>
            )}
            {conversion.status === 'saved' && (
                <div className="mt-4 p-5 rounded-2xl text-[#1d5a3f] bg-[#e4f5ec]">
                    <p className="flex gap-3 text-base leading-relaxed wrap-anywhere" role="status">
                        <CircleCheck className="shrink-0 mt-0.5 size-5" aria-hidden="true" />
                        {conversion.fileName} 저장 완료, {formatFileSize(conversion.content.size)}
                    </p>
                </div>
            )}
        </section>
    );
}
