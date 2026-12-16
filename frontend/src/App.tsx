import { useState } from 'react'

import type { FormEvent } from 'react'

import {
    ListTodo,
    LoaderCircle,
    LogOut,
    LogIn,
    AlertCircle,
} from 'lucide-react'

import Dashboard from './pages/Dashboard'

import { useAuth } from './hooks/useAuth'

import { getApiErrorMessage } from './utils/apiError'

function App() {
    const {
        user,
        loading,
        error,
        isAuthenticated,
        login,
        logout,
        refreshUser,
    } = useAuth()

    const [email, setEmail] = useState('')

    const [password, setPassword] = useState('')

    const [submitting, setSubmitting] = useState(false)

    const [formError, setFormError] =
        useState<string | null>(null)

    const handleLogin = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        if (submitting) return

        try {
            setSubmitting(true)
            setFormError(null)

            await login({
                email: email.trim(),
                password,
            })

            setPassword('')
        } catch (error) {
            setFormError(getApiErrorMessage(error))
        } finally {
            setSubmitting(false)
        }
    }

    const handleLogout = async () => {
        if (submitting) return

        try {
            setSubmitting(true)
            setFormError(null)

            await logout()

            setEmail('')
            setPassword('')
        } catch (error) {
            setFormError(getApiErrorMessage(error))
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <div className="
                flex min-h-screen items-center
                justify-center gap-3 bg-slate-100
                text-indigo-600
            ">
                <LoaderCircle
                    size={28}
                    className="animate-spin"
                />

                Checking your session...
            </div>
        )
    }

    if (error) {
        return (
            <div className="
                flex min-h-screen flex-col
                items-center justify-center
                gap-4 bg-slate-100 p-6
            ">
                <AlertCircle
                    size={40}
                    className="text-red-500"
                />

                <p className="text-slate-700">
                    {error}
                </p>

                <button
                    onClick={() => void refreshUser()}
                    className="
                        rounded-lg bg-indigo-600
                        px-5 py-3 text-white
                        hover:bg-indigo-700
                    "
                >
                    Try Again
                </button>
            </div>
        )
    }

    if (!isAuthenticated) {
        return (
            <main className="
                flex min-h-screen items-center
                justify-center bg-slate-100 p-6
            ">
                <div className="
                    w-full max-w-md rounded-2xl
                    bg-white p-8 shadow-sm
                ">
                    <div className="
                        mb-8 flex flex-col
                        items-center gap-2
                    ">
                        <ListTodo
                            size={44}
                            className="text-indigo-600"
                        />

                        <h1 className="
                            text-3xl font-bold
                            text-slate-900
                        ">
                            TaskFlow
                        </h1>

                        <p className="text-slate-500">
                            Sign in to your account
                        </p>
                    </div>

                    {formError && (
                        <div
                            role="alert"
                            className="
                                mb-4 rounded-lg bg-red-50
                                p-3 text-sm text-red-700
                            "
                        >
                            {formError}
                        </div>
                    )}

                    <form
                        onSubmit={handleLogin}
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

                            <input
                                id="email"
                                type="email"
                                value={email}
                                required
                                autoComplete="email"
                                disabled={submitting}
                                onChange={event =>
                                    setEmail(event.target.value)
                                }
                                placeholder="Enter your email"
                                className="
                                    w-full rounded-lg border
                                    border-slate-300 px-4 py-3
                                    outline-none
                                    focus:border-indigo-500
                                    focus:ring-2
                                    focus:ring-indigo-100
                                "
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="
                                    mb-2 block text-sm
                                    font-medium text-slate-700
                                "
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                required
                                autoComplete="current-password"
                                disabled={submitting}
                                onChange={event =>
                                    setPassword(event.target.value)
                                }
                                placeholder="Enter your password"
                                className="
                                    w-full rounded-lg border
                                    border-slate-300 px-4 py-3
                                    outline-none
                                    focus:border-indigo-500
                                    focus:ring-2
                                    focus:ring-indigo-100
                                "
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="
                                flex w-full items-center
                                justify-center gap-2
                                rounded-lg bg-indigo-600
                                px-4 py-3 font-medium
                                text-white transition
                                hover:bg-indigo-700
                                disabled:opacity-50
                            "
                        >
                            {submitting ? (
                                <>
                                    <LoaderCircle
                                        size={18}
                                        className="animate-spin"
                                    />

                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <LogIn size={18} />

                                    Sign In
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </main>
        )
    }

    return (
        <>
            <header className="
                border-b border-slate-200
                bg-white px-6 py-4
            ">
                <div className="
                    mx-auto flex max-w-4xl
                    flex-wrap items-center
                    justify-between gap-4
                ">
                    <div>
                        <p className="
                            font-semibold text-slate-800
                        ">
                            Welcome back, {user?.name}!
                        </p>

                        <p className="text-sm text-slate-500">
                            {user?.email}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={submitting}
                        className="
                            flex items-center gap-2
                            rounded-lg border border-red-200
                            px-4 py-2 text-sm text-red-600
                            transition hover:bg-red-50
                            disabled:opacity-50
                        "
                    >
                        <LogOut size={16} />

                        {submitting
                            ? 'Signing out...'
                            : 'Logout'}
                    </button>
                </div>

                {formError && (
                    <p
                        role="alert"
                        className="
                            mx-auto mt-3 max-w-4xl
                            text-sm text-red-600
                        "
                    >
                        {formError}
                    </p>
                )}
            </header>

            <Dashboard />
        </>
    )
}

export default App