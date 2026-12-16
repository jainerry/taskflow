import axios from 'axios'

import api, { initializeCsrf } from './api'

import type {
    User,
    LoginPayload,
    RegisterPayload,
    AuthResponse,
    UserResponse,
    LogoutResponse,
} from '../types/auth'

export const authService = {
    /**
     * Register a new user.
     */
    async register(
        payload: RegisterPayload
    ): Promise<User> {
        await initializeCsrf()

        const response = await api.post<AuthResponse>(
            '/register',
            payload
        )

        return response.data.data
    },

    /**
     * Authenticate an existing user.
     */
    async login(
        payload: LoginPayload
    ): Promise<User> {
        await initializeCsrf()

        const response = await api.post<AuthResponse>(
            '/login',
            payload
        )

        return response.data.data
    },

    /**
     * Retrieve the current authenticated user.
     */
    async getUser(): Promise<User | null> {
        try {
            const response = await api.get<UserResponse>(
                '/user'
            )

            return response.data.data
        } catch (error) {
            if (
                axios.isAxiosError(error) &&
                error.response?.status === 401
            ) {
                return null
            }

            throw error
        }
    },

    /**
     * End the authenticated session.
     */
    async logout(): Promise<void> {
        try {
            await initializeCsrf()

            await api.post<LogoutResponse>(
                '/logout'
            )
        } catch (error) {
            if (
                axios.isAxiosError(error) &&
                error.response?.status === 401 &&
                error.config?.url === '/logout'
            ) {
                return
            }

            throw error
        }
    },
}