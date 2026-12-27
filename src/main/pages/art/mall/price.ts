export const FREE_SHIPPING_THRESHOLD = 100_000;
const SHIPPING_FEE = 4_000;

export const formatPrice = (price: number) => `${price.toLocaleString('ko-KR')}원`;

/** 택배로 보내는 작품의 금액만 넘기면 배송비를 계산합니다. */
export const getShippingFee = (parcelPrice: number) =>
    parcelPrice === 0 || parcelPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
