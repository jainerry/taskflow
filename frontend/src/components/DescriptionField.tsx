interface DescriptionFieldProps {
    value: string
    onChange: (value: string) => void
    disabled?: boolean
    placeholder?: string
    label?: string
}

function DescriptionField({
    value,
    onChange,
    disabled = false,
    placeholder = 'Add a description (optional)...',
    label = 'Task description',
}: DescriptionFieldProps) {
    const maxLength = 10000

    const remaining = maxLength - value.length

    return (
        <div className="w-full space-y-1">
            <textarea
                value={value}
                onChange={event =>
                    onChange(event.target.value)
                }
                disabled={disabled}
                placeholder={placeholder}
                maxLength={maxLength}
                rows={3}
                aria-label={label}
                className="
                    block w-full resize-y rounded-lg
                    border border-slate-300
                    px-4 py-3 text-sm
                    text-slate-700 outline-none
                    transition
                    focus:border-indigo-500
                    focus:ring-2 focus:ring-indigo-100
                    disabled:bg-slate-100
                "
            />

            <div className="flex justify-end">
                <span
                    className={`text-xs ${
                        remaining <= 100
                            ? 'text-red-500'
                            : 'text-slate-400'
                    }`}
                >
                    {value.length.toLocaleString()}
                    {' / '}
                    {maxLength.toLocaleString()}
                </span>
            </div>
        </div>
    )
}

export default DescriptionField