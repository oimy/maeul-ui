import clsx from 'clsx';
import { CircleAlert } from 'lucide-react';
import { useId } from 'react';
import { useForm } from 'react-hook-form';
import { formatMeters, GRID_STEP, SIZE_LIMITS, type WarehouseSize } from './warehouse';

type SizeInputs = Record<keyof WarehouseSize, number>;

interface SizeFormProps {
    defaultSize: WarehouseSize;
    submitLabel: string;
    submitClassName: string;
    onPreviewSize?: (size: WarehouseSize) => void;
    onSubmitSize: (size: WarehouseSize) => void;
}

const SIZE_FIELDS: { name: keyof WarehouseSize; label: string }[] = [
    { name: 'width', label: '가로' },
    { name: 'depth', label: '세로' },
    { name: 'height', label: '높이' },
];

const toCentimeters = (meters: number) => Math.round((meters * 100) / GRID_STEP) * GRID_STEP;

const toWarehouseSize = ({ width, depth, height }: SizeInputs): WarehouseSize => ({
    width: toCentimeters(width),
    depth: toCentimeters(depth),
    height: toCentimeters(height),
});

const validateLength = (meters: number, { min, max }: { min: number; max: number }) => {
    if (!Number.isFinite(meters)) return '숫자를 입력해 주세요.';
    const length = toCentimeters(meters);
    return (length >= min && length <= max) || `${formatMeters(min)}부터 ${formatMeters(max)}까지 만들 수 있습니다.`;
};

export default function SizeForm({
    defaultSize,
    submitLabel,
    submitClassName,
    onPreviewSize,
    onSubmitSize,
}: SizeFormProps) {
    const formId = useId();
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors },
    } = useForm<SizeInputs>({
        defaultValues: {
            width: defaultSize.width / 100,
            depth: defaultSize.depth / 100,
            height: defaultSize.height / 100,
        },
    });

    const previewSize = () => {
        const inputs = getValues();
        const isValid = SIZE_FIELDS.every(({ name }) => validateLength(inputs[name], SIZE_LIMITS[name]) === true);
        if (isValid) onPreviewSize?.(toWarehouseSize(inputs));
    };

    return (
        <form noValidate onSubmit={handleSubmit((inputs) => onSubmitSize(toWarehouseSize(inputs)))}>
            <div className="grid grid-cols-3 gap-3">
                {SIZE_FIELDS.map(({ name, label }) => (
                    <div key={name} className="min-w-0">
                        <label className="block text-base font-semibold" htmlFor={`${formId}-${name}`}>
                            {label}
                        </label>
                        <div
                            className={clsx(
                                'mt-2 h-13 px-3 flex items-center gap-1 rounded-xl border bg-white focus-within:outline-3 focus-within:outline-offset-1 focus-within:outline-[#2f6fc4]',
                                errors[name] ? 'border-[#b3302b]' : 'border-[#b4c3d4]',
                            )}
                        >
                            <input
                                id={`${formId}-${name}`}
                                className="w-full min-w-0 text-lg font-semibold tabular-nums bg-transparent outline-none"
                                type="number"
                                inputMode="decimal"
                                step={0.1}
                                aria-invalid={errors[name] ? true : undefined}
                                aria-describedby={errors[name] ? `${formId}-${name}-error` : undefined}
                                {...register(name, {
                                    valueAsNumber: true,
                                    validate: (meters) => validateLength(meters, SIZE_LIMITS[name]),
                                    onChange: previewSize,
                                })}
                            />
                            <span className="text-base text-[#4a5a6c]">m</span>
                        </div>
                    </div>
                ))}
            </div>
            {SIZE_FIELDS.map(
                ({ name, label }) =>
                    errors[name] && (
                        <p
                            key={name}
                            id={`${formId}-${name}-error`}
                            className="mt-3 flex items-start gap-2 text-base leading-relaxed text-[#a02823] break-keep"
                            role="alert"
                        >
                            <CircleAlert className="shrink-0 mt-1 size-4" aria-hidden="true" />
                            {label}: {errors[name].message}
                        </p>
                    ),
            )}
            <button className={submitClassName} type="submit">
                {submitLabel}
            </button>
        </form>
    );
}
