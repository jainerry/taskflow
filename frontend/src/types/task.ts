export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
    id: number
    title: string
    description: string | null
    completed: boolean
    priority: TaskPriority
    due_date: string | null
    completed_at: string | null
    created_at: string
    updated_at: string
}

export interface CreateTaskPayload {
    title: string
    description?: string | null
    completed?: boolean
    priority?: TaskPriority
    due_date?: string | null
}

export type UpdateTaskPayload = Partial<CreateTaskPayload>

export interface ApiResponse<T> {
    data: T
}

export interface ApiError {
    message: string
    errors?: Record<string, string[]>
}