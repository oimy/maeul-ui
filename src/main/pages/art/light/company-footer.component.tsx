import LogoSvg from '@assets/logo.svg?react';
import { md } from '@css/container';
import clsx from 'clsx';

// 실제 회사가 아니므로 등록번호와 연락처는 쓰이지 않는 값으로 채웠습니다.
const COMPANY_DETAILS = [
    { label: '상호', content: '마을 (MAEUL)' },
    { label: '대표', content: '홍길동' },
    { label: '사업자등록번호', content: '000-00-00000' },
    { label: '통신판매업신고', content: '제0000-서울마을-0000호' },
    { label: '주소', content: '서울특별시 마을구 첫획로 1, 2층' },
];

const CONTACTS = [
    { label: '전화', content: '02-000-0000', url: 'tel:02-000-0000' },
    { label: '이메일', content: 'hello@maeul.example', url: 'mailto:hello@maeul.example' },
];

export default function CompanyFooter() {
    return (
        <footer
            className={clsx(
                'w-full flex flex-col items-center gap-2 text-sm leading-relaxed text-white/85',
                md('flex-row justify-center gap-12'),
            )}
        >
            <p className={clsx('hidden shrink-0', md('flex flex-row items-center gap-2'))}>
                <LogoSvg className="w-8 h-8" aria-hidden="true" />
                <span className="pt-2 text-base tracking-wider" style={{ fontFamily: '"Playwrite FR Trad", serif' }}>
                    MAEUL
                </span>
            </p>
            <p className={clsx('mt-1 text-center', md('text-left'))}>© 2026 MAEUL. All rights reserved.</p>
            <div>
                <dl className={clsx('max-w-2xl flex flex-wrap justify-center gap-x-3', md('justify-start gap-x-5'))}>
                    {COMPANY_DETAILS.map(({ label, content }) => (
                        <div key={label} className="flex gap-1.5">
                            <dt className="shrink-0">{label}</dt>
                            <dd className="text-white break-keep">{content}</dd>
                        </div>
                    ))}
                    {CONTACTS.map(({ label, content, url }) => (
                        <div key={label} className="flex gap-1.5">
                            <dt className="shrink-0">{label}</dt>
                            <dd className="text-white">
                                <a
                                    className="underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-white"
                                    href={url}
                                >
                                    {content}
                                </a>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </footer>
    );
}
