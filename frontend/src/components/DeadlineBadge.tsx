import { useEffect, useState } from 'react'

import {
    CalendarDays,
    AlertCircle,
    Clock,
} from 'lucide-react'

import { getDeadlineInfo } from '../utils/taskDeadline'

interface DeadlineBadgeProps {
    dueDate: string | null
    completed: boolean
}

function DeadlineBadge({
    dueDate,
    completed,
}: DeadlineBadgeProps) {
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        if (!dueDate || completed) return

        const timer = window.setInterval(() => {
            setNow(new Date())
        }, 60000)

        return () => window.clearInterval(timer)
    }, [dueDate, completed])

    const deadline = getDeadlineInfo(
        dueDate,
        completed,
        now
    )

    if (!deadline) return null

    const Icon =
        deadline.status === 'overdue'
            ? AlertCircle
            : deadline.status === 'today'
                ? Clock
                : CalendarDays

    return (
        <span
            title={dueDate ?? undefined}
            className={`
                inline-flex items-center gap-1.5
                rounded-full px-2.5 py-1
                text-xs font-medium
                ${deadline.className}
            `}
        >
            <Icon size={13} />

            {deadline.label}
        </span>
    )
}

export default DeadlineBadge