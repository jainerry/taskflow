import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
    UserRound,
    Mail,
    ArrowRight,
    AlertCircle,
    LoaderCircle,
} from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'

import PasswordInput from '../components/auth/PasswordInput'
import PasswordStrength from '../components/auth/PasswordStrength'

import { useAuth } from '../hooks/useAuth'

import {
    getApiErrorMessage,
    getValidationErrors,
} from '../utils/apiError'

import type {
    RegisterPayload,
    ValidationErrors,
} from '../types/auth'

const initialForm: RegisterPayload = {
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
}

function Register() {
    const { register } = useAuth()

    const [form, setForm] =
        useState<RegisterPayload>(initialForm)

    const [loading, setLoading] = useState(false)

    const [error, setError] =
        useState<string | null>(null)

    const [errors, setErrors] =
        useState<ValidationErrors>({})

    const updateField = (
        field: keyof RegisterPayload,
        value: string
    ) => {
        setForm(previous => ({
            ...previous,
            [field]: value,
        }))

        setErrors(previous => ({
            ...previous,
            [field]: [],
            ...(field === 'password'
                ? { password_confirmation: [] }
                : {}),
        }))
    }

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        if (loading) return

        setError(null)
        setErrors({})

        if (
            form.password !==
            form.password_confirmation
        ) {
            setErrors({
                password_confirmation: [
                    'Passwords do not match.',
                ],
            })

            return
        }

        try {
            setLoading(true)

            await register({
                ...form,
                name: form.name.trim(),
                email: form.email.trim(),
            })
        } catch (error) {
            const validationErrors =
                getValidationErrors(error)

            setErrors(validationErrors)

            if (!Object.keys(validationErrors).length) {
                setError(getApiErrorMessage(error))
            }
        } finally {
            setLoading(false)
        }
    }

    const inputClass = `
        w-full rounded-xl border border-slate-300
        bg-white py-3.5 pl-11 pr-4
        text-sm outline-none transition
        focus:border-indigo-500
        focus:ring-4 focus:ring-indigo-100
        disabled:opacity-60
    `

    return (
        <AuthLayout
            title="Create your account"
            subtitle="Start organizing your tasks with TaskFlow."
        >
            {error && (
                <div
                    role="alert"
                    className="
                        mb-5 flex items-center gap-2
                        rounded-xl bg-red-50 p-4
                        text-sm text-red-700
                    "
                >
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >
                <div>
                    <label
                        htmlFor="name"
                        className="
                            mb-2 block text-sm
                            font-medium text-slate-700
                        "
                    >
                        Full name
                    </label>

                    <div className="relative">
                        <UserRound
                            size={18}
                            className="
                                absolute left-4 top-1/2
                                -translate-y-1/2 text-slate-400
                            "
                        />

                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            maxLength={255}
                            autoComplete="name"
                            disabled={loading}
                            value={form.name}
                            onChange={event =>
                                updateField(
                                    'name',
                                    event.target.value
                                )
                            }
                            placeholder="Enter your full name"
                            className={inputClass}
                        />
                    </div>

                    {errors.name?.[0] && (
                        <p className="mt-2 text-sm text-red-600">
                            {errors.name[0]}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="
                            mb-2 block text-sm
                            font-medium text-slate-700
                        "
                    >
                        Email address
                    </label>

                    <div className="relative">
                        <Mail
                            size={18}
                            className="
                                absolute left-4 top-1/2
                                -translate-y-1/2 text-slate-400
                            "
                        />

                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            maxLength={255}
                            autoComplete="email"
                            disabled={loading}
                            value={form.email}
                            onChange={event =>
                                updateField(
                                    'email',
                                    event.target.value
                                )
                            }
                            placeholder="you@example.com"
                            className={inputClass}
                        />
                    </div>

                    {errors.email?.[0] && (
                        <p className="mt-2 text-sm text-red-600">
                            {errors.email[0]}
                        </p>
                    )}
                </div>

                <div>
                    <PasswordInput
                        id="password"
                        label="Password"
                        value={form.password}
                        onChange={value =>
                            updateField('password', value)
                        }
                        disabled={loading}
                        error={errors.password?.[0]}
                        autoComplete="new-password"
                    />

                    <PasswordStrength
                        password={form.password}
                    />
                </div>

                <PasswordInput
                    id="password_confirmation"
                    label="Confirm password"
                    placeholder="Re-enter your password"
                    value={form.password_confirmation}
                    onChange={value =>
                        updateField(
                            'password_confirmation',
                            value
                        )
                    }
                    disabled={loading}
                    error={
                        errors.password_confirmation?.[0]
                    }
                    autoComplete="new-password"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="
                        flex w-full items-center
                        justify-center gap-2 rounded-xl
                        bg-indigo-600 px-5 py-3.5
                        font-semibold text-white
                        transition hover:bg-indigo-700
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                    "
                >
                    {loading ? (
                        <>
                            <LoaderCircle
                                size={19}
                                className="animate-spin"
                            />

                            Creating account...
                        </>
                    ) : (
                        <>
                            Create Account

                            <ArrowRight size={19} />
                        </>
                    )}
                </button>
            </form>

            <p className="
                mt-8 text-center text-sm text-slate-500
            ">
                Already have an account?{' '}

                <Link
                    to="/login"
                    className="
                        font-semibold text-indigo-600
                        hover:text-indigo-800
                    "
                >
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    )
}

export default Register