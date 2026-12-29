import clsx from 'clsx';
import { CircleAlert } from 'lucide-react';
import { useId } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { CARGO_LIMITS, formatWeight, getPalletWeight, PALLET_BASE_WEIGHT, type Pallet } from './pallet';

type CargoInputs = Pick<Pallet, 'productName' | 'unitWeight' | 'quantity' | 'maxQuantity'>;

interface PalletFormProps {
    pallet: Pallet;
    onSave: (pallet: Pallet) => void;
}

const NUMBER_FIELDS: { name: Exclude<keyof CargoInputs, 'productName'>; label: string; unit: string; step: number }[] =
    [
        { name: 'unitWeight', label: '개당 무게', unit: 'kg', step: 0.1 },
        { name: 'quantity', label: '남은 개수', unit: '개', step: 1 },
        { name: 'maxQuantity', label: '최대 개수', unit: '개', step: 1 },
    ];

const isWithin = (amount: number, { min, max }: { min: number; max: number }) => amount >= min && amount <= max;

const validateNumber = (name: (typeof NUMBER_FIELDS)[number]['name'], inputs: CargoInputs) => {
    const amount = inputs[name];
    const { unitWeight, maxQuantity } = CARGO_LIMITS;
    if (!Number.isFinite(amount)) return '숫자를 입력해 주세요.';
    if (name === 'unitWeight') {
        return isWithin(amount, unitWeight) || `${unitWeight.min}kg부터 ${unitWeight.max}kg까지 적을 수 있습니다.`;
    }
    if (!Number.isInteger(amount)) return '소수점 없이 적어 주세요.';
    if (name === 'maxQuantity') {
        return isWithin(amount, maxQuantity) || `${maxQuantity.min}개부터 ${maxQuantity.max}개까지 적을 수 있습니다.`;
    }
    if (amount < 0) return '0개 이상이어야 합니다.';
    return !(amount > inputs.maxQuantity) || `최대 개수인 ${inputs.maxQuantity}개를 넘을 수 없습니다.`;
};

export default function PalletForm({ pallet, onSave }: PalletFormProps) {
    const formId = useId();
    const { productName, unitWeight, quantity, maxQuantity } = pallet;
    const {
        control,
        register,
        reset,
        handleSubmit,
        formState: { errors, isDirty },
    } = useForm<CargoInputs>({
        defaultValues: { productName, unitWeight, quantity, maxQuantity },
        // 피커가 물건을 꺼내면 개수를 따라 바꾸되, 고치고 있던 칸은 그대로 둡니다.
        values: { productName, unitWeight, quantity, maxQuantity },
        resetOptions: { keepDirtyValues: true },
    });
    const typedCargo = useWatch({ control });
    const typedWeight = getPalletWeight({
        unitWeight: typedCargo.unitWeight ?? unitWeight,
        quantity: typedCargo.quantity ?? quantity,
    });

    const savePallet = (inputs: CargoInputs) => {
        const cargo = { ...inputs, productName: inputs.productName.trim() };
        onSave({ ...pallet, ...cargo });
        reset(cargo);
    };

    const fieldErrors = [
        { name: 'productName', label: '물건 이름', message: errors.productName?.message },
        ...NUMBER_FIELDS.map(({ name, label }) => ({ name, label, message: errors[name]?.message })),
    ].filter(({ message }) => message);

    return (
        <form noValidate onSubmit={handleSubmit(savePallet)}>
            <label className="block text-base font-semibold" htmlFor={`${formId}-productName`}>
                물건 이름
            </label>
            <input
                id={`${formId}-productName`}
                className={clsx(
                    'mt-1 w-full h-12 px-3 rounded-xl border text-base bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]',
                    errors.productName ? 'border-[#b3302b]' : 'border-[#b4c3d4]',
                )}
                type="text"
                maxLength={CARGO_LIMITS.productNameLength}
                aria-invalid={errors.productName ? true : undefined}
                aria-describedby={errors.productName ? `${formId}-productName-error` : undefined}
                {...register('productName', {
                    validate: (name) => name.trim().length > 0 || '무엇을 담았는지 적어 주세요.',
                })}
            />
            <div className="mt-3 grid grid-cols-3 gap-2">
                {NUMBER_FIELDS.map(({ name, label, unit, step }) => (
                    <div key={name} className="min-w-0">
                        <label className="block text-sm font-semibold" htmlFor={`${formId}-${name}`}>
                            {label}
                        </label>
                        <div
                            className={clsx(
                                'mt-1 h-12 px-2 flex items-center gap-1 rounded-xl border bg-white focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-[#2f6fc4]',
                                errors[name] ? 'border-[#b3302b]' : 'border-[#b4c3d4]',
                            )}
                        >
                            <input
                                id={`${formId}-${name}`}
                                className="w-full min-w-0 text-base font-semibold tabular-nums bg-transparent outline-none"
                                type="number"
                                inputMode={name === 'unitWeight' ? 'decimal' : 'numeric'}
                                step={step}
                                aria-invalid={errors[name] ? true : undefined}
                                aria-describedby={errors[name] ? `${formId}-${name}-error` : undefined}
                                {...register(name, {
                                    valueAsNumber: true,
                                    validate: (_, inputs) => validateNumber(name, inputs),
                                })}
                            />
                            <span className="text-sm text-[#4a5a6c]">{unit}</span>
                        </div>
                    </div>
                ))}
            </div>
            {fieldErrors.map(({ name, label, message }) => (
                <p
                    key={name}
                    id={`${formId}-${name}-error`}
                    className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#a02823] break-keep"
                    role="alert"
                >
                    <CircleAlert className="shrink-0 mt-1 size-4" aria-hidden="true" />
                    {label}: {message}
                </p>
            ))}
            <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-sm leading-relaxed text-[#3d4c5e] break-keep">
                    <strong className="block text-lg text-[#1f2d3d] tabular-nums">
                        {Number.isFinite(typedWeight) ? formatWeight(typedWeight) : '-'}
                    </strong>
                    팔레트 {PALLET_BASE_WEIGHT}kg 포함
                </p>
                <button
                    className="shrink-0 h-11 px-5 rounded-xl text-base font-semibold bg-[#cfe0f6] cursor-pointer transition-colors hover:bg-[#bcd3f0] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] disabled:text-[#56657a] disabled:bg-[#e3e8ee] disabled:cursor-not-allowed motion-reduce:transition-none"
                    type="submit"
                    disabled={!isDirty}
                >
                    저장
                </button>
            </div>
        </form>
    );
}
