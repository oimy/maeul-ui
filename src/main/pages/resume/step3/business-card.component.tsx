import { lg, max_md, md } from '@css/container';
import clsx from 'clsx';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import CardEmblem from './card-emblem.component';
import ImprovementMarker from './improvement-marker.component';

const CAREERS = [
    {
        company: '길동토이랩',
        role: '수석 장난감 개발자',
        period: '2020.03 – 현재',
        achievements: [
            '균형 쌓기 블록 ‘기우뚱 조약돌’과 연결 블록 ‘딸깍딸깍 무지개탑’ 기획 및 개발 총괄',
            '아동 관찰 결과를 설계에 반영하는 시제품 검증 절차 수립',
        ],
    },
    {
        company: '활빈완구',
        role: '제품 개발 선임',
        period: '2016.01 – 2020.02',
        achievements: [
            '‘차곡차곡 모양탑’과 ‘알록달록 붕붕이’의 구조 설계 및 양산 준비 담당',
            '소재와 부품 크기, 모서리 마감에 대한 안전 검토 기준 정리',
        ],
    },
    {
        company: '율도디자인',
        role: '완구 디자이너',
        period: '2012.03 – 2015.12',
        achievements: ['‘콕콕 그림 친구들’의 그림판과 핀 디자인', '‘빙글방울 바람놀이’ 제품 콘셉트 및 색상 설계'],
    },
];

const SKILLS = [
    { name: '놀이 설계', description: '연령별 발달 단계에 맞춘 놀이 방식과 난이도 설계' },
    { name: '제품 디자인', description: '형태와 색상, 손에 쥐는 크기를 고려한 완구 디자인' },
    { name: '시제품 제작', description: '3D 모델링, 3D 프린팅, 목재 가공을 활용한 시제품 제작' },
    { name: '사용자 관찰', description: '아동과 보호자의 사용 과정 관찰 및 개선점 도출' },
    { name: '안전 검토', description: '작은 부품, 모서리, 소재의 위험 요소 점검' },
];

const EDUCATIONS = [
    { school: '마을대학교', detail: '산업디자인학과 학사 졸업', period: '2008.03 – 2012.02' },
    { school: '마을고등학교', detail: '인문계 졸업', period: '2005.03 – 2008.02' },
];

const CONTACTS = [
    { label: '전화', icon: Phone, content: '000-0000-0000' },
    { label: '이메일', icon: Mail, content: 'gildong@example.com' },
    { label: '주소', icon: MapPin, content: '가상특별시 예시구 샘플로 000' },
];

