import { useEffect, useRef, useState } from 'react';
import type { Conversion } from './conversion-panel.component';
import { pickSaveTarget, type SaveFileType, type SaveTarget } from './save-target';

interface ConversionRequest {
    suggestedName: string;
    fileType: SaveFileType;
    convertFailure: string;
    convert: (signal: AbortSignal, onProgress: (progressRatio: number) => void) => Promise<Blob>;
}

const SAVE_FAILURE = '파일을 저장하지 못했습니다. 저장할 위치의 권한과 남은 공간을 확인한 뒤 다시 시도해 주세요.';

/** 저장할 위치를 먼저 묻고, 변환을 마치면 그 위치에 저장합니다. */
export default function useConversion() {
    const [conversion, setConversion] = useState<Conversion>({ status: 'idle' });
    const abortControllerRef = useRef<AbortController | null>(null);

    useEffect(() => () => abortControllerRef.current?.abort(), []);

    const startConversion = async ({ suggestedName, fileType, convertFailure, convert }: ConversionRequest) => {
        let saveTarget: SaveTarget | null;
        try {
            saveTarget = await pickSaveTarget(suggestedName, fileType);
        } catch {
            setConversion({ status: 'failed', failure: SAVE_FAILURE });
            return;
        }
        if (!saveTarget) return;

        const abortController = new AbortController();
        abortControllerRef.current = abortController;
        const { signal } = abortController;
        setConversion({ status: 'converting', progressRatio: 0 });

        let content: Blob;
        try {
            content = await convert(signal, (progressRatio) => {
                if (!signal.aborted) setConversion({ status: 'converting', progressRatio });
            });
            signal.throwIfAborted();
        } catch {
            await saveTarget.discard();
            setConversion(signal.aborted ? { status: 'idle' } : { status: 'failed', failure: convertFailure });
            return;
        }

        try {
            await saveTarget.save(content);
            setConversion({ status: 'saved', fileName: saveTarget.fileName, content });
        } catch {
            await saveTarget.discard();
            setConversion({ status: 'failed', failure: SAVE_FAILURE });
        }
    };

    return { conversion, startConversion, cancelConversion: () => abortControllerRef.current?.abort() };
}
