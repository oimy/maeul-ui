import { md } from '@css/container';
import MallDialog from '@pages/art/mall/mall-dialog.component';
import clsx from 'clsx';
import { Check, ChevronRight, ExternalLink } from 'lucide-react';
import { type Ref, useId, useState } from 'react';
import FieldError from '../field-error.component';
import { type AGREEMENTS, getLawUrl, LAW_CHECKED_DATE } from './agreements';

interface AgreementFieldProps {
    agreement: (typeof AGREEMENTS)[number];
    isAgreed: boolean;
    buttonRef: Ref<HTMLButtonElement>;
    errorMessage?: string;
    onChange: (isAgreed: boolean) => void;
}

/** 항목을 누르면 자세한 설명이 열리고, 설명을 본 뒤 그 안에서 동의합니다. */
export default function AgreementField({
    agreement,
    isAgreed,
    buttonRef,
    errorMessage,
    onChange,
}: AgreementFieldProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useId();
    const errorId = useId();
    const { statement, summary, sections, laws } = agreement;

    const closeDialog = () => setIsOpen(false);

    const handleDecide = (nextIsAgreed: boolean) => {
        onChange(nextIsAgreed);
        closeDialog();
    };

    return (
        <div>
            <button
                ref={buttonRef}
                className={clsx(
                    'w-full min-h-14 px-4 py-3 flex items-center gap-3 rounded-2xl border text-left cursor-pointer scroll-mt-40',
                    'transition-colors hover:border-art-teal motion-reduce:transition-none focus-visible:outline-3 focus-visible:outline-art-ink',
                    isAgreed && 'border-art-teal bg-[#e3f5f1]',
                    !isAgreed && (errorMessage ? 'border-[#b3261e]' : 'border-art-ink/25'),
                )}
                type="button"
                aria-haspopup="dialog"
                aria-describedby={errorId}
                onClick={() => setIsOpen(true)}
            >
                <span
                    className={clsx(
                        'shrink-0 size-6 flex items-center justify-center rounded-full border transition-colors motion-reduce:transition-none',
                        isAgreed ? 'text-white bg-art-teal border-art-teal' : 'text-transparent border-art-ink/40',
                    )}
                    aria-hidden="true"
                >
                    <Check className="size-4" strokeWidth={3} />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-base leading-relaxed break-keep">{statement}</span>
                    <span className={clsx('block text-sm', isAgreed ? 'font-bold' : 'text-art-muted')}>
                        {isAgreed ? '동의함' : '내용을 확인하고 동의해 주세요'}
                    </span>
                </span>
                <ChevronRight className="shrink-0 size-5 text-art-muted" aria-hidden="true" />
            </button>
            <FieldError id={errorId} message={errorMessage} />

            {isOpen && (
                <MallDialog
                    className="m-auto w-[calc(100%-1.5rem)] max-w-2xl max-h-[calc(100dvh-1.5rem)] rounded-3xl starting:open:translate-y-6"
                    titleId={titleId}
                    closeLabel="동의 항목 설명 닫기"
                    onClose={closeDialog}
                >
                    <div className="max-h-[calc(100dvh-1.5rem)] flex flex-col">
                        {/* 키보드로도 긴 설명을 스크롤할 수 있게 포커스를 받습니다. */}
                        <div
                            className={clsx(
                                'min-h-0 px-6 pt-8 pb-6 overflow-y-auto overscroll-contain focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-art-ink',
                                md('px-10 pt-10'),
                            )}
                            role="region"
                            aria-labelledby={titleId}
                            tabIndex={0}
                        >
                            <h2 id={titleId} className="pr-10 text-2xl font-bold leading-snug break-keep">
                                {statement}
                            </h2>
                            <p className="mt-3 text-base leading-relaxed text-art-muted break-keep">{summary}</p>
                            {sections.map(({ title, content }) => (
                                <section key={title} className="mt-6">
                                    <h3 className="text-lg font-bold">{title}</h3>
                                    <p className="mt-1 text-base leading-loose break-keep">{content}</p>
                                </section>
                            ))}
                            <section className="mt-8 px-5 py-5 rounded-2xl bg-linear-to-br from-[#f8f3fc] to-[#fff5ea]">
                                <h3 className="text-lg font-bold">관련 법령</h3>
                                <ul className="mt-3 flex flex-col gap-4">
                                    {laws.map((law) => (
                                        <li key={`${law.name} ${law.article}`}>
                                            <a
                                                className="text-base font-bold leading-relaxed break-keep underline decoration-art-ink/30 underline-offset-4 hover:decoration-art-ink focus-visible:outline-3 focus-visible:outline-art-ink"
                                                href={getLawUrl(law)}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                {law.name} {law.article}
                                                <ExternalLink
                                                    className="ml-1.5 inline size-4 align-[-0.15em]"
                                                    aria-hidden="true"
                                                />
                                                <span className="sr-only"> 새 창에서 열기</span>
                                            </a>
                                            <p className="mt-0.5 text-base leading-relaxed break-keep">{law.content}</p>
                                        </li>
                                    ))}
                                </ul>
                                <p className="mt-4 text-sm leading-relaxed text-art-muted break-keep">
                                    {LAW_CHECKED_DATE}에 시행 중인 조문을 요약한 안내이며 법률 자문이 아닙니다. 실제
                                    적용은 거래 상황에 따라 달라질 수 있습니다.
                                </p>
                            </section>
                        </div>
                        <div className={clsx('shrink-0 px-6 py-4 border-t border-art-ink/12', md('px-10 py-5'))}>
                            {isAgreed ? (
                                <button
                                    className="w-full h-13 rounded-full border border-art-ink/40 text-base font-bold cursor-pointer transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                    type="button"
                                    onClick={() => handleDecide(false)}
                                >
                                    동의 취소하기
                                </button>
                            ) : (
                                <button
                                    className="w-full h-13 rounded-full text-lg font-bold bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer transition duration-300 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-98 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                    type="button"
                                    onClick={() => handleDecide(true)}
                                >
                                    확인했고 동의합니다
                                </button>
                            )}
                        </div>
                    </div>
                </MallDialog>
            )}
        </div>
    );
}
