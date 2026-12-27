import type { Table } from './table';

export default function TablePreview({ table }: { table: Table }) {
    return (
        <section className="rounded-3xl bg-white/80 overflow-hidden" aria-labelledby="table-preview-title">
            <h2 id="table-preview-title" className="px-6 pt-6 text-xl font-bold wrap-anywhere">
                {table.schema}.{table.name}
            </h2>
            {table.comment && (
                <p className="mt-1 px-6 text-base leading-relaxed text-[#4a5a68] wrap-anywhere">{table.comment}</p>
            )}
            {/* 키보드로도 넓은 표를 스크롤할 수 있게 포커스를 받습니다. */}
            <div
                className="mt-3 px-6 pb-6 overflow-x-auto focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[#1f6688]"
                role="region"
                aria-labelledby="table-preview-title"
                tabIndex={0}
            >
                <table className="text-left text-base whitespace-nowrap">
                    <tbody>
                        <tr>
                            <th className="py-2 pr-8 font-normal text-[#4a5a68]" scope="row">
                                이름
                            </th>
                            {table.columns.map((column) => (
                                <td key={column.name} className="py-2 pr-8 font-bold">
                                    {column.name}
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <th className="py-2 pr-8 font-normal text-[#4a5a68]" scope="row">
                                타입
                            </th>
                            {table.columns.map((column) => (
                                <td key={column.name} className="py-2 pr-8">
                                    {column.dataType}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    );
}
