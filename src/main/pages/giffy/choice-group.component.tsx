interface Choice<ChoiceValue> {
    value: ChoiceValue;
    label: string;
}

interface ChoiceGroupProps<ChoiceValue> {
    title: string;
    description?: string;
    choices: Choice<ChoiceValue>[];
    selectedValue: ChoiceValue;
    onSelect: (value: ChoiceValue) => void;
}

export default function ChoiceGroup<ChoiceValue extends string | number>({
    title,
    description,
    choices,
    selectedValue,
    onSelect,
}: ChoiceGroupProps<ChoiceValue>) {
    return (
        <fieldset className="min-w-0">
            <legend className="text-lg font-bold">{title}</legend>
            {description && <p className="mt-1 text-base leading-relaxed text-[#5a5069] break-keep">{description}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
                {choices.map(({ value, label }) => (
                    <label
                        key={value}
                        className="min-h-11 px-4 flex items-center rounded-full text-base bg-[#f3eefb] cursor-pointer transition-colors hover:bg-[#e8dff8] has-checked:font-bold has-checked:text-white has-checked:bg-[#5b3a94] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#6a45a8] has-disabled:cursor-not-allowed motion-reduce:transition-none"
                    >
                        <input
                            className="sr-only"
                            type="radio"
                            name={title}
                            checked={value === selectedValue}
                            onChange={() => onSelect(value)}
                        />
                        {label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
