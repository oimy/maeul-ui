import useSceneScroll from '../../../hooks/use-scene-scroll';
import GalleryPartial from './gallery';
import { GALLERY_SCENES } from './gallery/artworks';
import HeroPartial from './hero';
import LightPartial from './light';
import SceneNavigation from './scene-navigation.component';

const SCENE_NAMES = [
    '첫 화면',
    '구경하기와 등록하기',
    ...GALLERY_SCENES.map((scene) => scene.name),
    '작품이 비추는 세상',
];

export default function ArtPage() {
    const { pageRef, activeScene, goToScene } = useSceneScroll();

    return (
        <div ref={pageRef} className="w-full text-art-ink bg-white overflow-x-clip">
            <HeroPartial isLeft={activeScene > 0} onLeave={() => goToScene(1)} onEnterGallery={() => goToScene(2)} />
            <GalleryPartial />
            <LightPartial />
            <SceneNavigation sceneNames={SCENE_NAMES} activeScene={activeScene} onSelectScene={goToScene} />
        </div>
    );
}
