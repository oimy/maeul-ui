import LogoSvg from '@assets/logo.svg?react';
import { md } from '@css/container';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface WriterHeaderProps {
    /** 로고 줄의 오른쪽 끝에 놓입니다. */
    accountMenu?: ReactNode;
    /** 로고 줄 아래에 놓여 스크롤해도 함께 고정됩니다. */
    children?: ReactNode;
}

export default function WriterHeader({ accountMenu, children }: WriterHeaderProps) {
    return (
        <header className="sticky top-0 z-20 backdrop-blur-md border-b border-art-ink/10 bg-white/85">
            <div className={clsx('mx-auto max-w-7xl h-16 px-5 flex items-center gap-2', md('px-10 gap-6'))}>
                <Link
                    className="flex items-center gap-2.5 rounded-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-art-ink"
                    to="/art"
                    aria-label="마을 첫 화면으로 이동"
                >
                    <LogoSvg className="size-8" aria-hidden="true" />
                    <span className="max-sm:hidden pt-1 text-xs" style={{ fontFamily: '"Playwrite FR Trad", serif' }}>
                        MAEUL
                    </span>
                </Link>
                <Link
                    className="mr-auto h-11 px-3 flex items-center text-base whitespace-nowrap decoration-2 underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-art-ink"
                    to="/mall"
                >
                    작품 전시
                </Link>
                {accountMenu}
            </div>
            {children && <div className={clsx('mx-auto max-w-7xl h-13 px-5', md('px-10'))}>{children}</div>}
        </header>
    );
}
