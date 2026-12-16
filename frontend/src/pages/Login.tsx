import { useState } from 'react'
import type { FormEvent } from 'react'

import { Link } from 'react-router-dom'

import {
    Mail,
    ArrowRight,
    LoaderCircle,
    AlertCircle,
} from 'lucide-react'

import AuthLayout from '../layouts/AuthLayout'
import PasswordInput from '../components/auth/PasswordInput'

import { useAuth } from '../hooks/useAuth'

import {
    getApiErrorMessage,
    getValidationErrors,
} from '../utils/apiError'

import type {
    ValidationErrors,
} from '../types/auth'

function Login() {
    const { login } = useAuth()

    const [email, setEmail] = useState('')

    const [password, setPassword] = useState('')

    const [loading, setLoading] = useState(false)

    const [error, setError] =
        useState<string | null>(null)

    const [errors, setErrors] =
        useState<ValidationErrors>({})

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        if (loading) return

        try {
            setLoading(true)
            setError(null)
            setErrors({})

            await login({
                email: email.trim(),
                password,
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

    return (
        <AuthLayout
            title="Welcome back"
            subtitle="Sign in to continue managing your tasks."
        >
            {error && (
                <div
                    role="alert"
                    className="
                        mb-5 flex items-center gap-2
                        rounded-xl border border-red-200
                        bg-red-50 p-4 text-sm text-red-700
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
                            type="email"
                            id="email"
                            name="email"
                            required
                            disabled={loading}
                            autoComplete="email"
                            value={email}
                            onChange={event =>
                                setEmail(event.target.value)
                            }
                            placeholder="you@example.com"
                            aria-invalid={Boolean(errors.email)}
                            className={`
                                w-full rounded-xl border
                                bg-white py-3.5 pl-11 pr-4
                                text-sm outline-none transition
                                focus:ring-4
                                ${
                                    errors.email
                                        ? 'border-red-400 focus:ring-red-100'
                                        : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
                                }
                            `}
                        />
                    </div>

                    {errors.email && (
                        <p
                            role="alert"
                            className="mt-2 text-sm text-red-600"
                        >
                            {errors.email[0]}
                        </p>
                    )}
                </div>

                <PasswordInput
                    id="password"
                    label="Password"
                    value={password}
                    onChange={setPassword}
                    disabled={loading}
                    error={errors.password?.[0]}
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
                            Signing in...
                        </>
                    ) : (
                        <>
                            Sign In
                            <ArrowRight size={19} />
                        </>
                    )}
                </button>
            </form>

            <p className="
                mt-8 text-center text-sm text-slate-500
            ">
                Don't have an account?{' '}

                <Link
                    to="/register"
                    className="
                        font-semibold text-indigo-600
                        hover:text-indigo-800
                    "
                >
                    Create an account
                </Link>
            </p>
        </AuthLayout>
    )
}

export default Login