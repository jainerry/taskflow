export type DeadlineStatus =
    | 'overdue'
    | 'today'
    | 'tomorrow'
    | 'upcoming'
    | 'completed'

interface DeadlineInfo {
    label: string
    status: DeadlineStatus
    className: string
}

function formatLocalDate(date: Date): string {
    const year = date.getFullYear()

    const month = String(
        date.getMonth() + 1
    ).padStart(2, '0')

    const day = String(
        date.getDate()
    ).padStart(2, '0')

    return `${year}-${month}-${day}`
}

export function getDeadlineInfo(
    dueDate: string | null,
    completed: boolean,
    now: Date = new Date()
): DeadlineInfo | null {
    if (!dueDate) return null

    const today = formatLocalDate(now)

    const tomorrowDate = new Date(now)

    tomorrowDate.setDate(
        tomorrowDate.getDate() + 1
    )

    const tomorrow = formatLocalDate(tomorrowDate)

    const formattedDate = new Date(
        `${dueDate}T00:00:00`
    ).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

    if (completed) {
        return {
            label: formattedDate,
            status: 'completed',
            className: 'bg-slate-100 text-slate-500',
        }
    }

    if (dueDate < today) {
        return {
            label: `Overdue · ${formattedDate}`,
            status: 'overdue',
            className: 'bg-red-50 text-red-700',
        }
    }

    if (dueDate === today) {
        return {
            label: 'Today',
            status: 'today',
            className: 'bg-amber-50 text-amber-700',
        }
    }

    if (dueDate === tomorrow) {
        return {
            label: 'Tomorrow',
            status: 'tomorrow',
            className: 'bg-blue-50 text-blue-700',
        }
    }

    return {
        label: formattedDate,
        status: 'upcoming',
        className: 'bg-indigo-50 text-indigo-700',
    }
}