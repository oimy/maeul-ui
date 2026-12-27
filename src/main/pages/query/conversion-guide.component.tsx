import { lg } from '@css/container';
import clsx from 'clsx';
import { ExternalLink } from 'lucide-react';
import ConversionIllustration from './conversion-illustration.component';
import { SUPPORTED_DATA_TYPES } from './parse-diagram';

const TEMPLATE_URL =
    'https://viewer.diagrams.net/?tags=%7B%7D&lightbox=1&target=blank&highlight=0000ff&edit=_blank&layers=1&nav=1#G1yQu57H8Gm_iUqV0noJzHK-KkIiygMO-j';

const WRITING_RULES = [
    { target: '제목', rule: '스키마.테이블 (예: ploy.apples). 줄을 바꿔 이어 적으면 테이블 설명이 됩니다.' },
    { target: '칸 순서', rule: '키, 이름, 타입, 설명. 설명 칸은 없어도 됩니다.' },
    { target: '키', rule: 'PK, UK1, IDX1, FK. 여러 개면 쉼표로 잇고, 번호가 같은 키는 하나로 묶습니다.' },
    { target: '타입', rule: `${SUPPORTED_DATA_TYPES.join(', ')}. 끝에 ?를 붙이면 NULL을 허용합니다.` },
];

export default function ConversionGuide() {
    return (
        <section
            className={clsx('mt-14 grid gap-10', lg('mt-20 grid-cols-2 gap-16 items-center'))}
            aria-labelledby="conversion-guide-title"
        >
            <ConversionIllustration />
            <div>
                <h2 id="conversion-guide-title" className="text-2xl font-bold break-keep">
                    표는 이렇게 준비해 주세요
                </h2>
                <p className="mt-3 text-base leading-relaxed break-keep">
                    템플릿의 표를 draw.io에서 채운 다음, 표를 선택해 복사하면 됩니다.
                </p>
                <a
                    className="mt-1 min-h-11 inline-flex items-center gap-1.5 text-base font-bold text-[#1f5f80] underline decoration-[#1f5f80]/40 underline-offset-4 hover:decoration-[#1f5f80] focus-visible:outline-3 focus-visible:outline-[#1f6688]"
                    href={TEMPLATE_URL}
                    target="_blank"
                    rel="noreferrer"
                >
                    draw.io 템플릿 열기
                    <ExternalLink className="size-4" aria-hidden="true" />
                    <span className="sr-only">(새 창)</span>
                </a>
                <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-base leading-relaxed">
                    {WRITING_RULES.map(({ target, rule }) => (
                        <div key={target} className="contents">
                            <dt className="font-bold whitespace-nowrap">{target}</dt>
                            <dd className="break-keep wrap-anywhere">{rule}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
