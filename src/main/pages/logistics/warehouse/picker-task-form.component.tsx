import { CircleAlert } from 'lucide-react';
import { useId } from 'react';
import { useForm } from 'react-hook-form';
import { CARGO_LIMITS } from './pallet';
import { createDesiredQuantity } from './simulate-pickers';
import { formatMinute, parseMinute, type PickerTask } from './work-schedule';

interface PickerTaskFormProps {
    pickerCount: number;
    productNames: string[];
    minute: number;
    onAdd: (task: Omit<PickerTask, 'id'>) => void;
}

interface PickerTaskInputs {
    pickerId: number;
    startTime: string;
    productName: string;
    quantity: number;
}

export default function PickerTaskForm({ pickerCount, productNames, minute, onAdd }: PickerTaskFormProps) {
    const formId = useId();
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<PickerTaskInputs>({
        defaultValues: {
            pickerId: 1,
            startTime: formatMinute(minute),
            productName: productNames[0],
            quantity: createDesiredQuantity(),
        },
    });

    const addTask = ({ pickerId, startTime, productName, quantity }: PickerTaskInputs) => {
        onAdd({ pickerId, startMinute: parseMinute(startTime) ?? minute, productName, quantity });
        setValue('quantity', createDesiredQuantity());
    };
    const message = errors.startTime?.message ?? errors.quantity?.message;

    return (
        <form className="mt-2 p-3 rounded-xl bg-[#f1f5fa]" noValidate onSubmit={handleSubmit(addTask)}>
            <div className="grid grid-cols-2 gap-2">
                <div className="min-w-0">
                    <label className="block text-sm font-semibold" htmlFor={`${formId}-picker`}>
                        피커
                    </label>
                    <select
                        id={`${formId}-picker`}
                        className="mt-1 w-full h-12 px-2 rounded-xl border border-[#b4c3d4] text-base bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        {...register('pickerId', { valueAsNumber: true })}
                    >
                        {Array.from({ length: pickerCount }, (_, index) => (
                            <option key={index + 1} value={index + 1}>
                                피커 {index + 1}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="min-w-0">
                    <label className="block text-sm font-semibold" htmlFor={`${formId}-time`}>
                        시작 시각
                    </label>
                    <input
                        id={`${formId}-time`}
                        className="mt-1 w-full min-w-0 h-12 px-2 rounded-xl border border-[#b4c3d4] text-base tabular-nums bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        type="time"
                        aria-invalid={errors.startTime ? true : undefined}
                        aria-describedby={errors.startTime ? `${formId}-error` : undefined}
                        {...register('startTime', {
                            validate: (time) => parseMinute(time) !== null || '시작 시각을 골라 주세요.',
                        })}
                    />
                </div>
                <div className="min-w-0">
                    <label className="block text-sm font-semibold" htmlFor={`${formId}-product`}>
                        가져갈 물건
                    </label>
                    <select
                        id={`${formId}-product`}
                        className="mt-1 w-full h-12 px-2 rounded-xl border border-[#b4c3d4] text-base bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        {...register('productName')}
                    >
                        {productNames.map((productName) => (
                            <option key={productName}>{productName}</option>
                        ))}
                    </select>
                </div>
                <div className="min-w-0">
                    <label className="block text-sm font-semibold" htmlFor={`${formId}-quantity`}>
                        개수
                    </label>
                    <input
                        id={`${formId}-quantity`}
                        className="mt-1 w-full h-12 px-2 rounded-xl border border-[#b4c3d4] text-base tabular-nums bg-white focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4]"
                        type="number"
                        inputMode="numeric"
                        aria-invalid={errors.quantity ? true : undefined}
                        aria-describedby={errors.quantity ? `${formId}-error` : undefined}
                        {...register('quantity', {
                            valueAsNumber: true,
                            validate: (quantity) =>
                                (Number.isInteger(quantity) &&
                                    quantity >= 1 &&
                                    quantity <= CARGO_LIMITS.maxQuantity.max) ||
                                `개수는 1개부터 ${CARGO_LIMITS.maxQuantity.max}개까지 적어 주세요.`,
                        })}
                    />
                </div>
            </div>
            {message && (
                <p
                    id={`${formId}-error`}
                    className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-[#a02823]"
                    role="alert"
                >
                    <CircleAlert className="shrink-0 mt-1 size-4" aria-hidden="true" />
                    {message}
                </p>
            )}
            <button
                className="mt-3 w-full h-11 rounded-xl text-base font-semibold bg-[#cfe0f6] cursor-pointer transition-colors hover:bg-[#bcd3f0] focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-[#2f6fc4] motion-reduce:transition-none"
                type="submit"
            >
                피커 계획 추가
            </button>
        </form>
    );
}
