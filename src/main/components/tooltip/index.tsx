import clsx from 'clsx';
import {
    useCallback,
    useEffect,
    useId,
    useLayoutEffect,
    useRef,
    useState,
    type ReactNode,
    type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

interface TooltipPosition {
    top: number;
    left: number;
}

interface TooltipProps {
    children?: ReactNode;
    content: ReactNode;
    id?: string;
    className?: string;
    triggerClassName?: string;
    targetRef?: RefObject<HTMLElement | null>;
}

export default function Tooltip({ children, content, id, className, triggerClassName, targetRef }: TooltipProps) {
    const generatedId = useId();
    const tooltipId = id ?? generatedId;
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState<TooltipPosition | null>(null);
    const triggerRef = useRef<HTMLSpanElement | null>(null);
    const tooltipRef = useRef<HTMLSpanElement | null>(null);
    const lastPointerRef = useRef<{ clientX: number; clientY: number } | null>(null);

    const updatePosition = useCallback((pointer?: { clientX: number; clientY: number }) => {
        if (pointer) {
            lastPointerRef.current = pointer;
        }

        const pointerPosition = pointer ?? lastPointerRef.current;
        if (pointerPosition) {
            setPosition({
                left: pointerPosition.clientX + 14,
                top: pointerPosition.clientY + 14,
            });
            return;
        }

        const trigger = targetRef?.current ?? triggerRef.current;
        if (trigger) {
            const triggerBounds = trigger.getBoundingClientRect();
            const left = triggerBounds.left + 5;
            const top = triggerBounds.bottom + 5;

            setPosition({ top, left });
        }
    }, [targetRef]);

    const openTooltip = useCallback((pointer?: { clientX: number; clientY: number }) => {
        setIsOpen(true);
        updatePosition(pointer);
    }, [updatePosition]);

    const closeTooltip = useCallback(() => {
        lastPointerRef.current = null;
        setIsOpen(false);
    }, []);

    const openTooltipForFocus = useCallback(() => {
        openTooltip();
    }, [openTooltip]);

    useLayoutEffect(() => {
        if (!isOpen || !position || !tooltipRef.current) return;

        const tooltipBounds = tooltipRef.current.getBoundingClientRect();
        const viewportPadding = 8;
        const left = Math.max(
            viewportPadding,
            Math.min(window.innerWidth - tooltipBounds.width - viewportPadding, position.left),
        );
        const top = Math.max(
            viewportPadding,
            Math.min(window.innerHeight - tooltipBounds.height - viewportPadding, position.top),
        );

        if (left !== position.left || top !== position.top) {
            setPosition({ left, top });
        }
    }, [isOpen, position]);

    useEffect(() => {
        const target = targetRef?.current;
        if (!target) return;

        const handlePointerEnter = (event: PointerEvent) => openTooltip(event);
        const handlePointerMove = (event: PointerEvent) => updatePosition(event);

        target.addEventListener('pointerenter', handlePointerEnter);
        target.addEventListener('pointermove', handlePointerMove);
        target.addEventListener('pointerleave', closeTooltip);

        return () => {
            target.removeEventListener('pointerenter', handlePointerEnter);
            target.removeEventListener('pointermove', handlePointerMove);
            target.removeEventListener('pointerleave', closeTooltip);
        };
    }, [closeTooltip, openTooltip, targetRef, updatePosition]);

    useEffect(() => {
        if (!isOpen) return;
        const repositionTooltip = () => updatePosition();
        window.addEventListener('resize', repositionTooltip);
        window.addEventListener('scroll', repositionTooltip, true);
        return () => {
            window.removeEventListener('resize', repositionTooltip);
            window.removeEventListener('scroll', repositionTooltip, true);
        };
    }, [isOpen, updatePosition]);

    return (
        <>
            <span
                ref={triggerRef}
                className={clsx(targetRef ? 'contents' : 'inline-flex', triggerClassName)}
                aria-describedby={isOpen ? tooltipId : undefined}
                onPointerEnter={targetRef ? undefined : openTooltip}
                onPointerMove={targetRef ? undefined : updatePosition}
                onMouseLeave={targetRef ? undefined : closeTooltip}
                onFocusCapture={targetRef ? undefined : openTooltipForFocus}
                onBlurCapture={targetRef ? undefined : closeTooltip}
            >
                {children}
            </span>
            {isOpen &&
                position &&
                createPortal(
                    <span
                        ref={tooltipRef}
                        className={clsx(
                            'pointer-events-none fixed z-100 w-max max-w-[calc(100vw-16px)] rounded-lg bg-[#26364d] px-3 py-2 text-xs leading-relaxed text-white shadow-lg',
                            className,
                        )}
                        id={tooltipId}
                        role="tooltip"
                        style={position}
                    >
                        {content}
                    </span>,
                    document.body,
                )}
        </>
    );
}
