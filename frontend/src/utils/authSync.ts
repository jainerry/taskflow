const AUTH_SYNC_KEY = 'taskflow:auth-event'

export type AuthSyncEvent =
    | 'login'
    | 'logout'
    | 'register'
    | 'expired'

/**
 * Notify other browser tabs about an authentication change.
 */
export function broadcastAuthEvent(
    event: AuthSyncEvent
): void {
    try {
        const payload = {
            event,
            timestamp: Date.now(),
            id: crypto.randomUUID(),
        }

        localStorage.setItem(
            AUTH_SYNC_KEY,
            JSON.stringify(payload)
        )
    } catch {
        // Authentication still works if storage is unavailable.
    }
}

/**
 * Listen for authentication changes in other tabs.
 */
export function subscribeToAuthEvents(
    callback: (event: AuthSyncEvent) => void
): () => void {
    const handleStorage = (event: StorageEvent) => {
        if (
            event.key !== AUTH_SYNC_KEY ||
            !event.newValue
        ) {
            return
        }

        try {
            const payload: unknown =
                JSON.parse(event.newValue)

            if (
                typeof payload !== 'object' ||
                payload === null ||
                !('event' in payload)
            ) {
                return
            }

            const authEvent = payload.event

            if (
                authEvent === 'login' ||
                authEvent === 'logout' ||
                authEvent === 'register' ||
                authEvent === 'expired'
            ) {
                callback(authEvent)
            }
        } catch {
            // Ignore malformed event data.
        }
    }

    window.addEventListener('storage', handleStorage)

    return () => {
        window.removeEventListener(
            'storage',
            handleStorage
        )
    }
}