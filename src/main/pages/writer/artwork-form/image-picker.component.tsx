import { md } from '@css/container';
import clsx from 'clsx';
import { ImagePlus, LoaderCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ChangeEvent, type DragEvent, type Ref, useState } from 'react';
import FieldError from '../field-error.component';
import {
    type ArtworkImage,
    ArtworkImageError,
    IMAGE_MAX_MEGABYTES,
    IMAGE_TYPES,
    readArtworkImage,
} from './artwork-image';

const ERROR_ID = 'artwork-image-error';

interface ImagePickerProps {
    image: ArtworkImage | null;
    inputRef: Ref<HTMLInputElement>;
    errorMessage?: string;
    onChange: (image: ArtworkImage) => void;
}

/** 빈 캔버스를 누르거나 파일을 끌어다 놓으면 그 자리에 작품이 걸립니다. */
export default function ImagePicker({ image, inputRef, errorMessage, onChange }: ImagePickerProps) {
    const [isReading, setIsReading] = useState(false);
    const [isDraggingOver, setIsDraggingOver] = useState(false);
    const [readErrorMessage, setReadErrorMessage] = useState<string>();
    const shouldReduceMotion = useReducedMotion();
    const visibleErrorMessage = readErrorMessage ?? errorMessage;

    const readFile = async (file: File | undefined) => {
        if (!file || isReading) return;
        setIsReading(true);
        setReadErrorMessage(undefined);
        try {
            onChange(await readArtworkImage(file));
        } catch (error) {
            setReadErrorMessage(
                error instanceof ArtworkImageError
                    ? error.message
                    : '이미지를 불러오지 못했습니다. 다시 시도해 주세요.',
            );
        } finally {
            setIsReading(false);
        }
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        void readFile(event.target.files?.[0]);
        // 같은 파일을 다시 골라도 change 이벤트가 일어나게 합니다.
        event.target.value = '';
    };

    const handleDragOver = (event: DragEvent) => {
        event.preventDefault();
        setIsDraggingOver(true);
    };

    const handleDrop = (event: DragEvent) => {
        event.preventDefault();
        setIsDraggingOver(false);
        void readFile(event.dataTransfer.files[0]);
    };

    return (
        <div className="w-full flex flex-col items-center">
            <label
                className={clsx(
                    'group relative block cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-offset-6 has-focus-visible:outline-art-ink',
                    !image && 'w-full max-w-60 md:max-w-80 lg:max-w-[min(28rem,45svh)]',
                )}
                onDragOver={handleDragOver}
                onDragLeave={() => setIsDraggingOver(false)}
                onDrop={handleDrop}
            >
                <span className="sr-only">{image ? '작품 이미지 바꾸기' : '작품 이미지 올리기'}</span>
                <input
                    ref={inputRef}
                    className="sr-only"
                    type="file"
                    accept={IMAGE_TYPES.join()}
                    aria-invalid={Boolean(visibleErrorMessage)}
                    aria-describedby={ERROR_ID}
                    onChange={handleChange}
                />
                {image ? (
                    <motion.img
                        key={image.url}
                        className={clsx(
                            'w-auto h-auto max-w-full max-h-[46svh] shadow-[0_2px_4px_rgb(32_48_47/18%),0_18px_34px_rgb(32_48_47/24%)]',
                            md('max-h-[62svh]'),
                        )}
                        src={image.url}
                        alt="올린 작품 미리보기"
                        width={image.width}
                        height={image.height}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -18, rotate: -2 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 160, damping: 14 }}
                    />
                ) : (
                    <span
                        className={clsx(
                            'w-full aspect-4/5 p-4 flex bg-[#fffaf1] shadow-[0_2px_4px_rgb(32_48_47/14%),0_18px_34px_rgb(32_48_47/18%)]',
                            'transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0',
                        )}
                    >
                        <span
                            className={clsx(
                                'w-full px-4 flex flex-col items-center justify-center text-center border-2 border-dashed transition-colors motion-reduce:transition-none',
                                isDraggingOver ? 'border-art-pink bg-[#ffeef2]' : 'border-[#b9a792]',
                            )}
                        >
                            <ImagePlus className="size-9" strokeWidth={1.5} aria-hidden="true" />
                            <span className="mt-4 text-lg font-bold break-keep">작품 이미지 올리기</span>
                            <span className="mt-1 text-sm leading-relaxed text-art-muted break-keep">
                                눌러서 고르거나 여기에 끌어다 놓으세요. JPG, PNG, WebP, 최대 {IMAGE_MAX_MEGABYTES}MB
                            </span>
                        </span>
                    </span>
                )}
                {image && (
                    <span
                        className={clsx(
                            'absolute right-3 bottom-3 h-11 px-4 flex items-center rounded-full text-base font-bold whitespace-nowrap shadow-md transition-colors motion-reduce:transition-none',
                            isDraggingOver ? 'bg-[#ffd9e2]' : 'bg-white/92 group-hover:bg-white',
                        )}
                        aria-hidden="true"
                    >
                        {isDraggingOver ? '여기에 놓기' : '이미지 바꾸기'}
                    </span>
                )}
                {isReading && (
                    <span className="absolute inset-0 flex items-center justify-center gap-2 bg-white/80 text-base font-bold">
                        <LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                        불러오는 중
                    </span>
                )}
            </label>
            <div className="mt-2 px-3 rounded-lg bg-white/85 [&:has(span)]:py-1.5">
                <FieldError id={ERROR_ID} message={visibleErrorMessage} />
            </div>
        </div>
    );
}
