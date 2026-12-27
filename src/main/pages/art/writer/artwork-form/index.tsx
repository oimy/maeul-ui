import { lg, md } from '@css/container';
import { DEFAULT_WALL_CLASS_NAME, FIELD_OPTIONS, type FieldId } from '@pages/art/mall/field-options';
import { formatPrice } from '@pages/art/mall/price';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { Controller, useController, useForm, useWatch } from 'react-hook-form';
import FieldError from '../field-error.component';
import type { MyArtwork } from '../my-artworks/artworks';
import TextField from '../text-field.component';
import AgreementField from './agreement-field.component';
import { type AgreementId, AGREEMENTS } from './agreements';
import type { ArtworkImage } from './artwork-image';
import ImagePicker from './image-picker.component';

const TITLE_MAX_LENGTH = 40;
const DETAIL_MAX_LENGTH = 60;
const DESCRIPTION_MIN_LENGTH = 10;
const DESCRIPTION_MAX_LENGTH = 300;
const PRICE_MIN = 1_000;
const PRICE_MAX = 100_000_000;
const STOCK_MAX_COUNT = 100;

const DELIVERY_OPTIONS = [
    { id: 'parcel', name: '택배', description: '원화나 인쇄물을 포장해 보냅니다.' },
    { id: 'download', name: '파일 전달', description: '결제 후 디자인 파일을 전달합니다.' },
] as const;

interface ArtworkFormValues {
    image: ArtworkImage | null;
    title: string;
    fieldId: FieldId | '';
    description: string;
    material: string;
    size: string;
    /** 비어 있으면 null이고, 숫자가 아닌 값을 적으면 NaN입니다. */
    price: number | null;
    stockCount: number;
    delivery: MyArtwork['delivery'];
    agreements: Record<AgreementId, boolean>;
}

