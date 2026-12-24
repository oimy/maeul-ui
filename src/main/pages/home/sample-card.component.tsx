import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';

export interface Sample {
    path: string;
    name: string;
    category: string;
    description: string;
    previewImage: string;
    panelClassName: string;
}

const MotionLink = motion.create(Link);

export default function SampleCard({ sample }: { sample: Sample }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <MotionLink
            className="group block rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-[#3f6fa8]"
            to={sample.path}
            whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        >
            <div className={clsx('aspect-4/3 pt-[9%] pl-[9%] rounded-3xl overflow-hidden', sample.panelClassName)}>
                <img
                    className="w-full h-full rounded-tl-xl object-cover object-top-left shadow-[0_16px_40px_rgb(38_48_66/18%)] origin-bottom-right transition-transform duration-500 ease-out group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-105"
                    src={sample.previewImage}
                    alt=""
                    width={1280}
                    height={800}
                />
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold break-keep">{sample.name}</h2>
                    <p className="mt-2 text-[#536074] text-base leading-relaxed break-keep">
                        <span className="text-[#263042] font-semibold">{sample.category}</span> · {sample.description}
                    </p>
                </div>
                <span className="size-11 flex shrink-0 items-center justify-center rounded-full border border-[#c5d0de] transition-colors group-hover:border-[#263042] group-hover:bg-[#263042] group-hover:text-white motion-reduce:transition-none">
                    <ArrowRight className="size-5" aria-hidden="true" />
                </span>
            </div>
        </MotionLink>
    );
}
