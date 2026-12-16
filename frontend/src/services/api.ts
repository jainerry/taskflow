import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',

    headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },

    withCredentials: true,

    withXSRFToken: true,

    timeout: 10000,
})

export async function initializeCsrf(): Promise<void> {
    await api.get('/sanctum/csrf-cookie', {
        baseURL: '/',
    })
}

export default api