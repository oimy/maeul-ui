import clsx from 'clsx';
import { HeartHandshake, X } from 'lucide-react';
import { type KeyboardEvent, type MouseEvent, useRef } from 'react';
import { createPortal } from 'react-dom';
import SupportForm from './support-form.component';

export default function SupportRequest() {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const closeDialog = () => dialogRef.current?.close();

    const handleClickBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) closeDialog();
    };

    // 신청서를 쓰는 동안 방향키나 스페이스로 뒤쪽 장면이 넘어가지 않게 합니다.
    const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => event.stopPropagation();

    return (
        <>
            <button
                className={clsx(
                    'shrink-0 px-6 py-3 flex items-center gap-2 rounded-full',
                    'text-base font-bold text-art-ink bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer',
                    'transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:translate-y-0 active:scale-97 motion-reduce:transition-none',
                    'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white',
                )}
                type="button"
                aria-haspopup="dialog"
                onClick={() => dialogRef.current?.showModal()}
            >
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                지원 신청하기
            </button>
            {createPortal(
                <dialog
                    ref={dialogRef}
                    className={clsx(
                        'm-auto w-[calc(100%-2rem)] max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-3xl',
                        'text-art-ink bg-white scheme-light shadow-[0_24px_60px_rgb(32_48_47/25%)] backdrop:bg-art-ink/40',
                        'transition duration-300 starting:open:opacity-0 starting:open:translate-y-6 motion-reduce:transition-none',
                    )}
                    aria-labelledby="support-request-title"
                    onClick={handleClickBackdrop}
                    onKeyDown={handleKeyDown}
                >
                    <div className="p-6 sm:p-9">
                        <div className="flex items-start justify-between gap-4">
                            <h2
                                id="support-request-title"
                                className="font-['Nanum_Myeongjo',serif] text-2xl font-extrabold leading-snug"
                            >
                                지원 신청서
                            </h2>
                            <button
                                className="-mt-1 -mr-2 p-2 rounded-full cursor-pointer transition-colors hover:bg-art-ink/8 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                                type="button"
                                aria-label="신청서 닫기"
                                onClick={closeDialog}
                            >
                                <X className="w-5 h-5" aria-hidden="true" />
                            </button>
                        </div>
                        <SupportForm />
                    </div>
                </dialog>,
                document.body,
            )}
        </>
    );
}
