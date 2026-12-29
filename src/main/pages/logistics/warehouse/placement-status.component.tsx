import clsx from 'clsx';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';

interface PlacementStatusProps {
    tone: 'guide' | 'placeable' | 'blocked';
    message: string;
}

const TONES = {
    guide: { Icon: Info, className: 'text-[#1f2d3d] bg-white' },
    placeable: { Icon: CircleCheck, className: 'text-[#0f5a3c] bg-[#e2f6ec]' },
    blocked: { Icon: CircleAlert, className: 'text-[#8c1d18] bg-[#fdeceb]' },
};

export default function PlacementStatus({ tone, message }: PlacementStatusProps) {
    const { Icon, className } = TONES[tone];

    return (
        <p
            className={clsx(
                'w-fit max-w-full px-4 py-2.5 flex items-start gap-2 rounded-2xl text-base font-semibold leading-relaxed break-keep shadow-[0_4px_16px_rgb(31_45_61/12%)]',
                className,
            )}
            role="status"
        >
            <Icon className="shrink-0 mt-0.5 size-5" aria-hidden="true" />
            {message}
        </p>
    );
}
