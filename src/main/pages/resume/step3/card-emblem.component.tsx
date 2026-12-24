// 같은 그림을 위아래로 조금씩 어긋나게 겹쳐, 종이에 눌러 찍은 자국처럼 보이게 합니다.
const PRESS_LAYERS = [
    { id: 'shade', offsetY: -3, fill: '#c3b6a3' },
    { id: 'highlight', offsetY: 3, fill: '#ffffff' },
    { id: 'surface', offsetY: 0, fill: '#efe6d9' },
];

export default function CardEmblem() {
    return (
        <svg className="w-full h-auto overflow-visible" viewBox="50 36 300 412" aria-hidden="true">
            {PRESS_LAYERS.map((layer) => (
                <g key={layer.id} transform={`translate(0 ${layer.offsetY})`} fill={layer.fill}>
                    <path d="M160 104 L168 50 Q200 38 232 50 L240 104 Q318 108 318 120 Q318 134 200 134 Q82 134 82 120 Q82 108 160 104 Z" />
                    <path d="M138 145 Q200 151 262 145 A66 66 0 0 1 238 216 H162 A66 66 0 0 1 138 145 Z" />
                    <rect x="120" y="227" width="160" height="44" rx="22" />
                    <rect x="102" y="282" width="196" height="44" rx="22" />
                    <rect x="82" y="337" width="236" height="44" rx="22" />
                    <rect x="60" y="392" width="280" height="48" rx="24" />
                </g>
            ))}
        </svg>
    );
}
