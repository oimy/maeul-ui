import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { DOOR_WIDTHS, formatMeters, RACK_DEPTH, RACK_WIDTHS, type WarehouseSize } from './warehouse';

gsap.registerPlugin(useGSAP);

type Point = [x: number, y: number, z: number];

const VIEW_WIDTH = 520;
const VIEW_HEIGHT = 400;
const DRAWING_WIDTH = 420;
const DRAWING_HEIGHT = 300;
const AXIS_X = Math.cos(Math.PI / 6);
const SKETCH_RACK_HEIGHT = 450;

/** 입력한 크기의 비율을 바로 보여 주는 창고 스케치입니다. */
export default function WarehouseSketch({ size }: { size: WarehouseSize }) {
    const sketchRef = useRef<SVGSVGElement>(null);
    const { width, depth, height } = size;
    const scale = Math.min(DRAWING_WIDTH / ((width + depth) * AXIS_X), DRAWING_HEIGHT / ((width + depth) / 2 + height));
    const originX = VIEW_WIDTH / 2 - ((width - depth) * AXIS_X * scale) / 2;
    const originY = VIEW_HEIGHT / 2 - (((width + depth) / 2 - height) * scale) / 2;

    const project = ([x, y, z]: Point) => [originX + (x - z) * AXIS_X * scale, originY + ((x + z) / 2 - y) * scale];
    const toPoints = (points: Point[]) =>
        points
            .map((point) =>
                project(point)
                    .map((coordinate) => coordinate.toFixed(1))
                    .join(','),
            )
            .join(' ');

    const rackWidth = RACK_WIDTHS[2];
    const rackHeight = Math.min(SKETCH_RACK_HEIGHT, height * 0.7);
    const rackCount = Math.floor(width / rackWidth);
    const entranceLeft = (width - DOOR_WIDTHS.forklift) / 2;
    const [widthLabelX, widthLabelY] = project([width / 2, 0, depth]);
    const [depthLabelX, depthLabelY] = project([width, 0, depth / 2]);
    const [heightLabelX, heightLabelY] = project([0, height / 2, depth]);

    useGSAP(
        () => {
            const media = gsap.matchMedia();
            media.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.from('[data-sketch-shell]', { opacity: 0, duration: 0.6, ease: 'power1.out' });
                gsap.from('[data-sketch-rack]', {
                    y: -36,
                    opacity: 0,
                    duration: 0.5,
                    stagger: { amount: 0.7 },
                    delay: 0.3,
                    ease: 'bounce.out',
                });
            });
        },
        { scope: sketchRef },
    );

    return (
        <svg
            ref={sketchRef}
            className="w-full h-auto"
            viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
            role="img"
            aria-label={`가로 ${formatMeters(width)}, 세로 ${formatMeters(depth)}, 높이 ${formatMeters(height)} 창고 스케치`}
        >
            <g data-sketch-shell strokeLinejoin="round" stroke="#7d95b1" strokeWidth={1.5}>
                <polygon
                    fill="#ffffff"
                    points={toPoints([
                        [0, 0, 0],
                        [width, 0, 0],
                        [width, 0, depth],
                        [0, 0, depth],
                    ])}
                />
                <polygon
                    fill="#dce7f4"
                    points={toPoints([
                        [0, 0, 0],
                        [width, 0, 0],
                        [width, height, 0],
                        [0, height, 0],
                    ])}
                />
                <polygon
                    fill="#cbdbed"
                    points={toPoints([
                        [0, 0, 0],
                        [0, 0, depth],
                        [0, height, depth],
                        [0, height, 0],
                    ])}
                />
                <polygon
                    fill="#a8dcc8"
                    stroke="none"
                    points={toPoints([
                        [entranceLeft, 0, depth * 0.82],
                        [entranceLeft + DOOR_WIDTHS.forklift, 0, depth * 0.82],
                        [entranceLeft + DOOR_WIDTHS.forklift, 0, depth],
                        [entranceLeft, 0, depth],
                    ])}
                />
            </g>
            {Array.from({ length: rackCount }, (_, rackIndex) => {
                const left = rackIndex * rackWidth;
                const right = left + rackWidth * 0.94;
                return (
                    <g key={rackIndex} data-sketch-rack strokeLinejoin="round" stroke="#4f74a8" strokeWidth={1}>
                        <polygon
                            fill="#f6b88c"
                            points={toPoints([
                                [left, 0, RACK_DEPTH],
                                [right, 0, RACK_DEPTH],
                                [right, rackHeight, RACK_DEPTH],
                                [left, rackHeight, RACK_DEPTH],
                            ])}
                        />
                        <polygon
                            fill="#e79f70"
                            points={toPoints([
                                [right, 0, 0],
                                [right, 0, RACK_DEPTH],
                                [right, rackHeight, RACK_DEPTH],
                                [right, rackHeight, 0],
                            ])}
                        />
                        <polygon
                            fill="#fcd9bd"
                            points={toPoints([
                                [left, rackHeight, 0],
                                [right, rackHeight, 0],
                                [right, rackHeight, RACK_DEPTH],
                                [left, rackHeight, RACK_DEPTH],
                            ])}
                        />
                    </g>
                );
            })}
            <g fill="#1f2d3d" fontSize={18} fontWeight={700}>
                <text x={widthLabelX - 12} y={widthLabelY + 26} textAnchor="end">
                    {formatMeters(width)}
                </text>
                <text x={depthLabelX + 12} y={depthLabelY + 26}>
                    {formatMeters(depth)}
                </text>
                <text x={heightLabelX - 10} y={heightLabelY + 6} textAnchor="end">
                    {formatMeters(height)}
                </text>
            </g>
        </svg>
    );
}
