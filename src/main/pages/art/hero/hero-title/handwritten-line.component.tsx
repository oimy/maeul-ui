import { useId } from 'react';
import HandwrittenJamos from '../../handwriting/handwritten-jamos.component';
import { getPositionedJamos, getTextWidth } from '../../handwriting/handwritten-letters';
import { STROKE_LENGTH } from '../../handwriting/write-letters';

// 손으로 그어 위아래로 휘고 굵기가 달라지는 붓 자국의 외곽선입니다. 너비는 8000, 세로 좌표는 글자와 같습니다.
const BRUSH_COVER_OUTLINE =
    'M3724 -74l-453 35l-114 4l-339 1l-114 3l-113 6l-340 37l-226 19l-453 10l-453 25l-113 1l-114-3l-453-35l-113 9l-113 49l0 7l61-11l-86 37l0 8l80-14l-93 40l0 7l60-10l-92 37l0 7l89-14l-85 32l0 8l48-7l-63 23l0 6l63-6l-90 30l0 7l104-6l-63 21l0 8l80-4l-66 20l0 5l-101 26l0 8l111 3l57-10l-83 22l0 6l16 0l-98 20l0 7l63 1l-74 16l0 8l114 6l14-1l-24 5l0 6l26 0l-110 22l0 8l83 6l-54 11l0 7l72 5l-56 12l0 8l53 4l-59 10l0 8l102 10l-67 10l0 6l44 4l-71 10l0 7l30 4l-85 11l0 7l102 14l-74 8l0 7l75 10l-37 3l0 7l70 9l-101 8l0 6l58 10l-69 5l0 8l102 18l-40 2l0 8l99 21l-76 2l0 7l27 5l-112 4l0 6l79 17l-32 1l0 7l48 11l-92 2l0 7l55 14l-60 0l0 7l114 31l35 5l-70-2l0 7l60 17l-102-6l0 7l55 15l-67-5l0 7l114 34l62 10l-99-8l0 6l48 15l-83-7l0 7l77 27l-90-8l0 8l100 35l-14-1l0 6l88 26l-99-11l0 7l79 26l-99-11l0 7l89 32l-55-5l0 7l77 28l-82-10l0 6l102 38l-43-3l0 7l63 20l-131-21l0 6l104 44l-18-1l0 8l67 20l-90-10l0 6l110 39l110 1l111-4l110-8l110-12l331-47l110-11l111-8l441-18l331-29l220-11l110 0l331 10l111 0l441-15l110 0l221 11l110-4l111 20l111 5l556 0l444 25l112 2l111-2l333-17l111-3l111 1l445 16l445-3l333 18l111 0l111-7l111-13l112-31l0-6l-53 2l80-24l0-8l-91 2l86-24l0-7l-65 1l77-22l0-7l-108 2l0-7l-89 0l52-12l84 1l53-5l-23 6l0 7l79-2l80-22l0-6l-54 1l73-21l0-7l-118 2l25-6l0-7l-89 2l29-4l111-28l0-7l-51 1l54-13l0-7l-40 1l98-25l0-7l-110-1l48-13l0-7l-35-1l100-22l0-6l-77 1l86-20l0-7l-20 1l84-18l0-6l-113-2l-49 6l40-10l0-7l-20 0l122-29l0-7l-29-1l56-13l0-8l-26-1l36-5l85-18l0-7l-85-5l-25 2l0-7l-87-2l62-13l0-7l-74-2l68-17l0-7l-51-3l33-8l0-7l-104-2l53-11l0-7l58-6l117-22l0-7l-117-3l-20 2l0-7l-45-2l107-23l0-7l-22-1l118-22l0-7l-28-2l51-9l0-6l-97-5l77-16l0-7l-11-1l61-13l0-8l-93-8l33-7l0-7l-33-3l78-15l0-8l-66-5l41-8l0-6l-73-4l51-11l0-8l-64-4l73-13l0-7l-9-1l92-15l0-6l-80-6l79-16l0-7l-112-9l-49 3l0-3l-38-3l73-15l0-8l-70-6l47-10l57 4l61-13l0-8l-61-5l-57 13l-49-3l53-11l0-7l-62-3l15-3l0-7l-65-4l22-5l0-7l-33-2l68-15l0-7l-55-2l85-19l0-8l-76-3l13-3l0-7l-104-8l-139 4l-100 14l-108-13l-227 8l-226 14l-114 2l-113-4l-113-11l-113-17l-340-62l-114-17l-453-55l-340-47l-113-11l-113-5l-114 1l-453 24l-340 3l-113 15zM3708 1129l63-5l104 21l-69 3zM3237 1090l32-1l-15 2zM4217 1084l40 5l-82 1zM4150 1069l60 0l59 0l-52 8zM5788 1078l0-6l-32-4l65 1l-33 3l0 6l54 8l-98-2zM4761 1038l-109-3l52-6zM4656 1015l85 1l15 0l-52 6zM4091 1006l-75-2l36-4zM4026 988l47 1l14 0l-35 3zM4853 971l106 15l309 14l-516-18zM4828 960l21 1l30 0l-26 3zM5854 979l84 12l-161-6zM4274 929l-173-1l83-11zM4171 908l28 0l-15 2zM5453 913l0-8l-44-8l103 6l-39 3l0 8l64 11l-169-6zM4234 871l-149 1l72-9zM4119 852l43-1l36 0l-41 5zM6263 905l114 18l62 2l-28 3l0 6l44 6l-98-4l40-3l0-6l-113-16l-60-3zM6191 886l85 3l76 3l-89 6zM4542 814l-158 2l-25 0l103-11zM4393 791l45 0l96 0l-72 7zM6551 865l23 3l-45-1zM6050 822l31-2l25 5zM6041 805l37 2l45 3l-42 3zM6413 812l37 6l-75-3zM4201 705l-67 1l33-5zM4080 684l134-1l37-1l-84 12zM5259 689l0-7l-71-12l138 9l-56 4l0 6l15 3l-44-2zM3750 669l-42-5l93-2zM2987 662l-41 1l22-3zM2911 647l49 0l59 1l-51 6zM4085 619l0-8l-42-4l79-2l-37 6l0 8l24 3l-47 1zM5672 635l45 10l-86-8zM6400 655l19 1l88 5l-50 4zM6257 641l-136-10l-14-1l79-2zM6137 612l72 5l35 2l-58 2zM3851 522l-124 2l-53 1l83-12zM5573 522l72 16l-154-13zM3786 467l-47 1l21-4zM3662 447l157-6l44-1l-103 17zM4852 406l69 2l123 7l-99 5zM5701 461l41 10l-94-9zM5674 445l17 2l40 4l-30 1zM3932 381l-103 4l53-9zM5550 392l0-8l-37-9l85 9l-38 1l0 8l12 3l-39-4zM3870 329l-112 20l-28-2l26-1l112-20l25 2zM3756 307l-56 2l61-9l111 9l60-3l-64 12zM3728 291l66-2l-33 5zM4630 249l63 10l-127-1zM4552 231l142 0l113-10l69 11l-135-5l-111 14zM4807 214l-121-16l74-7l108 19zM4723 179l74 2l11 1l-48 3zM5573 232l0-6l5 0l0 7l84 22l-179-21zM6409 308l28 5l-53-3zM6071 242l34 5l-14 0zM4304 79l19-1l35-2l-27 5zM5116 74l41 9l-84-8zM4894 35l34-2l33 7zM4897 18l31 2l37 3l-37 1zM5372 52l49 12l-93-11zM5329 35l5 1l78 9l-40 1zM4174 -4l45-6l41 4zM4118 -28l24-3l99 10l-22 4zM4091 -45l86 0l5 0l-40 6zM3893 -52l-110 3l54-9zM1735 638l138-11l-70 14zM2912 567l143-2l113-14l91 10l-165 0l-112 14zM3143 542l55-1l-30 4zM1717 585l78-14l68 4l-46 3zM1726 554l95 6l-26 4l-94-5zM1772 537l-46 9l-43-2zM2753 448l108-1l-50 6zM3064 435l-33 1l-74 2l58-9zM2991 418l53-1l-29 4zM1852 418l38 2l-74 5zM2504 320l43-7l44 5l-69 2zM2498 300l94-2l-45 7zM1862 323l33-6l35 2l-64 4zM1836 306l108-6l-49 9zM1575 317l81-13l66 4l-52 3zM3616 206l-70 4l38-7zM3552 191l71-4l-39 7zM2971 180l18 2l-38 1zM2926 166l85-2l-40 7zM1657 171l111-3l-49 9zM2473 101l-25 4l-18-1zM1980 102l39 3l-90 16l-43-4zM1956 93l47-2l-23 4zM3141 849l-83-2l-86-2l86-8zM3029 825l66 1l-37 4zM2129 826l28-4l23 2l-25 1zM2109 812l98-4l-50 8zM2701 792l-83 0l-15 1l50-7zM2596 772l115-1l4 0l-62 8zM2577 723l64-1l-31 5zM2134 729l21-4l22 2l-26 1zM2178 714l-23 4l-27-2zM3832 684l-112 1l-40 0l70-10zM2164 963l-112-6l11-2l109 6l-8 2l0 6l90 6l-176 9l86-15zM2010 945l99-5l-46 8zM3486 1050l-56 0l-69 1l59-8zM3446 1033l-26 3l-25-2zM2963 1028l56-6l52 7l-92-1zM3064 1009l-45 6l-49-8zM4051 820l-267 3l428-5zM4011 876l-80 11l-68-9l78-1zM7202 276l60-2l0 6l7 1l-78 3l11-1zM7259 229l-73-6l70-11l0-6l49-1l0 6l63 7l-49 9l0 6l-60 2zM6271 208l50 0l45 10l-9 0zM6279 188l74 10l-32 1zM6734 194l48 0l-11 2l0 5l-24 1l0-6zM7229 161l-27-3l67-1l-28 4l0 7l23 3l-62 1l27-4zM6175 110l0-7l-54-17l103 19l-48-2l0 8l7 2l-16-3zM6663 360l28 0l75 11l-156-2l-112 10l0 6l-5 0l0-6l-63-11l121 5l112-11zM6879 624l4 0l0 5l65 8l-146 0l77-8zM7279 582l-114-5l-52 3l42-8l0-8l-28-2l59-2l-19 4l0 7l67 5l101-4l-35 8l0 8l22 1l-64 5l21-4zM7112 532l38-7l0-5l27-2l0 5l43 3zM7347 477l69-5l24-2l-49 13l0-3zM6919 488l19-3l0-7l64-2l0 7l25 3zM5889 408l30 0l0-8l-60-15l140 16l-58 2l0 7l26 7zM7064 428l43-2l-14 2l0 6l-14 1l-2-6zM6973 795l-54-6l126-3l-45 9l0 7l5 0l-40 1l8-1zM6788 748l49 6l-94-2zM7131 713l25-3l0 6l19 1l-61 5l17-4zM6893 1177l43-3l0-8l-38-7l114 2l-57 6l0 8l45 8zM7297 1134l66 2l-141 14zM7270 1125l60-6l-32 7zM7074 1127l29-5l0-7l-15-1l34-2l-15 3l0 7l26 2zM7387 1041l-24 6l-22-1zM7485 918l-151 19l33-9l0-7l-38 0l144-18l-29 8l0 7zM5749 1031l32-3l0-7l-37-5l84 3l-24 2l0 7l28 4zM7775 173l65-15l0-7l-65-2l-65 15l0 7zM7784 616l59-12l0-7l-59-4l-59 13l0 6z';
