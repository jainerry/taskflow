import api from './api'

import type {
    Task,
    CreateTaskPayload,
    UpdateTaskPayload,
    ApiResponse,
} from '../types/task'

export const taskService = {
    async getAll(signal?: AbortSignal): Promise<Task[]> {
        const response = await api.get<ApiResponse<Task[]>>(
            '/tasks',
            { signal }
        )

        return response.data.data
    },

    async getById(id: number): Promise<Task> {
        const response = await api.get<ApiResponse<Task>>(
            `/tasks/${id}`
        )

        return response.data.data
    },

    async create(payload: CreateTaskPayload): Promise<Task> {
        const response = await api.post<ApiResponse<Task>>(
            '/tasks',
            payload
        )

        return response.data.data
    },

    async update(
        id: number,
        payload: UpdateTaskPayload
    ): Promise<Task> {
        const response = await api.patch<ApiResponse<Task>>(
            `/tasks/${id}`,
            payload
        )

        return response.data.data
    },

    async delete(id: number): Promise<void> {
        await api.delete(`/tasks/${id}`)
    },
}