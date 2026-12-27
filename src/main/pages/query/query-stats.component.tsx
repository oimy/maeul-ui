import { lg } from '@css/container';
import clsx from 'clsx';
import type { Table } from './table';

export default function QueryStats({ table }: { table: Table }) {
    const foreignKeyCount = table.foreignKeyColumnNames.length;
    const stats = [
        { label: '컬럼', content: table.columns.length },
        { label: '기본 키', content: table.primaryKeyColumnName },
        { label: '유니크 키', content: Object.keys(table.uniqueKeyColumnNames).length },
        { label: '인덱스', content: Object.keys(table.indexKeyColumnNames).length },
        { label: '외래 키', content: foreignKeyCount },
    ];

    return (
        <section
            className={clsx('p-6 rounded-3xl bg-white/80', lg('w-72 shrink-0'))}
            aria-labelledby="query-stats-title"
        >
            <h2 id="query-stats-title" className="text-xl font-bold">
                요약
            </h2>
            <dl className="mt-3">
                {stats.map(({ label, content }) => (
                    <div key={label} className="py-2 flex justify-between gap-6 text-base leading-relaxed">
                        <dt className="shrink-0 text-[#4a5a68]">{label}</dt>
                        <dd className="font-bold text-right wrap-anywhere">{content}</dd>
                    </div>
                ))}
            </dl>
            {foreignKeyCount > 0 && (
                <p className="mt-2 text-base leading-relaxed text-[#4a5a68] break-keep">
                    표에는 참조할 테이블이 없어 외래 키는 쿼리에 넣지 않았습니다. (
                    {table.foreignKeyColumnNames.join(', ')})
                </p>
            )}
        </section>
    );
}