/** 'YYYY-MM-DD' 형식으로 사용자가 있는 곳의 오늘 날짜를 만듭니다. */
const getTodayDate = () => {
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${today.getFullYear()}-${month}-${day}`;
};

/** crypto.randomUUID는 https가 아닌 주소에서 쓸 수 없어 올린 시각으로 만듭니다. */
const createArtworkId = () => `submitted-${Date.now()}`;

interface ArtworkFormProps {
    artistName: string;
    onSubmitArtwork: (artwork: MyArtwork) => void;
}

export default function ArtworkForm({ artistName, onSubmitArtwork }: ArtworkFormProps) {
    const {
        control,
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ArtworkFormValues>({
        defaultValues: {
            image: null,
            title: '',
            fieldId: '',
            description: '',
            material: '',
            size: '',
            price: null,
            stockCount: 1,
            delivery: 'parcel',
            agreements: { ownership: false, condition: false, mediation: false },
        },
    });
    const { field: imageField } = useController({
        control,
        name: 'image',
        rules: { required: '작품 이미지를 올려 주세요.' },
    });
    const [title, fieldId, price, description] = useWatch({
        control,
        name: ['title', 'fieldId', 'price', 'description'],
    });
    const selectedField = FIELD_OPTIONS.find(({ id }) => id === fieldId);

    const handleSubmitForm = handleSubmit((values) => {
        const { image, fieldId: submittedFieldId, price: submittedPrice } = values;
        if (!image || !submittedFieldId || !submittedPrice) return;
        const submittedTitle = values.title.trim();

        onSubmitArtwork({
            id: createArtworkId(),
            title: submittedTitle,
            fieldId: submittedFieldId,
            image: image.url,
            imageWidth: image.width,
            imageHeight: image.height,
            imageAlt: `${submittedTitle} 작품 이미지`,
            description: values.description.trim(),
            price: submittedPrice,
            material: values.material.trim(),
            size: values.size.trim(),
            stockCount: values.stockCount,
            delivery: values.delivery,
            registeredDate: getTodayDate(),
            isReviewing: true,
            sales: [],
        });
        reset();
    });

    return (
        <form
            className={clsx('flex-1 flex flex-col', lg('grid grid-cols-[1fr_36rem]'))}
            noValidate
            onSubmit={handleSubmitForm}
        >
            <div
                className={clsx(
                    'transition-colors duration-500 motion-reduce:transition-none',
                    selectedField?.wallClassName ?? DEFAULT_WALL_CLASS_NAME,
                )}
            >
                <div
                    className={clsx(
                        'px-5 pt-10 pb-8 flex flex-col items-center justify-center',
                        md('px-10'),
                        // 머리말의 로고 줄(4rem)과 탭 줄(3.25rem)을 뺀 높이에 고정합니다.
                        lg('sticky top-29 min-h-[calc(100svh-7.25rem)]'),
                    )}
                >
                    <ImagePicker
                        image={imageField.value}
                        inputRef={imageField.ref}
                        errorMessage={errors.image?.message}
                        onChange={imageField.onChange}
                    />
                    <div className="mt-4 w-full max-w-md text-center">
                        <p className="text-lg font-bold leading-snug wrap-anywhere">
                            {title.trim() || <span className="font-normal text-gray-400">작품명</span>}
                        </p>
                        <p className="mt-0.5 text-base text-art-muted">
                            {artistName} 작가
                            {selectedField && `, ${selectedField.name}`}
                        </p>
                        <p className="mt-1 text-base font-bold">{price ? formatPrice(price) : '가격'}</p>
                    </div>
                </div>
            </div>

            <div className={clsx('px-5 pt-10 pb-20', md('px-10'), lg('px-12 py-14'))}>
                <div className={clsx('mx-auto max-w-xl flex flex-col gap-6', lg('max-w-none'))}>
                    <div>
                        <h1 className="text-3xl font-bold leading-snug break-keep">어떤 작품인가요?</h1>
                        <p className="mt-2 text-base leading-relaxed text-art-muted break-keep">
                            적은 내용이 전시에 그대로 걸립니다. 모든 항목을 채워 주세요.
                        </p>
                    </div>

                    <TextField
                        id="artwork-title"
                        label="작품명"
                        type="text"
                        maxLength={TITLE_MAX_LENGTH}
                        placeholder="예: 달이 잠긴 연못"
                        errorMessage={errors.title?.message}
                        {...register('title', {
                            validate: (value) => value.trim() !== '' || '작품명을 적어 주세요.',
                        })}
                    />

                    <div>
                        <label className="mb-2 block text-base font-bold" htmlFor="artwork-field">
                            분야
                        </label>
                        <div className="relative">
                            <select
                                id="artwork-field"
                                className="w-full h-12 pl-4 pr-11 scroll-mt-40 appearance-none text-base bg-white rounded-xl border border-art-ink/40 cursor-pointer focus-visible:outline-3 focus-visible:outline-art-teal aria-invalid:border-[#b3261e]"
                                aria-invalid={Boolean(errors.fieldId)}
                                aria-describedby="artwork-field-error"
                                {...register('fieldId', { required: '분야를 골라 주세요.' })}
                            >
                                <option value="" disabled>
                                    분야를 골라 주세요
                                </option>
                                {FIELD_OPTIONS.map(({ id, name }) => (
                                    <option key={id} value={id}>
                                        {name}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown
                                className="absolute right-4 top-1/2 -translate-y-1/2 size-5 pointer-events-none"
                                aria-hidden="true"
                            />
                        </div>
                        <FieldError id="artwork-field-error" message={errors.fieldId?.message} />
                    </div>

                    <div>
                        <div className="mb-2 flex items-end justify-between gap-3">
                            <label className="text-base font-bold" htmlFor="artwork-description">
                                작품 설명
                            </label>
                            <span className="text-sm text-art-muted">
                                {description.length} / {DESCRIPTION_MAX_LENGTH}
                            </span>
                        </div>
                        <textarea
                            id="artwork-description"
                            className="block w-full min-h-36 px-4 py-3 scroll-mt-40 text-base leading-relaxed bg-white rounded-xl border border-art-ink/40 resize-y placeholder:text-art-muted focus-visible:outline-3 focus-visible:outline-art-teal aria-invalid:border-[#b3261e]"
                            maxLength={DESCRIPTION_MAX_LENGTH}
                            placeholder="무엇을 보고 그렸는지, 어떤 마음이었는지 편하게 들려주세요."
                            aria-invalid={Boolean(errors.description)}
                            aria-describedby="artwork-description-error"
                            {...register('description', {
                                validate: (value) =>
                                    value.trim().length >= DESCRIPTION_MIN_LENGTH ||
                                    `${DESCRIPTION_MIN_LENGTH}자 이상 적어 주세요.`,
                            })}
                        />
                        <FieldError id="artwork-description-error" message={errors.description?.message} />
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
                        <TextField
                            id="artwork-material"
                            label="재료"
                            type="text"
                            maxLength={DETAIL_MAX_LENGTH}
                            placeholder="예: 종이에 수채"
                            errorMessage={errors.material?.message}
                            {...register('material', {
                                validate: (value) => value.trim() !== '' || '재료를 적어 주세요.',
                            })}
                        />
                        <TextField
                            id="artwork-size"
                            label="크기"
                            type="text"
                            maxLength={DETAIL_MAX_LENGTH}
                            placeholder="예: 40 × 50cm"
                            errorMessage={errors.size?.message}
                            {...register('size', {
                                validate: (value) => value.trim() !== '' || '크기를 적어 주세요.',
                            })}
                        />
                        <TextField
                            id="artwork-price"
                            label="가격(원)"
                            type="number"
                            inputMode="numeric"
                            min={PRICE_MIN}
                            max={PRICE_MAX}
                            step={1_000}
                            placeholder="예: 120000"
                            errorMessage={errors.price?.message}
                            {...register('price', {
                                valueAsNumber: true,
                                validate: (value) =>
                                    (value !== null &&
                                        Number.isInteger(value) &&
                                        value >= PRICE_MIN &&
                                        value <= PRICE_MAX) ||
                                    `${formatPrice(PRICE_MIN)}부터 ${formatPrice(PRICE_MAX)}까지 적을 수 있습니다.`,
                            })}
                        />
                        <TextField
                            id="artwork-stock-count"
                            label="판매 수량(점)"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={STOCK_MAX_COUNT}
                            errorMessage={errors.stockCount?.message}
                            {...register('stockCount', {
                                valueAsNumber: true,
                                validate: (value) =>
                                    (Number.isInteger(value) && value >= 1 && value <= STOCK_MAX_COUNT) ||
                                    `1점부터 ${STOCK_MAX_COUNT}점까지 적을 수 있습니다.`,
                            })}
                        />
                    </div>

                    <fieldset>
                        <legend className="mb-2 text-base font-bold">전달 방법</legend>
                        <div className="grid gap-2 sm:grid-cols-2">
                            {DELIVERY_OPTIONS.map(({ id, name, description: deliveryDescription }) => (
                                <label
                                    key={id}
                                    className={clsx(
                                        'px-4 py-3 flex flex-col gap-0.5 rounded-2xl border border-art-ink/25 cursor-pointer break-keep',
                                        'transition-colors hover:border-art-teal has-checked:border-art-teal has-checked:bg-[#e3f5f1] motion-reduce:transition-none',
                                        'has-focus-visible:outline-3 has-focus-visible:outline-art-ink',
                                    )}
                                >
                                    <span className="flex items-center gap-2 text-base font-bold">
                                        <input
                                            className="accent-art-teal outline-none"
                                            type="radio"
                                            value={id}
                                            {...register('delivery')}
                                        />
                                        {name}
                                    </span>
                                    <span className="text-sm leading-normal text-art-muted">{deliveryDescription}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset>
                        <legend className="mb-2 text-base font-bold">동의 항목</legend>
                        <div className="flex flex-col gap-2">
                            {AGREEMENTS.map((agreement) => (
                                <Controller
                                    key={agreement.id}
                                    control={control}
                                    name={`agreements.${agreement.id}`}
                                    rules={{ required: agreement.errorMessage }}
                                    render={({ field, fieldState }) => (
                                        <AgreementField
                                            agreement={agreement}
                                            isAgreed={field.value}
                                            buttonRef={field.ref}
                                            errorMessage={fieldState.error?.message}
                                            onChange={field.onChange}
                                        />
                                    )}
                                />
                            ))}
                        </div>
                    </fieldset>

                    <div>
                        <button
                            className={clsx(
                                'w-full h-14 px-6 rounded-full text-lg font-bold bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer',
                                'transition duration-300 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-98 motion-reduce:transition-none',
                                'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink',
                            )}
                            type="submit"
                        >
                            작품 올리기
                        </button>
                        <p className="mt-3 text-sm leading-relaxed text-art-muted text-center break-keep">
                            체험용 화면이라 올린 작품은 지금 쓰는 브라우저에만 저장됩니다.
                        </p>
                    </div>
                </div>
            </div>
        </form>
    );
}
