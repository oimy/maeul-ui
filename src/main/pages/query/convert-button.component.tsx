import Tooltip from '@components/tooltip';
import { md } from '@css/container';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { parseDiagram } from './parse-diagram';

interface ConvertButtonProps {
    label: string;
    shouldShowClipboardHint: boolean;
    onConvert: () => void;
}

const DEFAULT_HINT = 'draw.io에서 복사한 표를 읽어 옵니다.';
const MAX_HINT_LENGTH = 200;

/** 버튼에 올리기만 해도 권한 창이 뜨지 않도록, 이미 허용된 경우에만 읽습니다. */
const readPermittedClipboardText = async () => {
    try {
        const permission = await navigator.permissions.query({ name: 'clipboard-read' as PermissionName });
        return permission.state === 'granted' ? await navigator.clipboard.readText() : '';
    } catch {
        return '';
    }
};

const describeClipboardText = (clipboardText: string) => {
    if (!clipboardText.trim()) return DEFAULT_HINT;

    const parseResult = parseDiagram(clipboardText);
    if (parseResult.isSuccess) {
        const { schema, name, columns } = parseResult.table;
        return [`${schema}.${name}`, ...columns.map((column) => `· ${column.name}`)].join('\n');
    }
    return clipboardText.length > MAX_HINT_LENGTH ? `${clipboardText.slice(0, MAX_HINT_LENGTH)}…` : clipboardText;
};

export default function ConvertButton({ label, shouldShowClipboardHint, onConvert }: ConvertButtonProps) {
    const shouldReduceMotion = useReducedMotion();
    const [hint, setHint] = useState(DEFAULT_HINT);

    const updateHint = async () => {
        if (shouldShowClipboardHint) setHint(describeClipboardText(await readPermittedClipboardText()));
    };

    const button = (
        <motion.button
            className={clsx(
                'w-full h-15 px-6 rounded-full text-lg font-bold bg-linear-to-r from-[#ffcb94] to-[#a8d8ef] cursor-pointer',
                'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1f6688]',
                md('px-12'),
            )}
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            onPointerEnter={updateHint}
            onFocus={updateHint}
            onClick={onConvert}
        >
            {label}
        </motion.button>
    );

    if (!shouldShowClipboardHint) return <div className="max-md:flex-1">{button}</div>;
    return (
        <Tooltip
            className="max-w-80! text-sm! whitespace-pre-line wrap-anywhere"
            triggerClassName="max-md:flex-1"
            content={hint}
        >
            {button}
        </Tooltip>
    );
}
