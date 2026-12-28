interface SaveFilePickerOptions {
    suggestedName: string;
    types: { description: string; accept: Record<string, string[]> }[];
}

// Chrome, Edge 등 일부 브라우저에만 있어 TypeScript의 DOM 타입에 들어 있지 않습니다.
declare global {
    interface Window {
        showSaveFilePicker?: (options: SaveFilePickerOptions) => Promise<FileSystemFileHandle>;
    }
    interface FileSystemFileHandle {
        remove?: () => Promise<void>;
    }
}

export interface SaveFileType {
    description: string;
    mimeType: string;
    extension: string;
}

export interface SaveTarget {
    /** 다운로드로 저장하면 브라우저가 이름을 바꿀 수 있습니다. */
    fileName: string;
    save: (content: Blob) => Promise<void>;
    /** 변환을 마치지 못했을 때, 위치를 고르면서 생긴 빈 파일을 지웁니다. */
    discard: () => Promise<void>;
}

export const canPickSaveLocation = () => window.showSaveFilePicker !== undefined;

const createDownloadTarget = (fileName: string): SaveTarget => ({
    fileName,
    save: async (content) => {
        const url = URL.createObjectURL(content);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        // 다운로드가 시작되기 전에 해제하면 저장에 실패하는 브라우저가 있습니다.
        window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    },
    discard: async () => {},
});

const createFileTarget = (fileHandle: FileSystemFileHandle): SaveTarget => ({
    fileName: fileHandle.name,
    save: async (content) => {
        const writable = await fileHandle.createWritable();
        try {
            await writable.write(content);
        } catch (error) {
            await writable.abort();
            throw error;
        }
        await writable.close();
    },
    discard: async () => {
        try {
            const file = await fileHandle.getFile();
            if (file.size === 0) await fileHandle.remove?.();
        } catch {
            // 빈 파일이 남을 뿐 변환 결과에는 영향이 없습니다.
        }
    },
});

/**
 * 저장할 위치를 묻습니다. 사용자가 취소하면 null을 돌려줍니다.
 * 브라우저는 클릭 직후에만 이 창을 열어 주므로, 오래 걸리는 변환보다 먼저 호출해야 합니다.
 */
export const pickSaveTarget = async (
    suggestedName: string,
    { description, mimeType, extension }: SaveFileType,
): Promise<SaveTarget | null> => {
    if (!window.showSaveFilePicker) return createDownloadTarget(suggestedName);
    try {
        return createFileTarget(
            await window.showSaveFilePicker({
                suggestedName,
                types: [{ description, accept: { [mimeType]: [extension] } }],
            }),
        );
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return null;
        throw error;
    }
};
