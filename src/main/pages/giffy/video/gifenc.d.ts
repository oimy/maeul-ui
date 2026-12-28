declare module 'gifenc' {
    export type Palette = number[][];

    interface FrameOptions {
        palette: Palette;
        /** 밀리초 단위이며, GIF에는 10ms 단위로 반올림해 기록됩니다. */
        delay?: number;
        transparent?: boolean;
        transparentIndex?: number;
        dispose?: number;
        /** 자동 모드를 껐을 때, true이면 파일 머리말과 공용 팔레트를 함께 씁니다. */
        first?: boolean;
    }

    export function GIFEncoder(options?: { auto?: boolean }): {
        writeFrame(colorIndexes: Uint8Array, width: number, height: number, options: FrameOptions): void;
        reset(): void;
        bytes(): Uint8Array<ArrayBuffer>;
    };
    export function quantize(rgba: Uint8Array, maxColors: number, options?: { format: 'rgb565' | 'rgb444' }): Palette;
    export function applyPalette(rgba: Uint8Array, palette: Palette): Uint8Array;
}