export default function BusinessCard() {
    const [isFlipped, setIsFlipped] = useState(false);
    const frontButtonRef = useRef<HTMLButtonElement>(null);
    const backButtonRef = useRef<HTMLButtonElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const flipCard = (nextIsFlipped: boolean) => {
        flushSync(() => setIsFlipped(nextIsFlipped));
        const visibleButton = nextIsFlipped ? backButtonRef.current : frontButtonRef.current;
        visibleButton?.focus({ preventScroll: true });
    };

    return (
        <div className={clsx('w-full', max_md('portrait:max-w-sm portrait:aspect-5/9 portrait:relative'))}>
            <div
                className={clsx(
                    'w-full aspect-9/5',
                    'perspective-[1800px]',
                    max_md(
                        'portrait:w-[180%] portrait:absolute portrait:top-1/2 portrait:left-1/2',
                        'portrait:-translate-1/2 portrait:rotate-90',
                    ),
                )}
            >
                <motion.div
                    className="w-full h-full relative grid grid-rows-[minmax(0,1fr)] transform-3d"
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 14 }}
                >
                    <div
                        className={clsx(
                            'w-full p-7 relative grid col-start-1 row-start-1',
                            'bg-linear-to-br from-[#fffdf9] via-[#faf5ec] to-[#f6ebe3]',
                            'rounded-lg shadow-[inset_0_1px_0_#fff,0_1px_2px_rgb(43_51_80/0.16),0_28px_56px_-24px_rgb(43_51_80/0.38)] backface-hidden',
                            md('p-14'),
                        )}
                        inert={isFlipped}
                    >
                        <button
                            ref={frontButtonRef}
                            className={clsx(
                                'absolute inset-0',
                                'cursor-pointer',
                                'focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b3350] rounded-lg',
                            )}
                            type="button"
                            aria-label="명함을 뒤집어 경력과 역량 보기"
                            onClick={() => flipCard(true)}
                        />
                        <div
                            className={clsx(
                                'w-28 absolute top-1/2 right-12',
                                'pointer-events-none',
                                '-translate-y-1/2',
                                md('w-44 right-20'),
                            )}
                        >
                            <CardEmblem />
                            <div className="mb-3 absolute bottom-full left-1/2 -translate-x-1/2">
                                <ImprovementMarker
                                    title="눌러 찍은 문양"
                                    before="알록달록한 인형이 명함의 5분의 2를 차지해 이름보다 먼저 눈에 띄었습니다."
                                    after="같은 인형을 종이에 눌러 찍은 듯한 단색 문양으로 바꿔, 개성은 남기고 이름과 연락처를 돋보이게 했습니다."
                                />
                            </div>
                        </div>
                        <div className="p-10 relative flex flex-col justify-between gap-12 pointer-events-none">
                            <div className="relative">
                                <div className="mb-2 absolute bottom-full left-0">
                                    <ImprovementMarker
                                        title="단정한 글자"
                                        before="둥근 장식 서체로 이름을 아주 크게 쓰고 회사명과 직책까지 넣어, 명함보다 포스터에 가까웠습니다."
                                        after="기본 서체와 넓은 자간으로 바꾸고 이름과 직업만 남겨, 누구인지 한눈에 들어옵니다."
                                    />
                                </div>
                                <div className="flex flex-row items-end">
                                    <h1
                                        className={clsx(
                                            'text-transparent bg-[#1d2338] bg-clip-text text-5xl leading-tight tracking-[0.14em] [text-shadow:0_2px_3px_rgb(255_255_255/0.3)] font-bold',
                                            md('text-6xl'),
                                        )}
                                    >
                                        홍길동
                                    </h1>
                                </div>
                                <p
                                    className={clsx(
                                        'mt-3',
                                        'text-[#4a5069] text-base [text-shadow:0_1px_0_#fff] font-medium',
                                        md('text-2xl'),
                                    )}
                                >
                                    장난감 개발자
                                </p>
                            </div>
                            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-8">
                                <div className="relative">
                                    <div className="mb-2 absolute bottom-full left-0">
                                        <ImprovementMarker
                                            title="연락처 아이콘"
                                            before="전화, 이메일, 주소가 글자로만 나열되어 하나씩 읽어야 구분할 수 있었습니다."
                                            after="항목마다 아이콘을 붙이고 이름표 색을 연하게 해, 필요한 연락처를 빠르게 찾을 수 있습니다."
                                        />
                                    </div>
                                    <dl className="space-y-2 [text-shadow:0_1px_0_#fff]">
                                        {CONTACTS.map(({ label, icon: ContactIcon, content }) => (
                                            <div className="flex gap-4 leading-relaxed" key={label}>
                                                <dt
                                                    className={clsx(
                                                        'w-18 flex shrink-0 items-center gap-2 self-start',
                                                        'text-[#5a6078]',
                                                    )}
                                                >
                                                    <ContactIcon
                                                        className="size-4 shrink-0"
                                                        strokeWidth={1.75}
                                                        aria-hidden="true"
                                                    />
                                                    {label}
                                                </dt>
                                                <dd className="min-w-0 break-keep">{content}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </div>
                        </div>
                        <div className="absolute right-10 bottom-2">
                            <ImprovementMarker
                                title="뒤집기 안내"
                                before="‘명함을 누르면 뒤집혀요’라고 조작 방법만 알려줘, 뒤집으면 무엇이 나오는지 알 수 없었습니다."
                                after="‘자세히 보기’와 화살표로 바꿔, 누르면 더 많은 정보가 나온다는 점을 짧게 알려줍니다."
                            />
                        </div>
                        <p className="absolute bottom-10 right-10 flex items-center gap-2 text-[#5a6078] text-sm">
                            자세히 보기
                            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                        </p>
                    </div>

                    <div
                        className={clsx(
                            'w-full relative grid grid-rows-[minmax(0,1fr)] col-start-1 row-start-1',
                            'bg-linear-to-br from-[#fffdf9] to-[#faf5ec]',
                            'overflow-hidden rotate-y-180 rounded-lg shadow-[inset_0_1px_0_#fff,0_1px_2px_rgb(43_51_80/0.16),0_28px_56px_-24px_rgb(43_51_80/0.38)] backface-hidden',
                        )}
                        inert={!isFlipped}
                    >
                        {/* 명함은 비율이 정해져 있으므로, 넘치는 내용은 명함 안에서 스크롤합니다. */}
                        <div className={clsx('grid overflow-y-auto', max_md('portrait:overscroll-contain'))}>
                            <div
                                className={clsx(
                                    'p-7 relative grid content-center gap-x-14 gap-y-10',
                                    md('p-12'),
                                    lg('p-8 grid-cols-[3fr_2fr]'),
                                )}
                            >
                                <button
                                    ref={backButtonRef}
                                    className={clsx(
                                        'absolute inset-0',
                                        'cursor-pointer',
                                        'focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b3350] rounded-lg',
                                    )}
                                    type="button"
                                    aria-label="명함 앞면 보기"
                                    onClick={() => flipCard(false)}
                                />
                                <section className="relative pointer-events-none" aria-labelledby="careers-title">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h2 className="text-xl [text-shadow:0_1px_0_#fff] font-bold" id="careers-title">
                                            경력
                                        </h2>
                                        <ImprovementMarker
                                            title="일정한 명함 크기"
                                            before="명함 높이가 내용에 따라 정해져, 좁은 화면에서는 뒤집을 때마다 크기가 달라졌습니다."
                                            after="실제 명함과 같은 9:5 비율로 고정했습니다. 앞뒤 크기가 항상 같고, 넘치는 내용은 명함 안에서 스크롤합니다."
                                        />
                                    </div>
                                    <ol className="mt-5 space-y-6">
                                        {CAREERS.map((career) => (
                                            <li key={career.company}>
                                                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                                    <h3 className="text-lg font-bold">{career.company}</h3>
                                                    <p className="text-[#3f4866]">{career.period}</p>
                                                </div>
                                                <p className="text-[#3f4866] font-bold">{career.role}</p>
                                                <ul
                                                    className={clsx(
                                                        'mt-2 space-y-1 pl-5',
                                                        'list-disc leading-relaxed break-keep',
                                                    )}
                                                >
                                                    {career.achievements.map((achievement) => (
                                                        <li key={achievement}>{achievement}</li>
                                                    ))}
                                                </ul>
                                            </li>
                                        ))}
                                    </ol>
                                </section>

                                <div className={clsx('space-y-10 relative', 'pointer-events-none', lg('space-y-7'))}>
                                    <section aria-labelledby="skills-title">
                                        <h2 className="text-xl [text-shadow:0_1px_0_#fff] font-bold" id="skills-title">
                                            보유 역량
                                        </h2>
                                        <dl className="mt-5 space-y-3">
                                            {SKILLS.map((skill) => (
                                                <div key={skill.name}>
                                                    <dt className="font-bold">{skill.name}</dt>
                                                    <dd className="leading-relaxed break-keep">{skill.description}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </section>
                                    <section aria-labelledby="educations-title">
                                        <h2
                                            className="text-xl [text-shadow:0_1px_0_#fff] font-bold"
                                            id="educations-title"
                                        >
                                            학력
                                        </h2>
                                        <ul className="mt-5 space-y-3">
                                            {EDUCATIONS.map((education) => (
                                                <li key={education.school}>
                                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                                        <h3 className="font-bold">{education.school}</h3>
                                                        <p className="text-[#3f4866]">{education.period}</p>
                                                    </div>
                                                    <p className="leading-relaxed">{education.detail}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                </div>
                            </div>
                        </div>
                        <div
                            className={clsx(
                                'h-12 absolute inset-x-0 bottom-0',
                                'bg-linear-to-t from-[#faf5ec] to-transparent pointer-events-none',
                                lg('hidden'),
                            )}
                            aria-hidden="true"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
