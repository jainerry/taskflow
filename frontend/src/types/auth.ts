export interface User {
    id: number
    name: string
    email: string
    email_verified_at: string | null
    created_at: string | null
    updated_at: string | null
}

export interface LoginPayload {
    email: string
    password: string
}

export interface RegisterPayload {
    name: string
    email: string
    password: string
    password_confirmation: string
}

export interface AuthResponse {
    message: string
    data: User
}

export interface UserResponse {
    data: User
}

export interface LogoutResponse {
    message: string
}

export interface ValidationErrors {
    [field: string]: string[]
}

export interface ApiErrorResponse {
    message: string
    errors?: ValidationErrors
}

export interface AuthContextType {
    user: User | null

    loading: boolean

    isAuthenticated: boolean

    error: string | null

    login: (
        payload: LoginPayload
    ) => Promise<User>

    register: (
        payload: RegisterPayload
    ) => Promise<User>

    logout: () => Promise<void>

    refreshUser: () => Promise<void>

    clearError: () => void
}