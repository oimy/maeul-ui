import paperImage from '@assets/backgrounds/pexels-gabby-k-7794361.jpg';
import { md } from '@css/container';
import clsx from 'clsx';
import { motion } from 'motion/react';
import { useLayoutEffect, useRef } from 'react';
import StackingDoll from './stacking-doll.component';

export default function ToyIntro({ onFinish }: { onFinish: () => void }) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        // 모달로 띄우면 상단 메뉴까지 가려져 장난감만 보이고, 뒤쪽 페이지로 포커스가 넘어가지 않습니다.
        dialog.showModal();
        dialog.focus();
        const { style } = document.documentElement;
        const previousOverflow = style.overflow;
        style.overflow = 'hidden';

        return () => {
            style.overflow = previousOverflow;
            dialog.close();
        };
    }, []);

    return (
        <motion.dialog
            ref={dialogRef}
            className={clsx(
                'w-full max-w-none h-dvh max-h-none m-0 fixed inset-0 grid place-items-center',
                'bg-[#e9e9ee] bg-cover bg-center',
                'overflow-hidden outline-none backdrop:bg-transparent',
            )}
            style={{ backgroundImage: `url(${paperImage})` }}
            tabIndex={-1}
            aria-label="장난감 등장 장면"
            variants={{ leaving: { opacity: 0, transition: { delay: 0.3, duration: 0.5, ease: 'easeOut' } } }}
            exit="leaving"
            onCancel={(event) => {
                event.preventDefault();
                onFinish();
            }}
        >
            <motion.div
                className={clsx('w-56', md('w-72'))}
                variants={{
                    leaving: {
                        scale: [1, 1.12, 0.3],
                        rotate: [0, -6, 14],
                        opacity: [1, 1, 0],
                        transition: { duration: 0.6, times: [0, 0.35, 1], ease: 'easeInOut' },
                    },
                }}
                inert
            >
                <StackingDoll onAssembled={onFinish} />
            </motion.div>
            <button
                className={clsx(
                    'absolute inset-0',
                    'cursor-pointer',
                    'focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-[#2b3350]',
                )}
                type="button"
                aria-label="등장 장면 건너뛰기"
                onClick={onFinish}
            />
        </motion.dialog>
    );
}
