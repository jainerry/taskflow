import type { Task, TaskPriority } from '../types/task'
import type { TaskFilters } from '../types/taskFilters'

import { getDeadlineInfo } from './taskDeadline'

const priorityWeight: Record<TaskPriority, number> = {
    low: 1,
    medium: 2,
    high: 3,
}

export function filterTasks(
    tasks: Task[],
    filters: TaskFilters,
    now: Date = new Date()
): Task[] {
    const keyword = filters.search
        .trim()
        .toLowerCase()

    const results = tasks.filter(task => {
        // Search by title or description
        if (keyword) {
            const title = task.title.toLowerCase()

            const description =
                task.description?.toLowerCase() ?? ''

            const matchesSearch =
                title.includes(keyword) ||
                description.includes(keyword)

            if (!matchesSearch) {
                return false
            }
        }

        // Filter by completion status
        if (
            filters.status === 'pending' &&
            task.completed
        ) {
            return false
        }

        if (
            filters.status === 'completed' &&
            !task.completed
        ) {
            return false
        }

        // Filter by priority
        if (
            filters.priority !== 'all' &&
            task.priority !== filters.priority
        ) {
            return false
        }

        // Filter by deadline
        if (filters.deadline !== 'all') {
            if (filters.deadline === 'no_deadline') {
                return task.due_date === null
            }

            const deadline = getDeadlineInfo(
                task.due_date,
                task.completed,
                now
            )

            if (deadline?.status !== filters.deadline) {
                return false
            }
        }

        return true
    })

    // Sort filtered tasks
    return results.sort((a, b) => {
        switch (filters.sort) {
            case 'oldest':
                return a.id - b.id

            case 'priority_high':
                return (
                    priorityWeight[b.priority] -
                    priorityWeight[a.priority]
                )

            case 'priority_low':
                return (
                    priorityWeight[a.priority] -
                    priorityWeight[b.priority]
                )

            case 'due_date':
                if (!a.due_date && !b.due_date) {
                    return 0
                }

                if (!a.due_date) return 1

                if (!b.due_date) return -1

                return a.due_date.localeCompare(
                    b.due_date
                )

            case 'alphabetical':
                return a.title.localeCompare(
                    b.title,
                    undefined,
                    { sensitivity: 'base' }
                )

            case 'newest':
            default:
                return b.id - a.id
        }
    })
}