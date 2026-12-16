import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'

import type { ReactNode } from 'react'

import { AuthContext } from './AuthContext'

import { authService } from '../services/authService'

import { getApiErrorMessage } from '../utils/apiError'

import { setupAuthInterceptor } from '../interceptors/authInterceptor'

import type {
    User,
    LoginPayload,
    RegisterPayload,
    AuthContextType,
} from '../types/auth'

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
     * Restore the existing session on application startup.
     */
    useEffect(() => {
        void refreshUser()

        return () => {
            requestId.current++
        }
    }, [refreshUser])

    /**
     * Handle authentication failures globally.
     */
    useEffect(() => {
        if (!user) {
            return
        }

        const removeInterceptor = setupAuthInterceptor({
            onUnauthenticated: () => {
                clearSession()
            },

            onCsrfExpired: async () => {
                await refreshUser()
            },
        })

        return removeInterceptor
    }, [user, clearSession, refreshUser])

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
            {children}
        </AuthContext.Provider>
    )
}