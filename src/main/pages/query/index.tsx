import { toast } from '@components/toast';
import { md } from '@css/container';
import clsx from 'clsx';
import { CircleAlert, Settings } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useEffectEvent, useId, useState } from 'react';
import ConversionGuide from './conversion-guide.component';
import ConvertButton from './convert-button.component';
import { formatMysqlQuery } from './format-mysql-query';
import { parseDiagram } from './parse-diagram';
import QueryPreview from './query-preview.component';
import QueryStats from './query-stats.component';
import SettingsPanel from './settings-panel.component';
import { addHistoryColumns, type Table } from './table';
import TablePreview from './table-preview.component';
import useQuerySettings from './use-query-settings';

type Conversion =
    { status: 'idle' } | { status: 'failed'; failures: string[] } | { status: 'converted'; diagramTable: Table };

const copyQuery = async (query: string, tableName: string) => {
    try {
        await navigator.clipboard.writeText(query);
        toast.success(`'${tableName}' 쿼리를 복사했습니다.`);
    } catch {
        toast.warn('쿼리를 복사하지 못했습니다. 쿼리를 직접 선택해 복사해 주세요.');
    }
};

export default function QueryPage() {
    const shouldReduceMotion = useReducedMotion();
    const settingsPanelId = useId();
    const { settings, changeSettings } = useQuerySettings();
    const [conversion, setConversion] = useState<Conversion>({ status: 'idle' });
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    // 변환한 뒤에 설정을 바꿔도 결과에 바로 반영되도록 렌더링할 때 계산합니다.
    const table = conversion.status === 'converted' ? addHistoryColumns(conversion.diagramTable, settings) : null;
    const query = table ? formatMysqlQuery(table) : '';

    const convert = (clipboardText: string) => {
        const parseResult = parseDiagram(clipboardText);
        if (!parseResult.isSuccess) {
            setConversion({ status: 'failed', failures: parseResult.failures });
            return;
        }

        setConversion({ status: 'converted', diagramTable: parseResult.table });
        if (settings.shouldCopyOnConvert) {
            void copyQuery(formatMysqlQuery(addHistoryColumns(parseResult.table, settings)), parseResult.table.name);
        }
    };

    const handleConvert = async () => {
        let clipboardText: string;
        try {
            clipboardText = await navigator.clipboard.readText();
        } catch {
            setConversion({
                status: 'failed',
                failures: [
                    '클립보드를 읽을 수 없습니다. 브라우저에서 권한을 허용하거나, 이 화면에서 Ctrl+V(⌘V)로 붙여 넣어 주세요.',
                ],
            });
            return;
        }
        convert(clipboardText);
    };

    const handlePaste = useEffectEvent((event: ClipboardEvent) => {
        convert(event.clipboardData?.getData('text/plain') ?? '');
    });

    useEffect(() => {
        const listenPaste = (event: ClipboardEvent) => handlePaste(event);
        window.addEventListener('paste', listenPaste);
        return () => window.removeEventListener('paste', listenPaste);
    }, []);

    return (
        <div className="w-full min-h-full text-[#22323f] bg-linear-to-br from-[#fff1e0] via-[#f6f6f4] to-[#dceff8] scheme-light">
            <div className={clsx('mx-auto max-w-6xl px-5 pt-14 pb-20', md('px-10 pt-20 pb-28'))}>
                <h1 className={clsx('text-4xl font-bold leading-tight break-keep', md('text-5xl leading-tight'))}>
                    draw.io 표를 MySQL 쿼리로
                </h1>
                <p className="mt-5 text-lg leading-relaxed break-keep">
                    draw.io에서 표를 복사한 뒤 버튼을 누르거나 이 화면에 붙여 넣으면 CREATE TABLE 쿼리로 바꿔 줍니다.
                </p>

                <div className="mt-8 flex items-center gap-3">
                    <ConvertButton
                        label={settings.shouldCopyOnConvert ? '변환하고 복사하기' : '변환하기'}
                        shouldShowClipboardHint={settings.shouldShowClipboardHint}
                        onConvert={handleConvert}
                    />
                    <button
                        className="shrink-0 size-15 flex items-center justify-center rounded-full bg-white/80 cursor-pointer transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1f6688] motion-reduce:transition-none"
                        type="button"
                        aria-label="변환 설정"
                        aria-expanded={isSettingsOpen}
                        aria-controls={isSettingsOpen ? settingsPanelId : undefined}
                        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                    >
                        <Settings
                            className={clsx(
                                'size-6 transition-transform duration-300 motion-reduce:transition-none',
                                isSettingsOpen && 'rotate-90',
                            )}
                            aria-hidden="true"
                        />
                    </button>
                </div>
                {isSettingsOpen && (
                    <SettingsPanel id={settingsPanelId} settings={settings} onChangeSettings={changeSettings} />
                )}

                {conversion.status === 'failed' && (
                    <div className="mt-6 p-6 flex gap-3 rounded-3xl text-[#8c1d18] bg-[#fdeceb]" role="alert">
                        <CircleAlert className="shrink-0 mt-0.5 size-5" aria-hidden="true" />
                        <div className="min-w-0">
                            <p className="text-lg font-bold">변환하지 못했습니다</p>
                            <ul className="mt-2 flex flex-col gap-1 text-base leading-relaxed break-keep wrap-anywhere">
                                {[...new Set(conversion.failures)].map((failure) => (
                                    <li key={failure}>{failure}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {table ? (
                    <motion.div
                        key={`${table.schema}.${table.name}`}
                        className="mt-10 flex flex-col gap-5"
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                    >
                        {settings.shouldShowTable && <TablePreview table={table} />}
                        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
                            {settings.shouldShowQuery && (
                                <QueryPreview query={query} onCopy={() => copyQuery(query, table.name)} />
                            )}
                            {settings.shouldShowStats && <QueryStats table={table} />}
                        </div>
                    </motion.div>
                ) : (
                    <ConversionGuide />
                )}
            </div>
        </div>
    );
}
