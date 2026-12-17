import axios from 'axios'

import type {
    ApiErrorResponse,
    ValidationErrors,
} from '../types/auth'

/**
 * Retrieve the HTTP status code from an API error.
 */
export function getApiErrorStatus(
    error: unknown
): number | undefined {
    if (!axios.isAxiosError(error)) {
        return undefined
    }

    return error.response?.status
}

export function getApiErrorMessage(
    error: unknown
): string {
    if (!axios.isAxiosError<ApiErrorResponse>(error)) {
        return 'An unexpected error occurred.'
    }

    if (error.code === 'ECONNABORTED') {
        return 'The request timed out. Please try again.'
    }

    if (!error.response) {
        return 'Unable to connect to the server.'
    }

    const status = error.response.status

    const data = error.response.data

    switch (status) {
        case 401:
            return 'Please sign in to continue.'

        case 403:
            return 'You do not have permission to perform this action.'

        case 404:
            return 'The requested resource was not found.'

        case 419:
            return 'Your session has expired. Please try again.'

        case 422: {
            const errors = data?.errors

            if (errors) {
                const firstError =
                    Object.values(errors).flat()[0]

                if (firstError) {
                    return firstError
                }
            }

            return data?.message ||
                'Please check your submitted information.'
        }

        case 429:
            return 'Too many requests. Please wait before trying again.'

        case 500:
            return 'A server error occurred. Please try again later.'
            
        case 502:
        
        case 503:
            
        case 504:
            return 'The service is temporarily unavailable. Please try again later.'

        default:
            return 'Something went wrong. Please try again later.'
    }
}

export function getValidationErrors(
    error: unknown
): ValidationErrors {
    if (
        axios.isAxiosError<ApiErrorResponse>(error) &&
        error.response?.status === 422
    ) {
        return error.response.data?.errors ?? {}
    }

    return {}
}