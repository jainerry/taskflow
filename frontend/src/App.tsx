import { useState } from 'react'

import {
    LoaderCircle,
    LogOut,
    AlertCircle,
} from 'lucide-react'

import AppRoutes from './routes/AppRoutes'

import { useAuth } from './hooks/useAuth'

import { getApiErrorMessage } from './utils/apiError'

function App() {
    const {
        user,
        loading,
        error,
        isAuthenticated,
        logout,
        refreshUser,
    } = useAuth()

    const [loggingOut, setLoggingOut] = useState(false)

    const [logoutError, setLogoutError] =
        useState<string | null>(null)

    const handleLogout = async () => {
        if (loggingOut) return

        try {
            setLoggingOut(true)
            setLogoutError(null)

            await logout()
        } catch (error) {
            setLogoutError(getApiErrorMessage(error))
        } finally {
            setLoggingOut(false)
        }
    }

    if (loading) {
        return (
            <div className="
                flex min-h-screen items-center
                justify-center gap-3 bg-slate-50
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
                gap-4 bg-slate-50 p-6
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

    return (
        <>
            {isAuthenticated && (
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

                            <p className="
                                text-sm text-slate-500
                            ">
                                {user?.email}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="
                                flex items-center gap-2
                                rounded-lg border border-red-200
                                px-4 py-2 text-sm text-red-600
                                transition hover:bg-red-50
                                disabled:opacity-50
                            "
                        >
                            <LogOut size={16} />

                            {loggingOut
                                ? 'Signing out...'
                                : 'Logout'}
                        </button>
                    </div>

                    {logoutError && (
                        <p
                            role="alert"
                            className="
                                mx-auto mt-3 max-w-4xl
                                text-sm text-red-600
                            "
                        >
                            {logoutError}
                        </p>
                    )}
                </header>
            )}

            <AppRoutes />
        </>
    )
}

export default App