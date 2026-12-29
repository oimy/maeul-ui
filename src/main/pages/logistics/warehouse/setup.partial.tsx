import { lg, md } from '@css/container';
import clsx from 'clsx';
import { useState } from 'react';
import PlanUploadButton from './plan-upload-button.component';
import SizeForm from './size-form.component';
import { DEFAULT_SIZE, type WarehouseSize } from './warehouse';
import WarehouseSketch from './warehouse-sketch.component';

interface SetupPartialProps {
    onCreate: (size: WarehouseSize) => void;
    onUploadPlan: (file: File) => void;
}

export default function SetupPartial({ onCreate, onUploadPlan }: SetupPartialProps) {
    const [previewedSize, setPreviewedSize] = useState(DEFAULT_SIZE);

    return (
        <div className="w-full min-h-full flex items-center text-[#1f2d3d] bg-linear-to-br from-[#e4eefa] via-[#f3f6fa] to-[#ffeadb] scheme-light">
            <div
                className={clsx(
                    'w-full max-w-6xl mx-auto px-5 py-10 grid gap-8 items-center',
                    md('px-10'),
                    lg('grid-cols-[5fr_6fr] gap-16'),
                )}
            >
                <div>
                    <h1 className={clsx('text-4xl font-bold leading-tight break-keep', md('text-5xl leading-tight'))}>
                        물류 창고 설계
                    </h1>
                    <p className="mt-5 mb-8 text-lg leading-relaxed break-keep">
                        창고 안쪽 크기를 입력하면 3D 공간을 만들어 드립니다. 랙을 놓을 때마다 지게차가 지나갈 수 있는지,
                        물건을 넣고 뺄 공간이 있는지 확인합니다.
                    </p>
                    <SizeForm
                        defaultSize={DEFAULT_SIZE}
                        submitLabel="3D 창고 만들기"
                        submitClassName="mt-6 w-full h-15 rounded-full text-lg font-bold bg-linear-to-r from-[#ffc08f] to-[#ffdc92] cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-98 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                        onPreviewSize={setPreviewedSize}
                        onSubmitSize={onCreate}
                    />
                    <PlanUploadButton
                        label="저장한 설계 불러오기"
                        className="mt-3 w-full h-13 flex items-center justify-center gap-2 rounded-full text-base font-semibold cursor-pointer transition-colors hover:bg-white/70 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                        onUpload={onUploadPlan}
                    />
                </div>
                <WarehouseSketch size={previewedSize} />
            </div>
        </div>
    );
}
