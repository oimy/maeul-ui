import bakeryWebsiteImage from '@assets/artworks/bakery-website.jpg';
import flowerVaseImage from '@assets/artworks/flower-vase.jpg';
import mistyMountainsImage from '@assets/artworks/misty-mountains.jpg';
import moonlitPondImage from '@assets/artworks/moonlit-pond.jpg';
import wheatFieldImage from '@assets/artworks/wheat-field.jpg';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { formatPrice } from './price';
import type { ServiceId } from './services';

const SAMPLE_BIDS = [
    { bidder: '봄**', price: 365_000, time: '방금 전' },
    { bidder: '느티**', price: 355_000, time: '2분 전' },
    { bidder: '하루**', price: 340_000, time: '9분 전' },
];

const SAMPLE_DONATIONS = [
    { title: '첫 산행', image: mistyMountainsImage, donatedPrice: 18_000, destination: '어린이 수채화 수업' },
    { title: '밀밭 사잇길', image: wheatFieldImage, donatedPrice: 23_000, destination: '어르신 파스텔 교실' },
    { title: '볕드는 오븐', image: bakeryWebsiteImage, donatedPrice: 89_000, destination: '동네 가게 홈페이지' },
];

function WeeklyArtistPreview() {
    return (
        <div className="flex items-stretch bg-linear-to-br from-[#f8f3fc] to-[#e4d9f3]">
            <img className="w-2/5 object-cover" src={moonlitPondImage} alt="" width={960} height={1200} />
            <div className="flex-1 p-5 flex flex-col justify-center">
                <p className="text-sm text-art-muted">12호, 파스텔 작가 한유나</p>
                <p className="mt-2 font-['Nanum_Myeongjo',serif] text-xl font-extrabold leading-relaxed break-keep">
                    “퇴근하고 불을 끄면 그때부터 색이 보여요”
                </p>
                <p className="mt-2 text-base leading-relaxed break-keep">
                    낮에는 회계 일을 하고 밤에는 연못을 그리는 작가의 부엌 작업실에 다녀왔습니다.
                </p>
            </div>
        </div>
    );
}

function LiveAuctionPreview() {
    return (
        <div className="flex items-stretch bg-linear-to-br from-[#fff5ea] to-[#fbdfcc]">
            <img className="w-2/5 object-cover" src={flowerVaseImage} alt="" width={960} height={1200} />
            <div className="flex-1 p-5">
                <p className="text-base font-bold">식탁에 온 봄</p>
                <p className="mt-2 text-sm text-art-muted">현재 가격</p>
                <p className="text-2xl font-bold leading-snug">{formatPrice(SAMPLE_BIDS[0].price)}</p>
                <p className="mt-1 text-sm text-art-muted">마감까지 2시간 14분</p>
                <ul className="mt-3 pt-3 flex flex-col gap-1 border-t border-art-ink/15 text-sm">
                    {SAMPLE_BIDS.map(({ bidder, price, time }) => (
                        <li key={bidder} className="flex flex-wrap justify-between gap-x-3">
                            <span>
                                {bidder} <span className="text-art-muted">{time}</span>
                            </span>
                            <span>{formatPrice(price)}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function WarmArtPreview() {
    return (
        <ul className="px-5 py-2 bg-linear-to-br from-[#eef8f7] to-[#cfe8e6] divide-y divide-art-ink/12">
            {SAMPLE_DONATIONS.map(({ title, image, donatedPrice, destination }) => (
                <li key={title} className="py-3 flex items-center gap-3">
                    <img className="shrink-0 size-13 object-cover" src={image} alt="" width={900} height={900} />
                    <div className="min-w-0 flex-1">
                        <p className="text-base font-bold leading-snug">{title}</p>
                        <p className="text-sm">{formatPrice(donatedPrice)} 전달</p>
                    </div>
                    <ArrowRight className="shrink-0 size-4 text-art-muted" aria-hidden="true" />
                    <p className="flex-1 text-base leading-snug break-keep">{destination}</p>
                </li>
            ))}
        </ul>
    );
}

const PREVIEWS = {
    'weekly-artist': <WeeklyArtistPreview />,
    'live-auction': <LiveAuctionPreview />,
    'warm-art': <WarmArtPreview />,
} satisfies Record<ServiceId, ReactNode>;

/** 서비스가 열리면 어떤 모습일지 지어낸 내용으로 보여줍니다. */
export default function ServicePreview({ serviceId }: { serviceId: ServiceId }) {
    return (
        <figure>
            <div className="overflow-hidden rounded-2xl">{PREVIEWS[serviceId]}</div>
            <figcaption className="mt-2 text-sm text-art-muted">
                이해를 돕기 위한 예시 화면이며 실제 내용이 아닙니다.
            </figcaption>
        </figure>
    );
}
