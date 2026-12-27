import clsx from 'clsx';
import { Copy } from 'lucide-react';

const QUERY_TOKEN_PATTERN =
    /('(?:[^'\\]|''|\\.)*'|\b(?:CREATE TABLE|PRIMARY KEY|UNIQUE KEY|KEY|NOT NULL|NULL|COMMENT|AUTO_INCREMENT)\b)/;

export default function QueryPreview({ query, onCopy }: { query: string; onCopy: () => void }) {
    return (
        <section className="min-w-0 flex-1 rounded-3xl bg-white overflow-hidden" aria-labelledby="query-preview-title">
            <div className="pl-6 pr-3 pt-3 flex items-center justify-between gap-4">
                <h2 id="query-preview-title" className="text-xl font-bold">
                    쿼리
                </h2>
                <button
                    className="h-11 px-4 flex items-center gap-2 rounded-full text-base font-bold text-[#1f5f80] cursor-pointer transition-colors hover:bg-[#e6f3fa] focus-visible:outline-3 focus-visible:outline-[#1f6688] motion-reduce:transition-none"
                    type="button"
                    onClick={onCopy}
                >
                    <Copy className="size-4" aria-hidden="true" />
                    복사하기
                </button>
            </div>
            {/* 키보드로도 긴 쿼리를 스크롤할 수 있게 포커스를 받습니다. */}
            <pre
                className="px-6 pt-3 pb-6 overflow-x-auto focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-[#1f6688]"
                role="region"
                aria-labelledby="query-preview-title"
                tabIndex={0}
            >
                <code className="font-mono text-base leading-relaxed tracking-normal">
                    {/* 캡처 그룹으로 나누면 홀수 번째 조각이 예약어나 문자열입니다. */}
                    {query.split(QUERY_TOKEN_PATTERN).map((token, tokenIndex) => (
                        <span
                            key={tokenIndex}
                            className={clsx(
                                tokenIndex % 2 === 1 &&
                                    (token.startsWith("'") ? 'text-[#9a4a12]' : 'text-[#1f5f80] font-bold'),
                            )}
                        >
                            {token}
                        </span>
                    ))}
                </code>
            </pre>
        </section>
    );
}
