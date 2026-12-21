import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import FabricHomePage0 from './steps/fabric-home.0.partial';
import FabricHomePage1 from './steps/fabric-home.1.partial';
import FabricHomePage2 from './steps/fabric-home.2.partial';

const STEP_PAGES = [<FabricHomePage0 />, <FabricHomePage1 />, <FabricHomePage2 />];
const STEP_NAMES = ['1단계', '2단계', '3단계'] as const;

export default function FabricPage() {
    const [activeStep, setActiveStep] = useState(2);
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="min-h-screen w-full">
            <nav
                className="sticky top-0 z-50 flex h-14 items-center justify-center border-b border-[#d9ddd3]/80 bg-[#fbfaf6]/90 px-4 backdrop-blur-md"
                aria-label="홈페이지 개선 단계"
            >
                <span className="text-sm mr-3">패브릭 홈페이지 샘플</span>
                <div className="flex rounded-full border border-[#d9ddd3] bg-white/80 p-1 shadow-sm">
                    {STEP_NAMES.map((name, stepIndex) => (
                        <button
                            className={`rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                                activeStep === stepIndex
                                    ? 'bg-[#30382f] text-white'
                                    : 'text-[#62685f] hover:bg-[#eef0ea]'
                            }`}
                            type="button"
                            key={name}
                            aria-current={activeStep === stepIndex ? 'step' : undefined}
                            onClick={() => setActiveStep(stepIndex)}
                        >
                            {name}
                        </button>
                    ))}
                </div>
                <span className="text-xs text-gray-600 ml-3">(단계를 자유롭게 바꿔보세요)</span>
            </nav>

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={activeStep}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: 'easeOut' }}
                >
                    {STEP_PAGES[activeStep]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
