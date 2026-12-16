import axios from 'axios'

import api from '../services/api'

interface AuthInterceptorOptions {
    onUnauthenticated: () => void
    onCsrfExpired: () => Promise<void>
}

export function setupAuthInterceptor({
    onUnauthenticated,
    onCsrfExpired,
}: AuthInterceptorOptions) {
    let checkingSession = false
    let active = true

    const interceptorId =
        api.interceptors.response.use(
            (response) => response,

            async (error: unknown) => {
                if (!active || !axios.isAxiosError(error)) {
                    return Promise.reject(error)
                }

                const status = error.response?.status
                const url = error.config?.url ?? ''

                const excludedEndpoints = [
                    '/login',
                    '/register',
                    '/user',
                    '/sanctum/csrf-cookie',
                ]

                if (excludedEndpoints.includes(url)) {
                    return Promise.reject(error)
                }

                if (status === 401) {
                    onUnauthenticated()
                }

                if (status === 419 && !checkingSession) {
                    try {
                        checkingSession = true

                        await onCsrfExpired()
                    } finally {
                        checkingSession = false
                    }
                }

                return Promise.reject(error)
            }
        )

    return () => {
        active = false

        api.interceptors.response.eject(
            interceptorId
        )
    }
}