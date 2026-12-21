import type { RefObject } from 'react';
import { useEffect, useState } from 'react';

interface MagnifierLensProps {
    targetRef: RefObject<HTMLElement | null>;
    imageUrl: string;
    zoom: number;
    lensSize?: number;
}

interface LensPosition {
    x: number;
    y: number;
    backgroundPositionX: number;
    backgroundPositionY: number;
}

export default function MagnifierLens({
    targetRef,
    imageUrl,
    zoom,
    lensSize = 156,
}: MagnifierLensProps) {
    const [position, setPosition] = useState<LensPosition | null>(null);

    useEffect(() => {
        const target = targetRef.current;
        if (!target) {
            return;
        }

        const hideLens = () => {
            setPosition(null);
        };

        const moveLens = (event: PointerEvent) => {
            const bounds = target.getBoundingClientRect();
            const cursorX = event.clientX - bounds.left;
            const cursorY = event.clientY - bounds.top;
            const radius = lensSize / 2;
            const x = Math.max(radius, Math.min(bounds.width - radius, cursorX));
            const y = Math.max(radius, Math.min(bounds.height - radius, cursorY));

            setPosition({
                x,
                y,
                backgroundPositionX: (cursorX / bounds.width) * 100,
                backgroundPositionY: (cursorY / bounds.height) * 100,
            });
        };

        target.addEventListener('pointermove', moveLens);
        target.addEventListener('pointerleave', hideLens);

        return () => {
            target.removeEventListener('pointermove', moveLens);
            target.removeEventListener('pointerleave', hideLens);
        };
    }, [lensSize, targetRef]);

    if (!position) {
        return null;
    }

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 rounded-full border-[3px] border-white/85 bg-no-repeat shadow-[0_12px_32px_rgba(35,40,32,.28)]"
            style={{
                width: lensSize,
                height: lensSize,
                left: position.x,
                top: position.y,
                transform: 'translate(-50%, -50%)',
                backgroundImage: `url("${imageUrl}")`,
                backgroundSize: `${zoom * 100}% ${zoom * 100}%`,
                backgroundPosition: `${position.backgroundPositionX}% ${position.backgroundPositionY}%`,
            }}
        />
    );
}
