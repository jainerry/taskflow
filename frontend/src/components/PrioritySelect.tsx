import type { TaskPriority } from '../types/task'

import {
    priorityConfig,
    priorityOptions,
} from '../utils/taskPriority'

interface PrioritySelectProps {
    value: TaskPriority

    onChange: (priority: TaskPriority) => void

    disabled?: boolean

    label?: string
}

function PrioritySelect({
    value,
    onChange,
    disabled = false,
    label = 'Task priority',
}: PrioritySelectProps) {
    return (
        <select
            value={value}
            disabled={disabled}
            aria-label={label}
            onChange={event => {
                const selected = priorityOptions.find(
                    priority => priority === event.target.value
                )

                if (selected) {
                    onChange(selected)
                }
            }}
            className="
                rounded-lg border border-slate-300
                bg-white px-3 py-3 text-sm
                text-slate-700 outline-none
                focus:border-indigo-500
                focus:ring-2 focus:ring-indigo-100
                disabled:opacity-50
            "
        >
            {priorityOptions.map(priority => (
                <option
                    key={priority}
                    value={priority}
                >
                    {priorityConfig[priority].label}
                </option>
            ))}
        </select>
    )
}

export default PrioritySelect