const BRUSH_COVER_WIDTH = 8000;
const BRUSH_COVER_MARGIN = 1000;
// 위에 놓이는 흰 글씨가 읽히도록, 글자 색보다 진한 색을 씁니다.
const BRUSH_COVER_COLORS = ['#c9472b', '#d13d6c', '#8a4cc0', '#2f6cbf', '#1f7f86'];

// 붓털 묶음이 조금씩 어긋나 나아가도록 붓 자국을 가로 띠로 나눠 드러냅니다.
const SWEEP_BAND_TOPS = Array.from({ length: 48 }, (_, bandIndex) => -110 + bandIndex * 29);
// 작은 화면에서 띠 사이가 가는 줄로 비치지 않도록 넉넉히 겹칩니다.
const SWEEP_BAND_HEIGHT = 80;

const LINE_TOP = 47;
const LINE_HEIGHT = 1200;

interface HandwrittenLineProps {
    className: string;
    text: string;
    jamoColors: string[];
}

export default function HandwrittenLine({ className, text, jamoColors }: HandwrittenLineProps) {
    const lineId = useId();
    const jamos = getPositionedJamos(text);
    const lineWidth = getTextWidth(text);
    const coverLeft = -BRUSH_COVER_MARGIN;
    const coverWidth = lineWidth + BRUSH_COVER_MARGIN * 2;

    return (
        <svg
            className={className}
            viewBox={`0 ${LINE_TOP} ${lineWidth} ${LINE_HEIGHT}`}
            fill="none"
            overflow="visible"
            aria-hidden="true"
        >
            <HandwrittenJamos text={text} jamoColors={jamoColors} />

            <linearGradient id={`${lineId}-cover-colors`}>
                {BRUSH_COVER_COLORS.map((color, colorIndex) => (
                    <stop key={color} offset={colorIndex / (BRUSH_COVER_COLORS.length - 1)} stopColor={color} />
                ))}
            </linearGradient>
            <mask
                id={`${lineId}-sweep`}
                maskUnits="userSpaceOnUse"
                x={coverLeft}
                y={-150}
                width={coverWidth}
                height={1500}
            >
                <g data-brush-sweep>
                    {SWEEP_BAND_TOPS.map((bandTop) => (
                        <path
                            key={bandTop}
                            d={`M${coverLeft} ${bandTop + SWEEP_BAND_HEIGHT / 2}h${coverWidth}`}
                            pathLength={STROKE_LENGTH}
                            strokeDasharray={`${STROKE_LENGTH} ${STROKE_LENGTH * 2}`}
                            stroke="white"
                            strokeWidth={SWEEP_BAND_HEIGHT}
                        />
                    ))}
                </g>
            </mask>
            <g mask={`url(#${lineId}-sweep)`}>
                <path
                    d={BRUSH_COVER_OUTLINE}
                    transform={`translate(${coverLeft} 0) scale(${coverWidth / BRUSH_COVER_WIDTH} 1)`}
                    fill={`url(#${lineId}-cover-colors)`}
                />
                {jamos.map((jamo, jamoIndex) => (
                    <path
                        key={`${lineId}-${jamoIndex}`}
                        d={jamo.outline}
                        transform={`translate(${jamo.left} 0)`}
                        fill="white"
                    />
                ))}
            </g>
        </svg>
    );
}
