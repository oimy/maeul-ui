import { useEffect, useState } from 'react';
import { LAST_MINUTE } from './work-schedule';

const FIRST_MINUTE = 8 * 60;
/** 1배속에서는 실제 1초가 창고의 1분입니다. */
const MINUTE_DURATION_MS = 1000;
/** 빨리 감을 때 화면을 지나치게 자주 고치지 않도록, 이보다 자주 알리지 않고 여러 분을 한꺼번에 넘깁니다. */
const MIN_TICK_DURATION_MS = 60;
/** 빨리감기 버튼을 누를 때마다 다음 배속으로 바뀌고, 끝까지 가면 1배속으로 돌아옵니다. */
const SPEEDS = [1, 1.5, 2, 4, 16, 32, 64];

interface WarehouseClockOptions {
    hasTasks: boolean;
    /** 직접 운전할 때는 조작할 수 있도록 1배속으로 흐르고, 끝나면 고른 배속으로 돌아갑니다. */
    isDriving: boolean;
}

/** 창고 시계입니다. 기다리는 계획이 없으면 시간이 흐르지 않아, 설계하는 동안 하루가 지나 버리지 않습니다. */
export default function useWarehouseClock({ hasTasks, isDriving }: WarehouseClockOptions) {
    const [minute, setMinute] = useState(FIRST_MINUTE);
    const [isRunning, setIsRunning] = useState(true);
    const [chosenSpeed, setChosenSpeed] = useState(SPEEDS[0]);
    const nextSpeed = SPEEDS[(SPEEDS.indexOf(chosenSpeed) + 1) % SPEEDS.length];
    const speed = isDriving ? 1 : chosenSpeed;

    const isTicking = isRunning && hasTasks;
    useEffect(() => {
        if (!isTicking) return;
        const minuteDuration = MINUTE_DURATION_MS / speed;
        const minutesPerTick = Math.ceil(MIN_TICK_DURATION_MS / minuteDuration);
        const timer = setInterval(() => {
            // 다른 탭을 보는 동안에는 지게차와 피커도 움직이지 않으므로 시계도 멈춥니다.
            if (document.hidden) return;
            setMinute((currentMinute) => Math.min(LAST_MINUTE, currentMinute + minutesPerTick));
        }, minuteDuration * minutesPerTick);
        return () => clearInterval(timer);
    }, [isTicking, speed]);

    return {
        minute,
        isRunning,
        speed,
        nextSpeed,
        speedUp: () => setChosenSpeed(nextSpeed),
        toggle: () => setIsRunning((wasRunning) => !wasRunning),
        skipTo: setMinute,
        reset: () => setMinute(FIRST_MINUTE),
    };
}

export type WarehouseClock = ReturnType<typeof useWarehouseClock>;
