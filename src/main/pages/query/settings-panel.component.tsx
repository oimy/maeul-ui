import { md } from '@css/container';
import clsx from 'clsx';
import type { QuerySettings } from './use-query-settings';

interface SettingsPanelProps {
    id: string;
    settings: QuerySettings;
    onChangeSettings: (changedSettings: Partial<QuerySettings>) => void;
}

const SETTING_GROUPS: { title: string; options: { key: keyof QuerySettings; label: string }[] }[] = [
    {
        title: '결과에 표시',
        options: [
            { key: 'shouldShowTable', label: '표 미리보기' },
            { key: 'shouldShowQuery', label: '쿼리' },
            { key: 'shouldShowStats', label: '요약' },
        ],
    },
    {
        title: '자동으로 넣을 컬럼',
        options: [
            { key: 'hasCreationColumns', label: '생성 이력 (created_by, created_at)' },
            { key: 'hasModificationColumns', label: '수정 이력 (modified_by, modified_at)' },
        ],
    },
    {
        title: '클립보드',
        options: [
            { key: 'shouldCopyOnConvert', label: '변환하면 쿼리 바로 복사' },
            { key: 'shouldShowClipboardHint', label: '변환 버튼에 복사한 내용 미리 표시' },
        ],
    },
];

export default function SettingsPanel({ id, settings, onChangeSettings }: SettingsPanelProps) {
    return (
        <section
            id={id}
            className={clsx('mt-5 p-6 grid gap-8 rounded-3xl bg-white/80', md('p-8 grid-cols-3'))}
            aria-label="변환 설정"
        >
            {SETTING_GROUPS.map(({ title, options }) => (
                <fieldset key={title} className="min-w-0">
                    <legend className="text-lg font-bold">{title}</legend>
                    <div className="mt-2">
                        {options.map(({ key, label }) => (
                            <label
                                key={key}
                                className="min-h-11 py-2 flex items-center gap-3 text-base leading-relaxed wrap-anywhere cursor-pointer"
                            >
                                <input
                                    className="shrink-0 size-5 accent-[#1f6688] cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#1f6688]"
                                    type="checkbox"
                                    checked={settings[key]}
                                    onChange={(event) => onChangeSettings({ [key]: event.target.checked })}
                                />
                                {label}
                            </label>
                        ))}
                    </div>
                </fieldset>
            ))}
        </section>
    );
}
