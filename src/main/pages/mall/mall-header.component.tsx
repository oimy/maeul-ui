import LogoSvg from '@assets/logo.svg?react';
import { toast } from '@components/toast';
import { md } from '@css/container';
import clsx from 'clsx';
import { ShoppingBag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import MainNavigation from './main-navigation.component';

interface MallHeaderProps {
    cartCount: number;
    /** 로고와 메뉴 아래에 놓여 스크롤해도 함께 고정됩니다. */
    children: ReactNode;
    onOpenCart: () => void;
}

export default function MallHeader({ cartCount, children, onOpenCart }: MallHeaderProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <header className="sticky top-0 z-20 backdrop-blur-md border-b border-art-ink/10 bg-white/80">
            <div className={clsx('mx-auto max-w-384 h-16 px-5 flex items-center gap-1', md('px-10 gap-6'))}>
                <Link
                    className="max-md:mr-auto flex items-center gap-2.5 rounded-lg focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-art-ink"
                    to="/art"
                    aria-label="마을 첫 화면으로 이동"
                >
                    <LogoSvg className="size-8" aria-hidden="true" />
                    <span className="pt-1 text-xs" style={{ fontFamily: '"Playwrite FR Trad", serif' }}>
                        MAEUL
                    </span>
                </Link>
                <MainNavigation className={clsx('order-last -mr-2', md('order-0 mr-auto'))} />
                <div className="flex items-center gap-1.5">
                    <button
                        className="h-11 px-4 rounded-full text-base cursor-pointer transition-colors hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                        type="button"
                        onClick={() => toast.info('작품 판매 등록은 아직 준비하고 있어요. 곧 열겠습니다.')}
                    >
                        내 작품 팔기
                    </button>
                    <button
                        className="relative size-11 flex items-center justify-center rounded-full cursor-pointer transition-colors hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                        type="button"
                        aria-label={`장바구니, 작품 ${cartCount}점`}
                        aria-haspopup="dialog"
                        onClick={onOpenCart}
                    >
                        <ShoppingBag className="size-6" aria-hidden="true" />
                        {cartCount > 0 && (
                            <motion.span
                                key={cartCount}
                                className="absolute top-0 right-0 min-w-5 h-5 px-1 flex items-center justify-center rounded-full text-sm font-bold text-white bg-art-pink"
                                initial={shouldReduceMotion ? false : { scale: 0.4 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 16 }}
                                aria-hidden="true"
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </button>
                </div>
            </div>
            <div className={clsx('mx-auto max-w-384 h-25 px-5 flex flex-col justify-between', md('px-10'))}>
                {children}
            </div>
        </header>
    );
}
