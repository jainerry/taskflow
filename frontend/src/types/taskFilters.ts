import type { TaskPriority } from './task'

export type TaskStatusFilter =
    | 'all'
    | 'pending'
    | 'completed'

export type TaskPriorityFilter =
    | 'all'
    | TaskPriority

export type TaskDeadlineFilter =
    | 'all'
    | 'overdue'
    | 'today'
    | 'tomorrow'
    | 'upcoming'
    | 'no_deadline'

export type TaskSortOption =
    | 'newest'
    | 'oldest'
    | 'priority_high'
    | 'priority_low'
    | 'due_date'
    | 'alphabetical'

export interface TaskFilters {
    search: string
    status: TaskStatusFilter
    priority: TaskPriorityFilter
    deadline: TaskDeadlineFilter
    sort: TaskSortOption
}