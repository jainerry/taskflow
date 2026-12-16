import type { TaskPriority } from '../types/task'

import { priorityConfig } from '../utils/taskPriority'

interface PriorityBadgeProps {
    priority: TaskPriority
}

function PriorityBadge({
    priority,
}: PriorityBadgeProps) {
    const config = priorityConfig[priority]

    return (
        <span
            className={`
                inline-flex items-center gap-1.5
                rounded-full border px-2.5 py-1
                text-xs font-medium
                ${config.badgeClass}
            `}
        >
            <span
                aria-hidden="true"
                className={`
                    h-1.5 w-1.5 rounded-full
                    ${config.dotClass}
                `}
            />

            {config.label}
        </span>
    )
}

export default PriorityBadge