/** 한 번에 움직이는 시간입니다. 이보다 길면 피커나 랙을 건너뛸 수 있습니다. */
export const MAX_STEP_SECONDS = 0.05;
/** 화면이 잠시 멈췄다 돌아와도 한꺼번에 많이 움직이지 않게 합니다. */
const MAX_FRAME_SECONDS = 0.1;
const MAX_REMAINING_SECONDS = 8;

/** 이번 프레임에 움직여야 하는 시간입니다. 설계가 바뀌기를 기다리느라 지난 프레임에 못 쓴 시간도 더합니다. */
export const addFrameSeconds = (remainingSeconds: number, frameSeconds: number, speed: number) =>
    Math.min(MAX_REMAINING_SECONDS, remainingSeconds + Math.min(frameSeconds, MAX_FRAME_SECONDS) * speed);
