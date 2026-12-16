import type { TaskPriority } from '../types/task'

interface PriorityConfig {
    label: string
    badgeClass: string
    dotClass: string
}

export const priorityConfig: Record<
    TaskPriority,
    PriorityConfig
> = {
    low: {
        label: 'Low',
        badgeClass: 'bg-green-50 text-green-700 border-green-200',
        dotClass: 'bg-green-500',
    },

    medium: {
        label: 'Medium',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
        dotClass: 'bg-amber-500',
    },

    high: {
        label: 'High',
        badgeClass: 'bg-red-50 text-red-700 border-red-200',
        dotClass: 'bg-red-500',
    },
}

export const priorityOptions: TaskPriority[] = [
    'low',
    'medium',
    'high',
]