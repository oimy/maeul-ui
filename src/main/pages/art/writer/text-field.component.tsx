import type { ComponentProps } from 'react';
import FieldError from './field-error.component';

interface TextFieldProps extends Omit<ComponentProps<'input'>, 'className'> {
    id: string;
    label: string;
    errorMessage?: string;
}

/** register(...)의 결과를 그대로 펼쳐 넘길 수 있는 한 줄 입력입니다. */
export default function TextField({ id, label, errorMessage, ...inputProps }: TextFieldProps) {
    const errorId = `${id}-error`;

    return (
        <div>
            <label className="mb-2 block text-base font-bold" htmlFor={id}>
                {label}
            </label>
            <input
                id={id}
                className="w-full h-12 px-4 scroll-mt-40 text-base bg-white rounded-xl border border-art-ink/40 placeholder:text-art-muted focus-visible:outline-3 focus-visible:outline-art-teal aria-invalid:border-[#b3261e]"
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorId}
                {...inputProps}
            />
            <FieldError id={errorId} message={errorMessage} />
        </div>
    );
}
