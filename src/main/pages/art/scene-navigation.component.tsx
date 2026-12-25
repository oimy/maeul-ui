import clsx from 'clsx';

interface SceneNavigationProps {
    sceneNames: string[];
    activeScene: number;
    onSelectScene: (sceneIndex: number) => void;
}

// 첫 화면과 그다음 화면, 마지막 화면은 배경이 어두워 흰색으로 표시합니다.
const DARK_SCENE_COUNT = 2;

export default function SceneNavigation({ sceneNames, activeScene, onSelectScene }: SceneNavigationProps) {
    const isOnDark = activeScene < DARK_SCENE_COUNT || activeScene === sceneNames.length - 1;

    return (
        <nav className="fixed right-0 md:right-4 top-1/2 z-10 -translate-y-1/2" aria-label="장면 이동">
            <ul>
                {sceneNames.map((sceneName, sceneIndex) => (
                    <li key={sceneName}>
                        <button
                            className={clsx(
                                'group w-5 md:w-8 h-8 flex items-center justify-center focus-visible:outline-3 focus-visible:-outline-offset-2',
                                isOnDark
                                    ? 'text-white focus-visible:outline-white'
                                    : 'text-art-ink focus-visible:outline-art-ink',
                            )}
                            type="button"
                            aria-label={sceneName}
                            aria-current={activeScene === sceneIndex ? 'true' : undefined}
                            onClick={() => onSelectScene(sceneIndex)}
                        >
                            <span
                                className={clsx(
                                    'w-2 h-6 bg-current rounded-full transition duration-300 group-hover:opacity-100 motion-reduce:transition-none',
                                    activeScene === sceneIndex ? 'scale-y-100' : 'scale-y-[0.34] opacity-60',
                                )}
                            />
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
