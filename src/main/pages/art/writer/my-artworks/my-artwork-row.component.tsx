import { lg, md } from '@css/container';
import { FIELD_OPTIONS } from '@pages/art/mall/field-options';
import { formatPrice } from '@pages/art/mall/price';
import clsx from 'clsx';
import { CircleCheck, Hourglass, Store } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';
import { type ArtworkStatus, getArtworkStatus, getSoldPrice, type MyArtwork } from './artworks';

const STATUS_LABELS = {
    reviewing: { name: '확인 중', Icon: Hourglass, className: 'bg-[#fbeabf]' },
    onSale: { name: '판매 중', Icon: Store, className: 'bg-[#d6ecdc]' },
    soldOut: { name: '판매 완료', Icon: CircleCheck, className: 'bg-[#e4d9f3]' },
} satisfies Record<ArtworkStatus, object>;

const formatDate = (date: string) => {
    const [year, month, day] = date.split('-').map(Number);
    return `${year}년 ${month}월 ${day}일`;
};

interface MyArtworkRowProps {
    artwork: MyArtwork;
    onRemove: () => void;
}

export default function MyArtworkRow({ artwork, onRemove }: MyArtworkRowProps) {
    const [isConfirmingRemoval, setIsConfirmingRemoval] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const status = getArtworkStatus(artwork);
    const { name: statusName, Icon: StatusIcon, className: statusClassName } = STATUS_LABELS[status];
    const field = FIELD_OPTIONS.find(({ id }) => id === artwork.fieldId);

    return (
        <motion.li
            className={clsx(
                'py-8 grid gap-5',
                md('grid-cols-[15rem_1fr] gap-x-8'),
                lg('grid-cols-[17rem_1fr_20rem] gap-x-10'),
            )}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
        >
            <div className={clsx('h-60 p-6 flex items-center justify-center', field?.wallClassName)}>
                <img
                    className="max-w-full max-h-full w-auto h-auto object-contain shadow-[0_2px_4px_rgb(32_48_47/18%),0_12px_22px_rgb(32_48_47/18%)]"
                    src={artwork.image}
                    alt={artwork.imageAlt}
                    width={artwork.imageWidth}
                    height={artwork.imageHeight}
                />
            </div>
            <div className="min-w-0">
                <p
                    className={clsx(
                        'w-fit px-3 py-1 flex items-center gap-1.5 rounded-full text-sm font-bold',
                        statusClassName,
                    )}
                >
                    <StatusIcon className="size-4" aria-hidden="true" />
                    {statusName}
                </p>
                <h2 className="mt-3 text-xl font-bold leading-snug wrap-anywhere">{artwork.title}</h2>
                <p className="mt-1 text-base leading-relaxed text-art-muted wrap-anywhere">
                    {field?.name}, {artwork.material}, {artwork.size}
                </p>
                <p className="mt-3 text-base leading-relaxed break-keep wrap-anywhere">{artwork.description}</p>
                <p className="mt-3 text-sm text-art-muted">{formatDate(artwork.registeredDate)} 등록</p>
            </div>
            <div className={clsx('min-w-0', md('col-start-2'), lg('col-start-auto'))}>
                <p className="text-xl font-bold leading-snug">
                    {formatPrice(artwork.price)}
                    {status !== 'soldOut' && (
                        <span className="ml-2 text-base font-normal text-art-muted">{artwork.stockCount}점 남음</span>
                    )}
                </p>
                {artwork.sales.length > 0 && (
                    <>
                        <h3 className="mt-4 text-base font-bold">판매 기록</h3>
                        <ul className="mt-1 text-base leading-loose">
                            {artwork.sales.map(({ id, soldDate, quantity }) => (
                                <li key={id} className="flex flex-wrap justify-between gap-x-3">
                                    <span>
                                        {formatDate(soldDate)} <span className="text-art-muted">{quantity}점</span>
                                    </span>
                                    <span>{formatPrice(quantity * artwork.price)}</span>
                                </li>
                            ))}
                        </ul>
                        {artwork.sales.length > 1 && (
                            <p className="mt-1 pt-1 flex justify-between gap-3 border-t border-art-ink/12 text-base font-bold leading-loose">
                                <span>합계</span>
                                <span>{formatPrice(getSoldPrice(artwork))}</span>
                            </p>
                        )}
                    </>
                )}
                {status === 'onSale' && (
                    <Link
                        className="mt-4 w-fit h-11 px-5 flex items-center rounded-full border border-art-ink/40 text-base font-bold transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                        to={`/mall?artwork=${artwork.id}`}
                    >
                        전시에서 보기
                    </Link>
                )}
                {status === 'reviewing' && (
                    <>
                        <p className="mt-3 text-base leading-relaxed text-art-muted break-keep">
                            확인을 마치면 전시에 걸립니다.
                        </p>
                        {isConfirmingRemoval ? (
                            <div className="mt-3">
                                <p className="text-base font-bold break-keep">등록을 취소하고 작품을 지울까요?</p>
                                <div className="mt-2 flex gap-2">
                                    <button
                                        className="h-11 px-5 rounded-full text-base font-bold text-white bg-[#b3261e] cursor-pointer transition-colors hover:bg-[#8f1d17] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                        type="button"
                                        onClick={onRemove}
                                    >
                                        작품 지우기
                                    </button>
                                    <button
                                        className="h-11 px-5 rounded-full border border-art-ink/40 text-base font-bold cursor-pointer transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                        type="button"
                                        // 눌렀던 버튼이 사라지므로 안전한 선택지로 포커스를 옮깁니다.
                                        autoFocus
                                        onClick={() => setIsConfirmingRemoval(false)}
                                    >
                                        그대로 두기
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                className="mt-3 h-11 px-5 rounded-full border border-art-ink/40 text-base font-bold cursor-pointer transition-colors hover:border-art-ink hover:bg-art-ink/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink motion-reduce:transition-none"
                                type="button"
                                onClick={() => setIsConfirmingRemoval(true)}
                            >
                                등록 취소
                            </button>
                        )}
                    </>
                )}
            </div>
        </motion.li>
    );
}
