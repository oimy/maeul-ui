import beesmurfSilkFabricImage from '@assets/backgrounds/beesmurf-silk-4916174.jpg';
import elenaPhotooFabricImage from '@assets/backgrounds/elena_photoo-fabric-5982467.jpg';
import enginAkyurtSweaterFabricImage from '@assets/backgrounds/engin_akyurt-sweater-6788998_1920.jpg';
import ha11okFabricImage from '@assets/backgrounds/ha11ok-fabric-1251742_1920.jpg';
import hudsonCraftedEggsImage from '@assets/backgrounds/hudsoncrafted-eggs-7100211.jpg';
import jillwellingtonClotheslineImage from '@assets/backgrounds/jillwellington-clothesline-804812.jpg';
import clsx from 'clsx';
import { ArrowRight, Heart, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import Tooltip from '../../../components/tooltip';
import MagnifierLens from '../magnifier-lens.component';

const CATEGORY_NAMES = ['전체', '린넨', '코튼', '울', '실크'] as const;

const PRODUCTS = [
    {
        id: 1,
        name: '내추럴 린넨 원단',
        category: '린넨',
        price: '24,000원',
        unit: '1m',
        tag: 'BEST',
        image: elenaPhotooFabricImage,
    },
    {
        id: 2,
        name: '소프트 코튼 트윌',
        category: '코튼',
        price: '18,500원',
        unit: '1m',
        tag: 'NEW',
        image: ha11okFabricImage,
    },
    {
        id: 3,
        name: '헤링본 울 패브릭',
        category: '울',
        price: '32,000원',
        unit: '1m',
        tag: 'PREMIUM',
        image: enginAkyurtSweaterFabricImage,
    },
    {
        id: 4,
        name: '페일 실크 사틴',
        category: '실크',
        price: '38,000원',
        unit: '1m',
        tag: 'LIMITED',
        image: beesmurfSilkFabricImage,
    },
] as const;

type Category = (typeof CATEGORY_NAMES)[number];

const PAGE_TOOLTIP_DETAILS = {
    NEW: {
        title: '신상품 페이지',
        description: '새로 입고된 원단을 날짜와 소재별로 큐레이션하는 별도 페이지입니다.',
        price: '10만원부터',
    },
    원단: {
        title: '원단 목록 페이지',
        description: '소재별 검색, 필터, 정렬과 상세 정보를 제공하는 원단 목록 페이지입니다.',
        price: '15만원부터',
    },
    컬렉션: {
        title: '컬렉션 페이지',
        description: '계절별 원단과 작업 사례를 에디토리얼 형태로 보여주는 컬렉션 페이지입니다.',
        price: '20만원부터',
    },
    STORY: {
        title: '브랜드 스토리 페이지',
        description: '브랜드 철학과 제작 과정, 원단 이야기를 담은 스토리 페이지입니다.',
        price: '10만원부터',
    },
} as const;

type PageLabel = keyof typeof PAGE_TOOLTIP_DETAILS;

function RequestTooltipContent({
    title,
    description,
    price,
    imageUrl,
}: {
    title: string;
    description: string;
    price: string;
    imageUrl?: string;
}) {
    return (
        <div className="overflow-hidden rounded-lg bg-[#26364d]">
            {imageUrl && (
                <div
                    className="h-24 bg-cover bg-center"
                    style={{ backgroundImage: `url("${imageUrl}")` }}
                    aria-hidden="true"
                />
            )}
            <div className="p-3">
                <strong className="block text-sm font-bold">{title}</strong>
                <p className="mt-1 text-xs leading-relaxed text-white/85">{description}</p>
                <span className="mt-2 block text-[11px] font-bold text-[#d7e2c9]">의뢰 가격: {price}</span>
            </div>
        </div>
    );
}

function ProductCard({ product, onAddToCart }: { product: (typeof PRODUCTS)[number]; onAddToCart: () => void }) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [isAdded, setIsAdded] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    const handleAddToCart = () => {
        onAddToCart();
        setIsAdded(true);
        window.setTimeout(() => setIsAdded(false), 900);
    };

    return (
        <motion.article
            layout
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="group min-w-0"
        >
            <div className="relative aspect-4/5 overflow-hidden rounded-[22px] bg-[#ece7dc]">
                <img
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.3]"
                    src={product.image}
                    alt={product.name}
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#fffdf8]/90 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.16em] text-[#596351] backdrop-blur">
                    {product.tag}
                </span>
                <Tooltip
                    content={
                        <RequestTooltipContent
                            title="찜 목록 저장"
                            description="회원별 찜 목록을 데이터베이스에 저장하고 불러오는 기능입니다."
                            price="10만원부터"
                        />
                    }
                    className="!w-72 !p-0 !bg-transparent"
                >
                    <motion.button
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.88 }}
                        className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-[#fffdf8]/90 backdrop-blur transition ${
                            isFavorite ? 'text-[#c05d5d]' : 'text-[#737a70]'
                        }`}
                        type="button"
                        aria-label={`${product.name} 찜하기`}
                        aria-pressed={isFavorite}
                        onClick={() => setIsFavorite((current) => !current)}
                    >
                        <Heart className="size-[18px]" fill={isFavorite ? 'currentColor' : 'none'} />
                    </motion.button>
                </Tooltip>
            </div>
            <div className="px-1 pt-4">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#92958b]">{product.category}</span>
                    <span className="text-[10px] text-[#92958b]">{product.unit} 기준</span>
                </div>
                <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.02em] text-[#31332e]">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between gap-3">
                    <strong className="text-sm text-[#555b52]">{product.price}</strong>
                    <Tooltip
                        content={
                            <RequestTooltipContent
                                title="장바구니 담기"
                                description="상품 옵션과 수량을 데이터베이스에 저장하는 기능입니다."
                                price="15만원부터"
                            />
                        }
                        className="!w-72 !p-0 !bg-transparent"
                    >
                        <motion.button
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                            className="rounded-full border border-[#d8d7cf] px-4 py-2 text-[11px] font-bold text-[#596351] transition hover:border-[#596351] hover:bg-[#596351] hover:text-white"
                            type="button"
                            onClick={handleAddToCart}
                        >
                            {isAdded ? '담겼어요' : '장바구니'}
                        </motion.button>
                    </Tooltip>
                </div>
            </div>
        </motion.article>
    );
}

export default function FabricHomePage() {
    const [selectedCategory, setSelectedCategory] = useState<Category>('전체');
    const [cartCount, setCartCount] = useState(0);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const fabricPanelRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const visibleProducts =
        selectedCategory === '전체' ? PRODUCTS : PRODUCTS.filter((product) => product.category === selectedCategory);

    return (
        <div className="min-h-screen bg-[#fbfaf6] text-[#282923]">
            <div className="flex min-h-9 items-center justify-center gap-3 bg-[#30382f] px-4 text-center text-[10px] tracking-[0.08em] text-[#f8f5ed]">
                <span className="border-r border-white/25 pr-3 font-extrabold text-[#d9e2c9]">WELCOME</span>첫 구매 10%
                할인 · 원단 샘플 무료
            </div>

            <header className="relative mx-auto grid h-[78px] w-[min(1180px,calc(100%-48px))] grid-cols-[1fr_auto_1fr] items-center max-md:grid-cols-[1fr_auto]">
                <a
                    className="text-[23px] font-extrabold tracking-[0.22em] text-[#282923] no-underline"
                    href="#top"
                    aria-label="MAEUL 홈"
                >
                    MAEUL
                </a>
                <nav className="flex gap-8 max-md:hidden" aria-label="주요 메뉴">
                    {(Object.keys(PAGE_TOOLTIP_DETAILS) as PageLabel[]).map((label) => (
                        <Tooltip
                            key={label}
                            content={
                                <RequestTooltipContent
                                    title={PAGE_TOOLTIP_DETAILS[label].title}
                                    description={PAGE_TOOLTIP_DETAILS[label].description}
                                    price={PAGE_TOOLTIP_DETAILS[label].price}
                                />
                            }
                            className="!w-72 !p-0 !bg-transparent"
                        >
                            <a
                                className="text-[11px] font-bold tracking-[0.12em] text-[#60635c] no-underline transition hover:text-[#31362f]"
                                href={label === 'STORY' ? '#story' : '#collection'}
                            >
                                {label}
                            </a>
                        </Tooltip>
                    ))}
                </nav>
                <div className="flex justify-end gap-1">
                    <Tooltip
                        content={
                            <RequestTooltipContent
                                title="상품 검색 연동"
                                description="상품명과 소재를 서버에서 검색하려면 API 서버 연동이 필요합니다."
                                price="10만원부터"
                            />
                        }
                        className="!w-72 !p-0 !bg-transparent"
                    >
                        <button
                            className="grid size-10 place-items-center rounded-full transition hover:bg-[#efede6]"
                            type="button"
                            aria-label="검색"
                            aria-expanded={isSearchOpen}
                            onClick={() => setIsSearchOpen((current) => !current)}
                        >
                            <Search className="size-[18px]" />
                        </button>
                    </Tooltip>
                    <Tooltip
                        content={
                            <RequestTooltipContent
                                title="결제 연동"
                                description="실제 결제는 페이 등 외부 결제 API 연동이 필요합니다."
                                price="25만원부터"
                            />
                        }
                        className="!w-72 !p-0 !bg-transparent"
                    >
                        <button
                            className="relative grid size-10 place-items-center rounded-full transition hover:bg-[#efede6]"
                            type="button"
                            aria-label={`쇼핑백, ${cartCount}개 상품`}
                        >
                            <ShoppingBag className="size-[18px]" />
                            {cartCount > 0 && (
                                <span
                                    aria-live="polite"
                                    className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-[#bd6863] text-[9px] font-bold text-white"
                                >
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </Tooltip>
                    <button
                        className="hidden size-10 place-items-center rounded-full transition hover:bg-[#efede6] max-md:grid"
                        type="button"
                        aria-label={isMenuOpen ? '메뉴 닫기' : '전체 메뉴'}
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen((current) => !current)}
                    >
                        {isMenuOpen ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
                    </button>
                </div>
                {isSearchOpen && (
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute right-0 top-[68px] z-20 w-[min(360px,calc(100vw-30px))] rounded-2xl border border-[#dedbd1] bg-white p-3 shadow-xl"
                    >
                        <label className="sr-only" htmlFor="fabric-search">
                            원단 검색
                        </label>
                        <div className="flex items-center gap-2 rounded-xl bg-[#f3f1eb] px-4">
                            <Search className="size-4 text-[#8a8d84]" />
                            <input
                                id="fabric-search"
                                className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[#9a9c94]"
                                placeholder="원단명 또는 소재를 검색하세요"
                                autoFocus
                            />
                        </div>
                    </motion.div>
                )}
                {isMenuOpen && (
                    <motion.nav
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute left-0 right-0 top-[68px] z-20 hidden rounded-2xl border border-[#dedbd1] bg-white p-5 shadow-xl max-md:block"
                        aria-label="모바일 메뉴"
                    >
                        {(Object.keys(PAGE_TOOLTIP_DETAILS) as PageLabel[]).map((label) => (
                            <Tooltip
                                key={label}
                                triggerClassName="block w-full"
                                content={
                                    <RequestTooltipContent
                                        title={PAGE_TOOLTIP_DETAILS[label].title}
                                        description={PAGE_TOOLTIP_DETAILS[label].description}
                                        price={PAGE_TOOLTIP_DETAILS[label].price}
                                    />
                                }
                                className="!w-72 !p-0 !bg-transparent"
                            >
                                <a
                                    className="block border-b border-[#ece9e1] py-3 text-sm font-bold text-[#555b52] last:border-0"
                                    href={label === 'STORY' ? '#story' : '#collection'}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {label}
                                </a>
                            </Tooltip>
                        ))}
                    </motion.nav>
                )}
            </header>

            <main id="top">
                <section
                    ref={fabricPanelRef}
                    className={clsx(
                        'relative mx-auto grid min-h-[560px] w-[min(1180px,calc(100%-48px))] items-center overflow-hidden rounded-[28px] max-lg:grid-cols-1 max-sm:w-[calc(100%-30px)] max-sm:rounded-[20px]',
                        'bg-cover bg-center',
                    )}
                    style={{ backgroundImage: `url("${hudsonCraftedEggsImage}")` }}
                    aria-labelledby="fabric-title"
                >
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.55 }}
                        className={clsx(
                            'px-18.5 py-17.5 max-lg:px-12 max-lg:pb-10 max-lg:pt-15 max-sm:px-6.5 max-sm:pb-7.5 max-sm:pt-12',
                            'h-full flex flex-col justify-between',
                        )}
                    >
                        <div>
                            <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.17em] text-[#2e332c]">
                                <Sparkles className="size-3.75" /> EGGREY FABRIC SIGNATURE
                            </span>
                            <h1
                                id="fabric-title"
                                className="m-0 text-[clamp(46px,6vw,73px)] font-semibold leading-normal tracking-[-0.07em] text-[#2e332c] max-sm:text-[43px]"
                            >
                                <span className="font-serif font-bold text-8xl text-white [text-shadow:0_2px_5px_rgba(0,0,0,.2),0_0_18px_rgba(0,0,0,.65)] ">
                                    두둔한 질감
                                </span>
                            </h1>
                        </div>
                        <div className="w-full flex justify-end [text-shadow:0_1px_4px_rgba(0,0,0,.2),0_0_12px_rgba(0,0,0,.65)]">
                            <Tooltip
                                content={
                                    <RequestTooltipContent
                                        title="에그레이 상세 페이지"
                                        description="시그니처 원단의 소재, 색상, 제작 과정과 활용법을 소개하는 상세 페이지입니다."
                                        price="15만원부터"
                                        imageUrl={hudsonCraftedEggsImage}
                                    />
                                }
                                className="!w-72 !p-0 !bg-transparent"
                            >
                                <a
                                    className={clsx(
                                        'w-fit min-h-12.25 inline-flex items-center gap-2 rounded-sm bg-transparent px-5.25 text-xs text-[#faffee] no-underline transition hover:-translate-y-0.5 hover:border-white/70',
                                    )}
                                    href="#collection"
                                >
                                    마을 패브릭의 시그니처 원단 '에그레이' 더 자세히 알아보기{' '}
                                    <ArrowRight className="size-4.25" />
                                </a>
                            </Tooltip>
                        </div>
                    </motion.div>
                    <MagnifierLens
                        targetRef={fabricPanelRef}
                        imageUrl={hudsonCraftedEggsImage}
                        zoom={10}
                        lensSize={192}
                    />
                    <Tooltip
                        targetRef={fabricPanelRef}
                        content={
                            <RequestTooltipContent
                                title="확대 렌즈"
                                description="마우스 위치를 추적해 배경을 확대하는 고급 React 인터랙션입니다."
                                price="5만원부터"
                                imageUrl={hudsonCraftedEggsImage}
                            />
                        }
                        className="!w-72 !p-0 !bg-transparent"
                    />
                </section>

                <section
                    className="mx-auto w-[min(1180px,calc(100%-48px))] px-0 py-[100px] max-sm:w-[calc(100%-30px)] max-sm:py-[72px]"
                    id="new"
                    aria-labelledby="category-title"
                >
                    <div className="mb-[42px] flex items-end justify-between gap-[30px] max-sm:mb-7 max-sm:flex-col max-sm:items-start">
                        <div>
                            <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#8a9285]">
                                CURATED FOR YOU
                            </span>
                            <h2 id="category-title" className="mt-[7px] text-[35px] font-semibold tracking-[-0.06em]">
                                소재별 원단
                            </h2>
                        </div>
                        <p className="m-0 text-xs text-[#77786f]">지금 가장 사랑받는 원단을 만나보세요.</p>
                    </div>
                    <div className="mb-[25px] flex gap-2 overflow-x-auto pb-1" aria-label="상품 카테고리">
                        {CATEGORY_NAMES.map((category) => (
                            <button
                                className={`shrink-0 rounded-full border px-4 py-[9px] text-[11px] transition ${
                                    selectedCategory === category
                                        ? 'border-[#566354] bg-[#566354] text-white'
                                        : 'border-[#dfddd5] bg-transparent text-[#74756d] hover:border-[#8a9285]'
                                }`}
                                key={category}
                                type="button"
                                aria-pressed={selectedCategory === category}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                    <div
                        className="grid grid-cols-4 gap-4.5 max-lg:grid-cols-2 max-lg:gap-x-4 max-lg:gap-y-[30px] max-sm:gap-x-3 max-sm:gap-y-[26px]"
                        id="collection"
                    >
                        {visibleProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={() => setCartCount((current) => current + 1)}
                            />
                        ))}
                    </div>
                </section>

                <div
                    className="bg-cover bg-center"
                    style={{ backgroundImage: `url("${jillwellingtonClotheslineImage}")` }}
                >
                    <section
                        className={clsx(
                            'w-full flex flex-col items-start gap-12.5 relative',
                            'mx-auto p-[60px] max-lg:grid-cols-[70px_1fr] max-lg:gap-7 max-sm:w-[calc(100%-30px)] max-sm:grid-cols-1 max-sm:gap-[22px] max-sm:p-[38px_28px]',
                        )}
                        id="story"
                        aria-labelledby="story-title"
                    >
                        <div>
                            <h2 id="story-title" className="mt-[9px] font-serif text-[34px] font-normal leading-[1.25]">
                                좋은 원단은
                                <br />
                                작품을 먼저 그립니다.
                            </h2>
                        </div>
                        <p className="m-0 text-xs leading-[1.75] text-[#30322e] max-lg:col-span-2 max-sm:col-span-1">
                            자연스러운 질감과 편안한 촉감, 오래 함께할 수 있는 내구성을 가장 먼저 생각합니다. <br />
                            작은 샘플부터 시작해 당신의 작품에 맞는 소재를 찾아보세요.
                        </p>
                        <Tooltip
                            content={
                                <RequestTooltipContent
                                    title={PAGE_TOOLTIP_DETAILS.STORY.title}
                                    description={PAGE_TOOLTIP_DETAILS.STORY.description}
                                    price={PAGE_TOOLTIP_DETAILS.STORY.price}
                                />
                            }
                            className="!p-0 !bg-transparent"
                        >
                            <a
                                className="flex flex-row w-fit  items-center gap-2.5 border-b border-[#70786d] pb-1 text-[11px] font-bold text-[#4f564d] no-underline max-lg:col-span-2 max-sm:col-span-1"
                                href="#top"
                            >
                                브랜드 이야기 <ArrowRight className="size-4.25" />
                            </a>
                        </Tooltip>
                    </section>
                    <footer
                        className={clsx(
                            'w-full grid grid-cols-[1fr_auto_1fr] items-end',
                            'px-[max(24px,calc((100%-1180px)/2))] py-10 text-[#d6d8d1] max-sm:grid-cols-1 max-sm:gap-[18px] max-sm:px-6 max-sm:py-[35px]',
                            'bg-linear-to-b from-[#00000000] from-0% via-[#0000001f] via-30% to-[#000000cc]',
                        )}
                    >
                        <a
                            className="text-[23px] font-extrabold tracking-[0.22em] text-[#f7f5ef] no-underline"
                            href="#top"
                        >
                            MAEUL
                        </a>
                        <p className="m-0 font-serif text-[17px]">A texture for every story.</p>
                        <span className="justify-self-end text-[9px] tracking-[0.1em] text-[#9fa79b] max-sm:justify-self-start">
                            © 2026 MAEUL FABRIC
                        </span>
                    </footer>
                </div>
            </main>
        </div>
    );
}
