import { useState } from 'react';

export interface QuerySettings {
    shouldShowTable: boolean;
    shouldShowQuery: boolean;
    shouldShowStats: boolean;
    shouldCopyOnConvert: boolean;
    shouldShowClipboardHint: boolean;
    hasCreationColumns: boolean;
    hasModificationColumns: boolean;
}

const SETTINGS_STORAGE_KEY = 'maeul-query-settings';

const DEFAULT_SETTINGS: QuerySettings = {
    shouldShowTable: true,
    shouldShowQuery: true,
    shouldShowStats: true,
    shouldCopyOnConvert: true,
    shouldShowClipboardHint: true,
    hasCreationColumns: true,
    hasModificationColumns: true,
};

const readStoredSettings = (): QuerySettings => {
    try {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? '{}') };
    } catch {
        return DEFAULT_SETTINGS;
    }
};

/** 바꾼 설정은 브라우저에 남아 다음에 열 때도 유지됩니다. */
export default function useQuerySettings() {
    const [settings, setSettings] = useState(readStoredSettings);

    const changeSettings = (changedSettings: Partial<QuerySettings>) => {
        const nextSettings = { ...settings, ...changedSettings };
        setSettings(nextSettings);
        try {
            localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings));
        } catch {
            // 저장소를 쓸 수 없는 브라우저에서는 새로고침하면 기본 설정으로 돌아갑니다.
        }
    };

    return { settings, changeSettings };
}
