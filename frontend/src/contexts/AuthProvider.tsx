import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from 'react'

import type { ReactNode } from 'react'

import { AuthContext } from './AuthContext'

import { authService } from '../services/authService'

import { getApiErrorMessage } from '../utils/apiError'

import { setupAuthInterceptor } from '../interceptors/authInterceptor'

import { initializeCsrf } from '../services/api'

import type {
    User,
    LoginPayload,
    RegisterPayload,
    AuthContextType,
} from '../types/auth'

import {
    broadcastAuthEvent,
    subscribeToAuthEvents,
} from '../utils/authSync'

interface AuthProviderProps {
    children: ReactNode
}

export function AuthProvider({
    children,
}: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null)

    const [loading, setLoading] = useState(true)

    const [error, setError] = useState<string | null>(
        null
    )

    const [sessionNotice, setSessionNotice] =
        useState<string | null>(null)

    const requestId = useRef(0)

    /**
     * Clear the current authentication state.
     */
    const clearSession = useCallback(() => {
        requestId.current++

        setUser(null)
        setError(null)
        setLoading(false)
    }, [])

    /**
     * Clear an expired authenticated session.
     */
    const expireSession = useCallback(() => {
        clearSession()

        setSessionNotice(
            'Your session has expired. Please sign in again.'
        )

        broadcastAuthEvent('expired')
    }, [clearSession])

    /**
     * Retrieve the currently authenticated user.
     */
    const refreshUser = useCallback(async () => {
        const currentRequest = ++requestId.current

        setLoading(true)
        setError(null)

        try {
            const authenticatedUser =
                await authService.getUser()

            if (currentRequest === requestId.current) {
                setUser(authenticatedUser)
            }
        } catch (error) {
            if (currentRequest === requestId.current) {
                setError(getApiErrorMessage(error))
            }
        } finally {
            if (currentRequest === requestId.current) {
                setLoading(false)
            }
        }
    }, [])

    /**
     * Recover from an expired CSRF token without
     * replacing the dashboard when the session is valid.
     */
    const recoverCsrf = useCallback(async () => {
        const currentRequest = requestId.current

        try {
            await initializeCsrf()

            if (currentRequest !== requestId.current) {
                return
            }

            const authenticatedUser =
                await authService.getUser()

            if (currentRequest !== requestId.current) {
                return
            }

            if (!authenticatedUser) {
                expireSession()

                return
            }

            setUser(authenticatedUser)
            setError(null)
        } catch (error) {
            if (currentRequest !== requestId.current) {
                return
            }

            setError(getApiErrorMessage(error))
        }
    }, [expireSession])

    /**
     * Restore the existing session on application startup.
     */
    useEffect(() => {
        let cancelled = false

        const currentRequest = ++requestId.current

        const restoreSession = async () => {
            try {
                const authenticatedUser =
                    await authService.getUser()

                if (
                    cancelled ||
                    currentRequest !== requestId.current
                ) {
                    return
                }

                setUser(authenticatedUser)
                setError(null)
            } catch (error) {
                if (
                    cancelled ||
                    currentRequest !== requestId.current
                ) {
                    return
                }

                setError(getApiErrorMessage(error))
            } finally {
                if (
                    !cancelled &&
                    currentRequest === requestId.current
                ) {
                    setLoading(false)
                }
            }
        }

        void restoreSession()

        return () => {
            cancelled = true
        }
    }, [])

    /**
     * Register authentication error handling before
     * dashboard task retrieval effects run.
     */
    useLayoutEffect(() => {
        if (!user) {
            return
        }

        const removeInterceptor = setupAuthInterceptor({
            onUnauthenticated: expireSession,
            onCsrfExpired: recoverCsrf,
        })

        return removeInterceptor
    }, [user, expireSession, recoverCsrf])

    /**
     * Synchronize authentication between browser tabs.
     */
    useEffect(() => {
        const unsubscribe = subscribeToAuthEvents(
            event => {
                if (
                    event === 'logout' ||
                    event === 'expired'
                ) {
                    clearSession()

                    setSessionNotice(
                        event === 'expired'
                            ? 'Your session has expired. Please sign in again.'
                            : 'You have signed out in another tab.'
                    )
                } else {
                    setSessionNotice(null)
                }

                void refreshUser()
            }
        )

        return unsubscribe
    }, [clearSession, refreshUser])

    /**
     * Authenticate an existing user.
     */
    const login = useCallback(
        async (payload: LoginPayload): Promise<User> => {
            const authenticatedUser =
                await authService.login(payload)

            requestId.current++

            setUser(authenticatedUser)
            setError(null)
            setLoading(false)
            setSessionNotice(null)

            broadcastAuthEvent('login')

            return authenticatedUser
        },
        []
    )

    /**
     * Register a new account.
     */
    const register = useCallback(
        async (
            payload: RegisterPayload
        ): Promise<User> => {
            const registeredUser =
                await authService.register(payload)

            requestId.current++

            setUser(registeredUser)
            setError(null)
            setLoading(false)
            setSessionNotice(null)

            broadcastAuthEvent('register')

            return registeredUser
        },
        []
    )

    /**
     * End the authenticated session.
     */
    const logout = useCallback(async () => {
        await authService.logout()

        clearSession()

        setSessionNotice(null)

        broadcastAuthEvent('logout')
    }, [clearSession])

    /**
     * Clear session errors.
     */
    const clearError = useCallback(() => {
        setError(null)
    }, [])

    /**
     * Determine authentication status.
     */
    const isAuthenticated = user !== null

    /**
     * Share authentication state and functions.
     */
    const value = useMemo<AuthContextType>(
        () => ({
            user,
            loading,
            error,
            isAuthenticated,
            login,
            register,
            logout,
            refreshUser,
            clearError,
        }),
        [
            user,
            loading,
            error,
            isAuthenticated,
            login,
            register,
            logout,
            refreshUser,
            clearError,
        ]
    )

    return (
        <AuthContext.Provider value={value}>
            {!user && !loading && !error && sessionNotice && (
                <div
                    role="status"
                    className="
                        fixed left-1/2 top-5 z-50
                        flex w-[calc(100%-2rem)]
                        max-w-md -translate-x-1/2
                        items-center justify-between gap-4
                        rounded-xl border border-amber-200
                        bg-amber-50 px-5 py-4
                        text-sm text-amber-800
                        shadow-lg
                    "
                >
                    <span>{sessionNotice}</span>

                    <button
                        type="button"
                        aria-label="Dismiss notification"
                        onClick={() => setSessionNotice(null)}
                        className="
                            shrink-0 rounded-lg
                            px-2 py-1 font-medium
                            transition hover:bg-amber-100
                        "
                    >
                        Close
                    </button>
                </div>
            )}

            {children}
        </AuthContext.Provider>
    )
}
