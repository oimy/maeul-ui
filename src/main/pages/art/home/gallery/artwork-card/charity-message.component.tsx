import clsx from 'clsx';
import type { Artwork } from '../artworks';

const HIGHLIGHT_START_SECONDS = 1.3;
// 카드가 다 뒤집힌 뒤에 형광펜을 지워, 뒷면이 보이는 동안 사라지지 않게 합니다.
const CARD_FLIP_SECONDS = 0.8;
const HIGHLIGHT_INTERVAL_SECONDS = 0.45;

export default function CharityMessage({ artwork, isVisible }: { artwork: Artwork; isVisible: boolean }) {
    // 괄호를 묶어 나누면 홀수 번째 조각이 항상 강조할 부분입니다.
    const messageParts = artwork.charityMessage.split(/\[(.+?)\]/);

    return (
        <p className="max-w-160 font-['Nanum_Myeongjo',serif] text-[clamp(1.25rem,6.5cqmin,2.25rem)] leading-normal text-center text-balance break-keep">
            {artwork.artistName}의 <span className="whitespace-nowrap">〈{artwork.title}〉</span>{' '}
            {messageParts.map((messagePart, partIndex) =>
                partIndex % 2 === 0 ? (
                    messagePart
                ) : (
                    <strong
                        key={messagePart}
                        className={clsx(
                            'box-decoration-clone px-0.5 font-bold bg-linear-to-r from-[#ffd84d]/75 to-[#ffb84d]/75 bg-no-repeat bg-position-[0_88%]',
                            'transition-[background-size] ease-out motion-reduce:transition-none',
                            isVisible ? 'bg-size-[100%_42%] duration-500' : 'bg-size-[0%_42%] duration-0',
                        )}
                        style={{
                            transitionDelay: isVisible
                                ? `${HIGHLIGHT_START_SECONDS + ((partIndex - 1) / 2) * HIGHLIGHT_INTERVAL_SECONDS}s`
                                : `${CARD_FLIP_SECONDS}s`,
                        }}
                    >
                        {messagePart}
                    </strong>
                ),
            )}
        </p>
    );
}
