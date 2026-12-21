import { ArrowRight, Heart, Menu, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

const CATEGORY_NAMES = ['전체', '린넨', '코튼', '울', '실크'] as const;

const PRODUCTS = [
    {
        id: 1,
        name: '내추럴 린넨 원단',
        category: '린넨',
        price: '24,000원',
        unit: '1m',
        tag: 'BEST',
        image: 'https://images.unsplash.com/photo-1528459105426-b9548367069b?auto=format&fit=crop&w=900&q=85',
    },
    {
        id: 2,
        name: '소프트 코튼 트윌',
        category: '코튼',
        price: '18,500원',
        unit: '1m',
        tag: 'NEW',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=900&q=85',
    },
    {
        id: 3,
        name: '헤링본 울 패브릭',
        category: '울',
        price: '32,000원',
        unit: '1m',
        tag: 'PREMIUM',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85',
    },
    {
        id: 4,
        name: '페일 실크 사틴',
        category: '실크',
        price: '38,000원',
        unit: '1m',
        tag: 'LIMITED',
        image: 'https://images.unsplash.com/photo-1590739249840-5c8e980aee24?auto=format&fit=crop&w=900&q=85',
    },
] as const;

type Category = (typeof CATEGORY_NAMES)[number];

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
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#ece7dc]">
                <img
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
                    src={product.image}
                    alt={product.name}
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#fffdf8]/90 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.16em] text-[#596351] backdrop-blur">
                    {product.tag}
                </span>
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
            </div>
            <div className="px-1 pt-4">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#92958b]">{product.category}</span>
                    <span className="text-[10px] text-[#92958b]">{product.unit} 기준</span>
                </div>
                <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.02em] text-[#31332e]">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between gap-3">
                    <strong className="text-sm text-[#555b52]">{product.price}</strong>
                    <motion.button
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                        className="rounded-full border border-[#d8d7cf] px-4 py-2 text-[11px] font-bold text-[#596351] transition hover:border-[#596351] hover:bg-[#596351] hover:text-white"
                        type="button"
                        onClick={handleAddToCart}
                    >
                        {isAdded ? '담겼어요' : '장바구니'}
                    </motion.button>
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
                    {['NEW', '원단', '컬렉션', 'STORY'].map((label) => (
                        <a
                            className="text-[11px] font-bold tracking-[0.12em] text-[#60635c] no-underline transition hover:text-[#31362f]"
                            href={label === 'STORY' ? '#story' : '#collection'}
                            key={label}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <div className="flex justify-end gap-1">
                    <button
                        className="grid size-10 place-items-center rounded-full transition hover:bg-[#efede6]"
                        type="button"
                        aria-label="검색"
                        aria-expanded={isSearchOpen}
                        onClick={() => setIsSearchOpen((current) => !current)}
                    >
                        <Search className="size-[18px]" />
                    </button>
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
                        {['NEW', '원단', '컬렉션', 'STORY'].map((label) => (
                            <a
                                className="block border-b border-[#ece9e1] py-3 text-sm font-bold text-[#555b52] last:border-0"
                                href={label === 'STORY' ? '#story' : '#collection'}
                                key={label}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {label}
                            </a>
                        ))}
                    </motion.nav>
                )}
            </header>

            <main id="top">
                <section
                    className="mx-auto grid min-h-[560px] w-[min(1180px,calc(100%-48px))] grid-cols-2 items-center overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_85%_20%,rgba(226,216,193,.72),transparent_24rem),linear-gradient(120deg,#f1ede3_0%,#e8e9df_55%,#dde2d7_100%)] max-lg:grid-cols-1 max-sm:w-[calc(100%-30px)] max-sm:rounded-[20px]"
                    aria-labelledby="fabric-title"
                >
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.55 }}
                        className="px-[74px] py-[70px] max-lg:px-12 max-lg:pb-10 max-lg:pt-[60px] max-sm:px-[26px] max-sm:pb-[30px] max-sm:pt-12"
                    >
                        <span className="mb-6 inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.17em] text-[#758170]">
                            <Sparkles className="size-[15px]" /> NATURAL FABRIC EDIT
                        </span>
                        <h1
                            id="fabric-title"
                            className="m-0 text-[clamp(46px,6vw,73px)] font-semibold leading-[1.03] tracking-[-0.07em] max-sm:text-[43px]"
                        >
                            손끝에 남는
                            <br />
                            <span className="font-serif font-normal text-[#788875]">자연의 질감</span>
                        </h1>
                        <p className="mb-[29px] mt-6 max-w-[430px] text-sm leading-[1.8] text-[#71736c] max-sm:text-xs">
                            소재의 이야기를 고르는 시간. 린넨부터 울, 실크까지 한 폭의 감성을 만나보세요.
                        </p>
                        <a
                            className="inline-flex min-h-[49px] items-center gap-7 rounded-sm bg-[#30362e] px-[21px] text-xs font-bold text-white no-underline transition hover:-translate-y-0.5 hover:bg-[#4c5a4b]"
                            href="#collection"
                        >
                            원단 둘러보기 <ArrowRight className="size-[17px]" />
                        </a>
                    </motion.div>
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.12 }}
                        className="relative h-full min-h-[560px] max-lg:min-h-[390px] max-sm:min-h-[330px]"
                        aria-hidden="true"
                    >
                        <div className="absolute -right-8 top-11 size-[500px] rounded-full border border-[#5a6556]/15 max-lg:right-1/2 max-lg:top-[-70px] max-lg:translate-x-1/2" />
                        <div className="absolute right-20 top-[137px] size-[322px] rounded-full border border-[#5a6556]/15 max-lg:right-1/2 max-lg:top-5 max-lg:translate-x-1/2" />
                        <div className="absolute left-1/2 top-1/2 flex h-[380px] w-[280px] -translate-x-1/2 -translate-y-1/2 rotate-[4deg] flex-col justify-between border border-white/65 bg-[linear-gradient(145deg,rgba(255,255,255,.52),rgba(203,207,190,.25)),#ced2c5] p-[30px] shadow-[0_24px_60px_rgba(62,69,57,.16)] max-sm:h-[300px] max-sm:w-[220px] max-sm:p-6">
                            <span className="text-[11px] font-bold text-[#6f766a]">01</span>
                            <strong className="font-serif text-[38px] font-normal leading-[1.06] text-[#546151] max-sm:text-[30px]">
                                Natural
                                <br />
                                Texture
                            </strong>
                            <div className="h-[105px] w-full bg-[repeating-linear-gradient(105deg,transparent_0_7px,rgba(255,255,255,.16)_7px_8px),linear-gradient(120deg,#7e8979,#bbc1b2)]" />
                        </div>
                    </motion.div>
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
                        className="grid grid-cols-4 gap-[18px] max-lg:grid-cols-2 max-lg:gap-x-4 max-lg:gap-y-[30px] max-sm:gap-x-3 max-sm:gap-y-[26px]"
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

                <section
                    className="mx-auto mb-[90px] grid w-[min(1180px,calc(100%-48px))] grid-cols-[90px_1.2fr_1fr_auto] items-end gap-[50px] bg-[#e8ebe2] p-[60px] max-lg:grid-cols-[70px_1fr] max-lg:gap-7 max-sm:w-[calc(100%-30px)] max-sm:grid-cols-1 max-sm:gap-[22px] max-sm:p-[38px_28px]"
                    id="story"
                    aria-labelledby="story-title"
                >
                    <div className="self-start font-serif text-[46px] text-[#a2aa9a]">02</div>
                    <div>
                        <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#8a9285]">
                            THE MAEUL STORY
                        </span>
                        <h2 id="story-title" className="mt-[9px] font-serif text-[34px] font-normal leading-[1.25]">
                            좋은 원단은
                            <br />
                            작품을 먼저 생각합니다.
                        </h2>
                    </div>
                    <p className="m-0 text-xs leading-[1.75] text-[#747970] max-lg:col-span-2 max-sm:col-span-1">
                        자연스러운 질감과 편안한 촉감, 오래 함께할 수 있는 내구성을 가장 먼저 생각합니다. 작은 샘플부터
                        시작해 당신의 작품에 맞는 소재를 찾아보세요.
                    </p>
                    <a
                        className="inline-flex items-center gap-[10px] border-b border-[#70786d] pb-1 text-[11px] font-bold text-[#4f564d] no-underline max-lg:col-span-2 max-sm:col-span-1"
                        href="#top"
                    >
                        브랜드 이야기 <ArrowRight className="size-[17px]" />
                    </a>
                </section>
            </main>

            <footer className="grid grid-cols-[1fr_auto_1fr] items-end bg-[#2d352d] px-[max(24px,calc((100%-1180px)/2))] py-10 text-[#d6d8d1] max-sm:grid-cols-1 max-sm:gap-[18px] max-sm:px-6 max-sm:py-[35px]">
                <a className="text-[23px] font-extrabold tracking-[0.22em] text-[#f7f5ef] no-underline" href="#top">
                    MAEUL
                </a>
                <p className="m-0 font-serif text-[17px]">A texture for every story.</p>
                <span className="justify-self-end text-[9px] tracking-[0.1em] text-[#9fa79b] max-sm:justify-self-start">
                    © 2026 MAEUL FABRIC
                </span>
            </footer>
        </div>
    );
}
