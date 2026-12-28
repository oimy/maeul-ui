import { md } from '@css/container';
import clsx from 'clsx';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import ArtworkDetail from './artwork-detail.component';
import { getArtworkButtonId } from './artwork-ids';
import {
    EMPTY_CONDITIONS,
    searchArtworks,
    type SearchConditions,
    sortArtworks,
    type SortId,
} from './artwork-search';
import ArtworkWall from './artwork-wall.component';
import { type Artwork, ARTWORKS } from './artworks';
import CartPanel from './cart-panel.component';
import { DEFAULT_WALL_CLASS_NAME, FIELD_OPTIONS } from './field-options';
import MallHeader from './mall-header.component';
import { scrollToElement } from './scroll-to-element';
import useCart from './use-cart';
import WallToolbar from './wall-toolbar.component';

export default function MallPage() {
    // 분야와 열린 작품을 주소에 두어, 링크로 공유하거나 뒤로 가기로 닫을 수 있습니다.
    const [searchParams, setSearchParams] = useSearchParams();
    const pageRef = useRef<HTMLDivElement>(null);
    const [keyword, setKeyword] = useState('');
    const [pickedKeywords, setPickedKeywords] = useState<string[]>([]);
    const [sortId, setSortId] = useState<SortId>('new');
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { cartLines, addArtwork, changeQuantity, removeArtwork } = useCart();
    const shouldReduceMotion = useReducedMotion();

    const selectedFields = FIELD_OPTIONS.filter(({ id }) => searchParams.getAll('field').includes(id));
    const conditions: SearchConditions = { keyword, pickedKeywords, fieldIds: selectedFields.map(({ id }) => id) };
    const wallClassName = selectedFields.length === 1 ? selectedFields[0].wallClassName : DEFAULT_WALL_CLASS_NAME;
    const matchedArtworks = searchArtworks(ARTWORKS, conditions);
    const fieldArtworks =
        selectedFields.length === 0
            ? matchedArtworks
            : matchedArtworks.filter(({ field }) => selectedFields.some(({ name }) => name === field.name));
    const visibleArtworks = sortArtworks(fieldArtworks, sortId);
    const hasMatchInOtherFields = fieldArtworks.length === 0 && matchedArtworks.length > 0;
    const openedArtwork = visibleArtworks.find(({ id }) => id === searchParams.get('artwork'));
    const cartCount = cartLines.reduce((totalCount, { quantity }) => totalCount + quantity, 0);

    const isInCart = (artwork: Artwork) => cartLines.some((line) => line.artwork.id === artwork.id);

    // 헤더가 고정되어 있어, 아래쪽을 보다가 목록을 바꾸면 첫 작품부터 다시 보여줍니다.
    const scrollToFirstArtwork = () => pageRef.current?.scrollIntoView({ block: 'start' });

    const changeConditions = (nextConditions: SearchConditions) => {
        setKeyword(nextConditions.keyword);
        setPickedKeywords(nextConditions.pickedKeywords);
        const nextParams = new URLSearchParams(nextConditions.fieldIds.map((fieldId) => ['field', fieldId]));
        if (nextParams.toString() !== searchParams.toString()) setSearchParams(nextParams, { replace: true });
        scrollToFirstArtwork();
    };

    const closeArtwork = () => {
        if (!searchParams.has('artwork')) return;
        setSearchParams(
            (params) => {
                params.delete('artwork');
                return params;
            },
            { replace: true },
        );
    };

    const returnToArtwork = (artwork: Artwork) => {
        const artworkButton = document.getElementById(getArtworkButtonId(artwork.id));
        artworkButton?.focus({ preventScroll: true });
        const artworkCard = artworkButton?.closest('article');
        if (artworkCard) scrollToElement(artworkCard, 'center');
        closeArtwork();
    };

    const toggleArtwork = (artwork: Artwork) => {
        if (artwork.id === openedArtwork?.id) {
            returnToArtwork(artwork);
            return;
        }
        // 작품을 옮겨 다녀도 뒤로 가기 한 번이면 목록으로 돌아갑니다.
        setSearchParams(
            (params) => {
                params.set('artwork', artwork.id);
                return params;
            },
            { replace: Boolean(openedArtwork) },
        );
    };

    const changeSort = (nextSortId: SortId) => {
        setSortId(nextSortId);
        closeArtwork();
        scrollToFirstArtwork();
    };

    const openCart = () => setIsCartOpen(true);

    const handleBuy = (artwork: Artwork) => {
        addArtwork(artwork);
        openCart();
    };

    return (
        <div
            ref={pageRef}
            className={clsx(
                '@container relative isolate w-full min-h-full text-art-ink bg-white scheme-light',
                // MallHeader의 메뉴 줄(4rem)과 아래 children 줄(3.75rem)을 더한 높이입니다.
                '[--header-height:7.75rem]',
            )}
        >
            <AnimatePresence initial={false}>
                <motion.div
                    key={wallClassName}
                    className={clsx('absolute inset-0 -z-10', wallClassName)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
                    aria-hidden="true"
                />
            </AnimatePresence>
            <h1 className="sr-only">마을 작품 구경하기</h1>
            <MallHeader cartCount={cartCount} onOpenCart={openCart}>
                <WallToolbar
                    conditions={conditions}
                    matchedArtworks={matchedArtworks}
                    artworkCount={visibleArtworks.length}
                    sortId={sortId}
                    onChangeConditions={changeConditions}
                    onChangeSort={changeSort}
                />
            </MallHeader>

            <div className={clsx('mx-auto max-w-384 px-5 pt-3 pb-24', md('px-10 pt-3 pb-32'))}>
                <motion.div
                    key={conditions.fieldIds.join()}
                    className={clsx('mt-5', md('mt-7'))}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                >
                    {visibleArtworks.length > 0 ? (
                        <ArtworkWall
                            artworks={visibleArtworks}
                            openedArtworkId={openedArtwork?.id}
                            isLastRowNatural={selectedFields.length !== 1}
                            detail={
                                openedArtwork && (
                                    <ArtworkDetail
                                        key={openedArtwork.id}
                                        artwork={openedArtwork}
                                        isInCart={isInCart(openedArtwork)}
                                        onAddToCart={() => addArtwork(openedArtwork)}
                                        onOpenCart={openCart}
                                        onBuy={() => handleBuy(openedArtwork)}
                                        onClose={() => returnToArtwork(openedArtwork)}
                                    />
                                )
                            }
                            isInCart={isInCart}
                            onToggleArtwork={toggleArtwork}
                            onAddToCart={addArtwork}
                            onOpenCart={openCart}
                        />
                    ) : (
                        <div className="py-20 flex flex-col items-center text-center">
                            <p className="text-lg font-bold break-keep">조건에 맞는 작품이 없습니다</p>
                            <p className="mt-1 text-base leading-relaxed text-art-muted break-keep">
                                {hasMatchInOtherFields
                                    ? `다른 유형에는 맞는 작품이 ${matchedArtworks.length}점 있습니다.`
                                    : '작품이나 작가 이름, 유화나 펜 같은 재료로 찾아보세요.'}
                            </p>
                            <button
                                className="mt-6 h-12 px-6 rounded-full border border-art-ink/40 text-base font-bold cursor-pointer transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                type="button"
                                onClick={() =>
                                    changeConditions(
                                        hasMatchInOtherFields ? { ...conditions, fieldIds: [] } : EMPTY_CONDITIONS,
                                    )
                                }
                            >
                                {hasMatchInOtherFields ? '모든 유형에서 보기' : '조건 모두 지우기'}
                            </button>
                        </div>
                    )}
                </motion.div>
            </div>

            {isCartOpen && (
                <CartPanel
                    cartLines={cartLines}
                    onChangeQuantity={changeQuantity}
                    onRemove={removeArtwork}
                    onClose={() => setIsCartOpen(false)}
                />
            )}
        </div>
    );
}
