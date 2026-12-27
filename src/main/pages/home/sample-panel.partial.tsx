import { lg, md } from '@css/container';
import clsx from 'clsx';
import SampleCard, { Sample } from './sample-card.component';

export default function SamplePanelPartial({
    title,
    subtitles,
    samples,
}: {
    title: string;
    subtitles: string[];
    samples: Sample[];
}) {
    return (
        <div className={clsx('w-full mx-auto pt-7 pb-7', md('pt-8 pb-10'))}>
            <header className={clsx('flex flex-col gap-1')}>
                <h2
                    className={clsx(
                        'text-3xl font-bold leading-tight tracking-tight break-keep mb-5',
                        lg('text-4xl leading-tight'),
                    )}
                >
                    {title}
                </h2>
                {subtitles.map((subtitle) => (
                    <p key={subtitle} className="text-[#536074] text-lg leading-relaxed break-keep">
                        {subtitle}
                    </p>
                ))}
            </header>

            <section className={clsx('mt-7', md('mt-8'))} aria-label={`${title} 샘플 목록`}>
                <ul className={clsx('grid gap-12', md('grid-cols-2 gap-8'), lg('grid-cols-3'))}>
                    {samples.map((sample) => (
                        <li key={sample.path}>
                            <SampleCard sample={sample} />
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
