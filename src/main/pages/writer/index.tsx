import { toast } from '@components/toast';
import { md } from '@css/container';
import clsx from 'clsx';
import { useRef } from 'react';
import { useSearchParams } from 'react-router';
import { DEMO_ACCOUNT } from './account';
import ArtworkForm from './artwork-form';
import LoginForm from './login-form.component';
import MyArtworks from './my-artworks';
import type { MyArtwork } from './my-artworks/artworks';
import useMyArtworks from './my-artworks/use-my-artworks';
import { getPanelId, getTabId, type StudioTabId } from './studio-tabs';
import StudioTabs from './studio-tabs.component';
import useSession from './use-session';
import WriterHeader from './writer-header.component';

export default function WriterPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const { isLoggedIn, logIn, logOut } = useSession();
    const { artworks, addArtwork, removeArtwork } = useMyArtworks();
    const activeTabId: StudioTabId = searchParams.get('tab') === 'mine' ? 'mine' : 'new';

    const changeTab = (tabId: StudioTabId) => {
        setSearchParams({ tab: tabId }, { replace: true });
        pageRef.current?.scrollIntoView();
    };

    const handleSubmitArtwork = (artwork: MyArtwork) => {
        const isStored = addArtwork(artwork);
        changeTab('mine');
        // 숨겨지는 폼 대신, 새 작품이 놓인 탭에서 이어서 움직이게 합니다.
        document.getElementById(getTabId('mine'))?.focus();
        if (isStored) {
            toast.success(`'${artwork.title}' 작품을 올렸습니다.`);
        } else {
            toast.warn('작품을 올렸지만 브라우저 저장 공간이 부족해, 새로고침하면 사라집니다.');
        }
    };

    const handleRemoveArtwork = (artwork: MyArtwork) => {
        removeArtwork(artwork.id);
        document.getElementById(getTabId('mine'))?.focus();
        toast.info(`'${artwork.title}' 등록을 취소했습니다.`);
    };

    return (
        <div ref={pageRef} className="w-full min-h-full flex flex-col text-art-ink bg-white scheme-light">
            {isLoggedIn ? (
                <>
                    <WriterHeader
                        accountMenu={
                            <div className={clsx('flex items-center gap-1 whitespace-nowrap', md('gap-3'))}>
                                <p className="text-base">
                                    <span className="max-md:hidden mr-3 text-gray-600">예술하기 좋은 날이에요 😄</span>
                                    <span className="font-bold">{DEMO_ACCOUNT.artistName}</span> 작가님.
                                </p>
                                <button
                                    className="h-11 px-3 rounded-full text-base text-art-muted cursor-pointer transition-colors hover:bg-art-ink/6 focus-visible:outline-3 focus-visible:outline-art-ink motion-reduce:transition-none"
                                    type="button"
                                    onClick={logOut}
                                >
                                    로그아웃
                                </button>
                            </div>
                        }
                    >
                        <StudioTabs activeTabId={activeTabId} artworkCount={artworks.length} onChangeTab={changeTab} />
                    </WriterHeader>
                    {/* 탭을 오가도 쓰던 내용이 남도록 폼은 없애지 않고 숨깁니다. */}
                    <div
                        id={getPanelId('new')}
                        className="flex-1 flex flex-col"
                        role="tabpanel"
                        aria-labelledby={getTabId('new')}
                        hidden={activeTabId !== 'new'}
                    >
                        <ArtworkForm artistName={DEMO_ACCOUNT.artistName} onSubmitArtwork={handleSubmitArtwork} />
                    </div>
                    <div
                        id={getPanelId('mine')}
                        className="flex-1"
                        role="tabpanel"
                        aria-labelledby={getTabId('mine')}
                        hidden={activeTabId !== 'mine'}
                    >
                        <MyArtworks
                            artworks={artworks}
                            onRemoveArtwork={handleRemoveArtwork}
                            onStartNewArtwork={() => changeTab('new')}
                        />
                    </div>
                </>
            ) : (
                <>
                    <WriterHeader />
                    <LoginForm onLogIn={logIn} />
                </>
            )}
        </div>
    );
}
