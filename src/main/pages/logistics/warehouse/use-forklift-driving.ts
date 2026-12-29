import { useEffect, useEffectEvent, useState } from 'react';
import type { DriveDirection } from './drive-forklift';

const DIRECTIONS_BY_KEY: Partial<Record<string, DriveDirection>> = {
    ArrowUp: 'forward',
    ArrowDown: 'backward',
    ArrowLeft: 'left',
    ArrowRight: 'right',
};
// 한글 입력 상태에서도 쓸 수 있게 글자가 아닌 키 위치로 확인합니다.
const FORK_STEPS_BY_KEY_CODE: Partial<Record<string, number>> = { KeyA: -1, KeyZ: 1 };
const FORK_LEVEL_KEY_PATTERN = /^[1-9]$/;
const ARROW_KEY_CONTROL_SELECTOR = 'input, textarea, select';

/** 랙이나 문을 놓는 중이 아니면, 방향키를 누르는 것만으로 운전을 시작합니다. */
interface ForkliftDrivingOptions {
    canDrive: boolean;
    isDriving: boolean;
    forkLevel: number;
    onStart: () => void;
    onWork: () => void;
    onChangeForkLevel: (forkLevel: number) => void;
}

export default function useForkliftDriving({
    canDrive,
    isDriving,
    forkLevel,
    onStart,
    onWork,
    onChangeForkLevel,
}: ForkliftDrivingOptions) {
    const [pressedDirections, setPressedDirections] = useState<DriveDirection[]>([]);

    const pressDirection = (direction: DriveDirection) => {
        setPressedDirections((directions) =>
            directions.includes(direction) ? directions : [...directions, direction],
        );
    };
    const releaseDirection = (direction: DriveDirection) => {
        setPressedDirections((directions) => directions.filter((pressedDirection) => pressedDirection !== direction));
    };

    const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
        if (!canDrive || event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.target instanceof Element && event.target.closest(ARROW_KEY_CONTROL_SELECTOR)) return;
        // 키보드로 버튼에 포커스를 옮겼을 때의 스페이스는 그 버튼을 누르는 것입니다.
        const isOnButton = event.target instanceof Element && event.target.closest('button');
        const isWorkKey = isDriving && event.key === ' ' && !isOnButton;
        if (isWorkKey) event.preventDefault();
        if (isDriving && !event.repeat) {
            if (FORK_LEVEL_KEY_PATTERN.test(event.key)) onChangeForkLevel(Number(event.key) - 1);
            const forkStep = FORK_STEPS_BY_KEY_CODE[event.code];
            if (forkStep) onChangeForkLevel(forkLevel + forkStep);
            if (isWorkKey) onWork();
        }

        const direction = DIRECTIONS_BY_KEY[event.key];
        if (!direction) return;
        event.preventDefault();
        if (event.repeat) return;
        onStart();
        pressDirection(direction);
    });

    useEffect(() => {
        const listenKeyDown = (event: KeyboardEvent) => handleKeyDown(event);
        const listenKeyUp = (event: KeyboardEvent) => {
            const direction = DIRECTIONS_BY_KEY[event.key];
            if (direction) releaseDirection(direction);
        };
        // 창을 벗어나면 키를 떼는 이벤트가 오지 않아, 지게차가 계속 달리지 않게 멈춥니다.
        const stop = () => setPressedDirections([]);
        window.addEventListener('keydown', listenKeyDown);
        window.addEventListener('keyup', listenKeyUp);
        window.addEventListener('blur', stop);
        return () => {
            window.removeEventListener('keydown', listenKeyDown);
            window.removeEventListener('keyup', listenKeyUp);
            window.removeEventListener('blur', stop);
        };
    }, []);

    return { pressedDirections, pressDirection, releaseDirection };
}
