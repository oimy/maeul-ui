import clsx from 'clsx';
import { X } from 'lucide-react';
import { type MouseEvent, type ReactNode, type SyntheticEvent, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface MallDialogProps {
    className: string;
    titleId: string;
    closeLabel: string;
    children: ReactNode;
    onClose: () => void;
}

/** 화면에 나타나는 동안 열려 있습니다. 닫을 때는 부모가 이 컴포넌트를 없앱니다. */
export default function MallDialog({ className, titleId, closeLabel, children, onClose }: MallDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // 문서에서 사라지기 전에 닫아야 열기 전에 누른 버튼으로 포커스가 돌아갑니다.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
        event.preventDefault();
        onClose();
    };

    const handleClickBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) onClose();
    };

    return createPortal(
        <dialog
            ref={dialogRef}
            className={clsx(
                'overflow-hidden text-art-ink bg-white scheme-light shadow-[0_24px_60px_rgb(32_48_47/25%)] backdrop:bg-art-ink/45',
                'transition duration-300 starting:open:opacity-0 motion-reduce:transition-none',
                className,
            )}
            aria-labelledby={titleId}
            onCancel={handleCancel}
            onClick={handleClickBackdrop}
        >
            {children}
            <button
                className="absolute top-3 right-3 size-11 flex items-center justify-center rounded-full bg-white/85 cursor-pointer transition-colors hover:bg-[#e9eeed] focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                type="button"
                aria-label={closeLabel}
                onClick={onClose}
            >
                <X className="size-5" aria-hidden="true" />
            </button>
        </dialog>,
        document.body,
    );
}
