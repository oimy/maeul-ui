import { Info, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import MallDialog from './mall-dialog.component';
import { formatPrice, FREE_SHIPPING_THRESHOLD, getShippingFee } from './price';
import type { CartLine } from './use-cart';

interface CartPanelProps {
    cartLines: CartLine[];
    onChangeQuantity: (artworkId: string, quantity: number) => void;
    onRemove: (artworkId: string) => void;
    onClose: () => void;
}

const TITLE_ID = 'mall-cart-title';

const sumPrices = (cartLines: CartLine[]) =>
    cartLines.reduce((totalPrice, { artwork, quantity }) => totalPrice + artwork.price * quantity, 0);

function QuantityControl({ line, onChange }: { line: CartLine; onChange: (quantity: number) => void }) {
    const { artwork, quantity } = line;

    return (
        <div className="flex items-center rounded-full border border-art-ink/25" role="group" aria-label="수량">
            <button
                className="size-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-art-ink/6 disabled:opacity-35 disabled:cursor-default focus-visible:outline-3 focus-visible:outline-art-ink"
                type="button"
                aria-label={`${artwork.title} 수량 줄이기`}
                disabled={quantity <= 1}
                onClick={() => onChange(quantity - 1)}
            >
                <Minus className="size-4" aria-hidden="true" />
            </button>
            <span className="min-w-6 text-center text-base" aria-live="polite">
                {quantity}
            </span>
            <button
                className="size-10 flex items-center justify-center rounded-full cursor-pointer hover:bg-art-ink/6 disabled:opacity-35 disabled:cursor-default focus-visible:outline-3 focus-visible:outline-art-ink"
                type="button"
                aria-label={`${artwork.title} 수량 늘리기`}
                disabled={quantity >= artwork.stockCount}
                onClick={() => onChange(quantity + 1)}
            >
                <Plus className="size-4" aria-hidden="true" />
            </button>
        </div>
    );
}

export default function CartPanel({ cartLines, onChangeQuantity, onRemove, onClose }: CartPanelProps) {
    const [isPurchaseRequested, setIsPurchaseRequested] = useState(false);
    const artworkPrice = sumPrices(cartLines);
    const shippingFee = getShippingFee(sumPrices(cartLines.filter(({ artwork }) => artwork.delivery === 'parcel')));

    return (
        <MallDialog
            className="ml-auto mr-0 my-0 w-full max-w-md h-dvh max-h-none starting:open:translate-x-10"
            titleId={TITLE_ID}
            closeLabel="장바구니 닫기"
            onClose={onClose}
        >
            <div className="h-full flex flex-col">
                <h2 id={TITLE_ID} className="px-6 pt-5 pb-4 text-xl font-bold leading-snug">
                    장바구니
                </h2>
                {cartLines.length === 0 ? (
                    <div className="flex-1 px-6 pb-20 flex flex-col items-center justify-center text-center">
                        <ShoppingBag className="size-10 text-art-muted" strokeWidth={1.4} aria-hidden="true" />
                        <p className="mt-4 text-lg font-bold">아직 담은 작품이 없습니다</p>
                        <p className="mt-1 text-base leading-relaxed text-art-muted break-keep">
                            벽에 걸어 두고 싶은 작품을 찾아보세요.
                        </p>
                        <button
                            className="mt-6 h-12 px-6 rounded-full border border-art-ink/40 text-base font-bold cursor-pointer transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                            type="button"
                            onClick={onClose}
                        >
                            작품 둘러보기
                        </button>
                    </div>
                ) : (
                    <>
                        <ul className="flex-1 px-6 overflow-y-auto overscroll-contain divide-y divide-art-ink/12">
                            {cartLines.map((line) => {
                                const { artwork, quantity } = line;
                                return (
                                    <li key={artwork.id} className="py-4 flex gap-4">
                                        <img
                                            className="shrink-0 size-22 object-cover"
                                            src={artwork.image}
                                            alt=""
                                            width={artwork.imageWidth}
                                            height={artwork.imageHeight}
                                        />
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-base font-bold leading-snug break-keep">
                                                {artwork.title}
                                            </h3>
                                            <p className="mt-0.5 text-sm text-art-muted break-keep">
                                                {artwork.artistName}, {artwork.field.name}
                                            </p>
                                            <p className="mt-1 text-base font-bold">
                                                {formatPrice(artwork.price * quantity)}
                                            </p>
                                            <div className="mt-2 flex items-center justify-between">
                                                {artwork.stockCount > 1 ? (
                                                    <QuantityControl
                                                        line={line}
                                                        onChange={(nextQuantity) =>
                                                            onChangeQuantity(artwork.id, nextQuantity)
                                                        }
                                                    />
                                                ) : (
                                                    <span className="text-sm text-art-muted">단 한 점</span>
                                                )}
                                                <button
                                                    className="size-10 -mr-2 flex items-center justify-center rounded-full text-art-muted cursor-pointer transition-colors hover:text-art-ink hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                                                    type="button"
                                                    aria-label={`${artwork.title} 장바구니에서 빼기`}
                                                    onClick={() => onRemove(artwork.id)}
                                                >
                                                    <Trash2 className="size-5" aria-hidden="true" />
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <div className="px-6 pt-4 pb-6 border-t border-art-ink/12">
                            <dl className="flex flex-col gap-1.5 text-base">
                                <div className="flex justify-between">
                                    <dt className="text-art-muted">작품 금액</dt>
                                    <dd>{formatPrice(artworkPrice)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-art-muted">배송비</dt>
                                    <dd>{shippingFee ? formatPrice(shippingFee) : '무료'}</dd>
                                </div>
                                <div className="mt-1 flex items-baseline justify-between font-bold">
                                    <dt>결제할 금액</dt>
                                    <dd className="text-2xl">{formatPrice(artworkPrice + shippingFee)}</dd>
                                </div>
                            </dl>
                            {shippingFee > 0 && (
                                <p className="mt-1 text-sm text-art-muted break-keep">
                                    택배로 받는 작품이 {formatPrice(FREE_SHIPPING_THRESHOLD)} 이상이면 무료로 보내드립니다.
                                </p>
                            )}
                            <button
                                className="mt-4 w-full h-13 rounded-full text-lg font-bold bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer transition duration-200 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-98 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                type="button"
                                onClick={() => setIsPurchaseRequested(true)}
                            >
                                구매하기
                            </button>
                            <p className="text-base leading-relaxed break-keep" role="status">
                                {isPurchaseRequested && (
                                    <span className="mt-3 px-4 py-3 flex items-start gap-2 rounded-xl bg-[#e3f5f1]">
                                        <Info className="shrink-0 size-4 mt-1" aria-hidden="true" />
                                        아직 결제를 준비하고 있어 주문되지 않았습니다. 담은 작품은 장바구니에 그대로
                                        남아 있습니다.
                                    </span>
                                )}
                            </p>
                        </div>
                    </>
                )}
            </div>
        </MallDialog>
    );
}
