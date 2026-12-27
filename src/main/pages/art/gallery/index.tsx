import { lg, md } from '@css/container';
import clsx from 'clsx';
import { useState } from 'react';
import ArtworkCard from './artwork-card';
import { GALLERY_SCENES } from './artworks';
import BrushTrail from './brush-trail.component';
import FieldNote from './field-note.component';
import { NARROW_TRAIL, WIDE_TRAIL } from './trails';

export default function GalleryPartial() {
    const [passedArtworkIds, setPassedArtworkIds] = useState<string[]>([]);

    const handlePassArtwork = (artworkId: string) =>
        setPassedArtworkIds((passedIds) => (passedIds.includes(artworkId) ? passedIds : [...passedIds, artworkId]));

    return (
        <section id="gallery" className="relative isolate w-full overflow-y-clip" aria-labelledby="gallery-title">
            <BrushTrail
                className="absolute inset-0 -z-10 w-full h-full lg:hidden"
                trail={NARROW_TRAIL}
                sceneCount={GALLERY_SCENES.length}
                onPassLandmark={handlePassArtwork}
            />
            <BrushTrail
                className="absolute inset-0 -z-10 w-full h-full max-lg:hidden"
                trail={WIDE_TRAIL}
                sceneCount={GALLERY_SCENES.length}
                onPassLandmark={handlePassArtwork}
            />
            <div className="sticky top-0 z-10 h-0 pointer-events-none">
                <header className={clsx('px-5 pt-4 pb-10', md('px-14'), lg('px-[4%] flex items-baseline gap-5'))}>
                    <h2
                        id="gallery-title"
                        className={clsx('text-3xl font-bold leading-snug break-keep', md('text-4xl leading-snug'))}
                    >
                        획을 따라 걷는 전시
                    </h2>
                    <p className={clsx('text-art-muted text-base leading-relaxed break-keep', md('text-lg'))}>
                        작품을 누르면 뒷면에서 그 분야의 이야기를 볼 수 있습니다.
                    </p>
                </header>
            </div>

            {GALLERY_SCENES.map((scene) => (
                <div
                    key={scene.name}
                    data-scene
                    data-scene-clickable
                    className={clsx(
                        'relative w-full min-h-svh px-5 pt-22 pb-2 flex flex-col justify-evenly gap-4 cursor-pointer',
                        md('px-14 pt-22 pb-0 gap-3'),
                        lg('min-h-[max(100svh,36rem)] px-[4%] pt-11 pb-0 flex-row items-start justify-between'),
                    )}
                >
                    <ul className="contents">
                        {scene.artworks.map((artwork) => (
                            <li
                                key={artwork.id}
                                className={clsx(
                                    'group/artwork relative w-full max-w-lg even:ml-auto',
                                    md('max-w-[38.4rem]'),
                                    lg('shrink-0 max-w-none even:ml-0'),
                                    artwork.placementClassName,
                                )}
                            >
                                <FieldNote artwork={artwork} isPassed={passedArtworkIds.includes(artwork.id)} />
                                <ArtworkCard artwork={artwork} />
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>
    );
}
