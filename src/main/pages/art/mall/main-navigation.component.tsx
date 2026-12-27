import { max_md, md } from '@css/container';
import clsx from 'clsx';
import { Hourglass, Menu, X } from 'lucide-react';
import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import MallDialog from './mall-dialog.component';
import ServicePreview from './service-preview.component';
import { type ServiceId, UPCOMING_SERVICES } from './services';

const TITLE_ID = 'mall-service-title';

export default function MainNavigation({ className }: { className: string }) {
    const navigationRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const menuId = useId();
    /** md부터는 메뉴가 늘 펼쳐져 있어 모바일에서만 쓰입니다. */
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openedServiceId, setOpenedServiceId] = useState<ServiceId | null>(null);
    const openedService = UPCOMING_SERVICES.find(({ id }) => id === openedServiceId);

    useEffect(() => {
        if (!isMenuOpen) return;
        const handlePointerDown = (event: PointerEvent) => {
            if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) setIsMenuOpen(false);
        };
        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, [isMenuOpen]);

    // 접히면서 사라지는 메뉴 대신, 늘 보이는 메뉴 버튼으로 포커스를 돌려놓습니다.
    const closeMenu = () => {
        if (!isMenuOpen) return;
        menuButtonRef.current?.focus();
        setIsMenuOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') closeMenu();
    };

    const openService = (serviceId: ServiceId) => {
        closeMenu();
        setOpenedServiceId(serviceId);
    };

    const closeService = () => setOpenedServiceId(null);

    return (
        <nav ref={navigationRef} className={className} aria-label="마을 서비스" onKeyDown={handleKeyDown}>
            <button
                ref={menuButtonRef}
                className="md:hidden size-11 flex items-center justify-center rounded-full cursor-pointer transition-colors hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                type="button"
                aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
                aria-expanded={isMenuOpen}
                aria-controls={menuId}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                {isMenuOpen ? (
                    <X className="size-6" aria-hidden="true" />
                ) : (
                    <Menu className="size-6" aria-hidden="true" />
                )}
            </button>
            <ul
                id={menuId}
                className={clsx(
                    max_md(
                        'absolute inset-x-0 top-16 z-10 px-3 py-2 flex-col',
                        'bg-white border-y border-art-ink/10 shadow-[0_18px_30px_rgb(32_48_47/16%)]',
                        'transition duration-200 starting:opacity-0 starting:-translate-y-2 motion-reduce:transition-none',
                    ),
                    md('flex items-center gap-2'),
                    isMenuOpen ? 'flex' : 'max-md:hidden',
                )}
            >
                <li>
                    <Link
                        className="h-12 md:h-11 px-3 flex items-center text-base font-bold whitespace-nowrap underline decoration-2 underline-offset-8 focus-visible:outline-3 focus-visible:outline-art-ink"
                        to="/mall"
                        aria-current="page"
                        onClick={closeMenu}
                    >
                        작품 전시
                    </Link>
                </li>
                {UPCOMING_SERVICES.map(({ id, name }) => (
                    <li key={id}>
                        <button
                            className="w-full h-12 md:h-11 px-3 text-left text-base whitespace-nowrap cursor-pointer decoration-2 underline-offset-8 hover:underline focus-visible:outline-3 focus-visible:outline-art-ink"
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => openService(id)}
                        >
                            {name}
                        </button>
                    </li>
                ))}
            </ul>

            {openedService && (
                <MallDialog
                    className="m-auto w-[calc(100%-1.5rem)] max-w-2xl max-h-[calc(100dvh-1.5rem)] rounded-3xl starting:open:translate-y-6"
                    titleId={TITLE_ID}
                    closeLabel={`${openedService.name} 안내 닫기`}
                    onClose={closeService}
                >
                    <div
                        className={clsx(
                            'max-h-[calc(100dvh-1.5rem)] px-6 pt-7 pb-8 overflow-y-auto overscroll-contain',
                            md('px-10 pt-10 pb-10'),
                        )}
                    >
                        <p className="w-fit px-3 py-1 flex items-center gap-1.5 rounded-full bg-[#fbeabf] text-sm font-bold">
                            <Hourglass className="size-4" aria-hidden="true" />
                            아직 준비 중인 서비스
                        </p>
                        <h2
                            id={TITLE_ID}
                            className="mt-4 font-['Nanum_Myeongjo',serif] text-3xl font-extrabold leading-snug"
                        >
                            {openedService.name}
                        </h2>
                        <p className="mt-2 text-lg font-bold leading-relaxed break-keep">{openedService.summary}</p>
                        <p className="mt-2 mb-6 text-base leading-loose break-keep">{openedService.description}</p>
                        <ServicePreview serviceId={openedService.id} />
                        <h3 className="mt-7 text-lg font-bold">이런 서비스를 만들고 있습니다</h3>
                        <dl className={clsx('mt-3 grid gap-x-8 gap-y-4', md('grid-cols-2'))}>
                            {openedService.features.map(({ name, description }) => (
                                <div key={name}>
                                    <dt className="text-base font-bold">{name}</dt>
                                    <dd className="mt-0.5 text-base leading-relaxed text-art-muted break-keep">
                                        {description}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </MallDialog>
            )}
        </nav>
    );
}
