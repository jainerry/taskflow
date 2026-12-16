import { useState } from 'react'

import {
    Eye,
    EyeOff,
    LockKeyhole,
} from 'lucide-react'

interface PasswordInputProps {
    id: string
    label: string
    value: string
    onChange: (value: string) => void
    placeholder?: string
    error?: string
    disabled?: boolean
    autoComplete?: 'current-password' | 'new-password'
}

function PasswordInput({
    id,
    label,
    value,
    onChange,
    placeholder = 'Enter your password',
    error,
    disabled = false,
    autoComplete = 'current-password',
}: PasswordInputProps) {
    const [visible, setVisible] = useState(false)

    return (
        <div>
            <label
                htmlFor={id}
                className="
                    mb-2 block text-sm
                    font-medium text-slate-700
                "
            >
                {label}
            </label>

            <div className="relative">
                <LockKeyhole
                    size={18}
                    className="
                        absolute left-4 top-1/2
                        -translate-y-1/2 text-slate-400
                    "
                />

                <input
                    id={id}
                    name={id}
                    type={visible ? 'text' : 'password'}
                    value={value}
                    onChange={event =>
                        onChange(event.target.value)
                    }
                    disabled={disabled}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error ? `${id}-error` : undefined
                    }
                    className={`
                        w-full rounded-xl border bg-white
                        py-3.5 pl-11 pr-12
                        text-sm text-slate-800
                        outline-none transition
                        focus:ring-4 disabled:opacity-60
                        ${
                            error
                                ? 'border-red-400 focus:ring-red-100'
                                : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
                        }
                    `}
                />

                <button
                    type="button"
                    disabled={disabled}
                    onClick={() =>
                        setVisible(previous => !previous)
                    }
                    aria-label={
                        visible
                            ? 'Hide password'
                            : 'Show password'
                    }
                    className="
                        absolute right-4 top-1/2
                        -translate-y-1/2 text-slate-400
                        hover:text-indigo-600
                    "
                >
                    {visible
                        ? <EyeOff size={19} />
                        : <Eye size={19} />
                    }
                </button>
            </div>

            {error && (
                <p
                    id={`${id}-error`}
                    className="mt-2 text-sm text-red-600"
                >
                    {error}
                </p>
            )}
        </div>
    )
}

export default PasswordInput