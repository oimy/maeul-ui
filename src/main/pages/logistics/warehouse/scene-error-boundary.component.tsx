import { Component, type ReactNode } from 'react';

interface SceneErrorBoundaryProps {
    children: ReactNode;
}

/** 3D 화면을 내려받지 못하거나 그리지 못해도 페이지 전체가 사라지지 않게 합니다. */
export default class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, { hasError: boolean }> {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (!this.state.hasError) return this.props.children;
        return (
            <div
                className="w-full h-full px-5 flex flex-col items-center justify-center gap-4 text-center"
                role="alert"
            >
                <p className="text-lg leading-relaxed break-keep">
                    3D 화면을 불러오지 못했습니다. 배치한 내용은 저장되어 있으니 다시 불러와 주세요.
                </p>
                <button
                    className="h-13 px-6 rounded-full text-base font-bold bg-white cursor-pointer transition-colors hover:bg-[#f3f8ff] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                    type="button"
                    onClick={() => window.location.reload()}
                >
                    다시 불러오기
                </button>
            </div>
        );
    }
}
