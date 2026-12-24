import clsx from 'clsx';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import StackingDoll from './stacking-doll.component';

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
    { label: '전화', content: '000-0000-0000' },
    { label: '이메일', content: 'gildong@example.com' },
    { label: '주소', content: '가상특별시 예시구 샘플로 000' },
];

export default function BusinessCard() {
    const [isFlipped, setIsFlipped] = useState(false);
    const frontButtonRef = useRef<HTMLButtonElement>(null);
    const backButtonRef = useRef<HTMLButtonElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const flipCard = (nextIsFlipped: boolean) => {
        // 가려진 면은 inert가 되어 포커스를 잃으므로, 새로 보이는 면의 버튼으로 옮깁니다.
        flushSync(() => setIsFlipped(nextIsFlipped));
        const visibleButton = nextIsFlipped ? backButtonRef.current : frontButtonRef.current;
        visibleButton?.focus({ preventScroll: true });
    };

    return (
        <div className="w-full perspective-[1800px]">
            <motion.div
                className="relative grid w-full transform-3d"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 14 }}
            >
                {/* 좁은 화면에서는 보이는 면만 높이를 차지하고, 넓은 화면에서는 두 면의 크기가 같습니다. */}
                <div
                    className={clsx(
                        'relative col-start-1 row-start-1 grid w-full items-center gap-8 rounded-3xl bg-linear-to-br from-[#fff6cf] via-[#ffe9a3] to-[#ffcf9e] p-7 shadow-[0_24px_60px_-20px_rgb(43_51_80/0.35)] backface-hidden md:grid-cols-[3fr_2fr] md:p-14 lg:min-h-136',
                        isFlipped && 'max-lg:absolute max-lg:inset-x-0 max-lg:top-0',
                    )}
                    inert={isFlipped}
                >
                    <button
                        ref={frontButtonRef}
                        className="absolute inset-0 cursor-pointer rounded-3xl focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b3350]"
                        type="button"
                        aria-label="명함을 뒤집어 경력과 역량 보기"
                        onClick={() => flipCard(true)}
                    />
                    <div className="pointer-events-none relative flex h-full flex-col justify-between gap-10">
                        <p className="font-['Jua'] text-2xl">{CAREERS[0].company}</p>
                        <div>
                            <h1 className="font-['Jua'] text-7xl leading-tight md:text-8xl">홍길동</h1>
                            <p className="mt-2 text-xl font-bold">{CAREERS[0].role}</p>
                        </div>
                        <dl className="space-y-1">
                            {CONTACTS.map((contact) => (
                                <div className="flex gap-4 leading-relaxed" key={contact.label}>
                                    <dt className="w-12 shrink-0 font-bold">{contact.label}</dt>
                                    <dd className="min-w-0 break-keep">{contact.content}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    {/* 인형은 뒤집기 버튼 위에 있어, 만지면 명함 대신 인형이 움직입니다. */}
                    <div className="relative mx-auto w-52 md:w-full">
                        <StackingDoll />
                    </div>
                    <p className="pointer-events-none relative text-center text-base font-bold md:absolute md:right-14 md:bottom-6">
                        명함을 누르면 뒤집혀요
                    </p>
                </div>

                <div
                    className={clsx(
                        'relative col-start-1 row-start-1 grid w-full rotate-y-180 content-center gap-x-14 gap-y-10 rounded-3xl bg-linear-to-br from-white to-[#fff8e3] p-7 shadow-[0_24px_60px_-20px_rgb(43_51_80/0.35)] backface-hidden md:p-12 lg:grid-cols-[3fr_2fr]',
                        !isFlipped && 'max-lg:absolute max-lg:inset-x-0 max-lg:top-0',
                    )}
                    inert={!isFlipped}
                >
                    <button
                        ref={backButtonRef}
                        className="absolute inset-0 cursor-pointer rounded-3xl focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#2b3350]"
                        type="button"
                        aria-label="명함 앞면 보기"
                        onClick={() => flipCard(false)}
                    />
                    <section className="pointer-events-none relative" aria-labelledby="careers-title">
                        <h2 className="font-['Jua'] text-3xl" id="careers-title">
                            경력
                        </h2>
                        <ol className="mt-5 space-y-6">
                            {CAREERS.map((career) => (
                                <li key={career.company}>
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                        <h3 className="text-lg font-bold">{career.company}</h3>
                                        <p className="text-[#3f4866]">{career.period}</p>
                                    </div>
                                    <p className="font-bold text-[#3f4866]">{career.role}</p>
                                    <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed break-keep">
                                        {career.achievements.map((achievement) => (
                                            <li key={achievement}>{achievement}</li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </section>

                    <div className="pointer-events-none relative space-y-10">
                        <section aria-labelledby="skills-title">
                            <h2 className="font-['Jua'] text-3xl" id="skills-title">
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
                            <h2 className="font-['Jua'] text-3xl" id="educations-title">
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
            </motion.div>
        </div>
    );
}
