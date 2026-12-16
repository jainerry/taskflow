import { useEffect, useState } from 'react'
import axios from 'axios'

import { taskService } from '../services/taskService'

import type {
    Task,
    ApiError,
    UpdateTaskPayload,
    TaskPriority,
} from '../types/task'

function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError<ApiError>(error)) {
        const errors = error.response?.data?.errors

        if (errors) {
            const firstError = Object.values(errors)
                .flat()[0]

            if (firstError) return firstError
        }

        if (!error.response) {
            return 'Unable to connect to the Laravel server.'
        }

        return error.response.data?.message
            || 'Unable to process your request.'
    }

    return 'An unexpected error occurred.'
}

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([])

    const [loading, setLoading] = useState(true)

    const [saving, setSaving] = useState(false)

    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        const fetchTasks = async () => {
            try {
                const data = await taskService.getAll(
                    controller.signal
                )

                if (!controller.signal.aborted) {
                    setTasks(data)
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(getErrorMessage(error))
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        void fetchTasks()

        return () => controller.abort()
    }, [])

    const addTask = async (
        title: string,
        priority: TaskPriority = 'medium',
        dueDate: string | null = null,
        description: string | null = null
    ): Promise<boolean> => {
        if (!title.trim() || saving || loading) {
            return false
        }

        try {
            setSaving(true)
            setError(null)

            const newTask = await taskService.create({
                title: title.trim(),
                description: description?.trim() || null,
                priority,
                completed: false,
                due_date: dueDate,
            })

            setTasks(previousTasks => [
                newTask,
                ...previousTasks,
            ])

            return true
        } catch (error) {
            setError(getErrorMessage(error))

            return false
        } finally {
            setSaving(false)
        }
    }

    const updateTask = async (
        id: number,
        payload: UpdateTaskPayload
    ): Promise<boolean> => {
        if (saving || loading) return false

        try {
            setSaving(true)
            setError(null)

            const updatedTask = await taskService.update(
                id,
                payload
            )

            setTasks(previousTasks =>
                previousTasks.map(task =>
                    task.id === id
                        ? updatedTask
                        : task
                )
            )

            return true
        } catch (error) {
            setError(getErrorMessage(error))

            return false
        } finally {
            setSaving(false)
        }
    }

    const toggleTask = async (id: number) => {
        const task = tasks.find(
            task => task.id === id
        )

        if (!task) return

        await updateTask(id, {
            completed: !task.completed,
        })
    }

    const deleteTask = async (id: number) => {
        if (saving) return

        const confirmed = window.confirm(
            'Are you sure you want to delete this task?'
        )

        if (!confirmed) return

        try {
            setSaving(true)
            setError(null)

            await taskService.delete(id)

            setTasks(previousTasks =>
                previousTasks.filter(
                    task => task.id !== id
                )
            )
        } catch (error) {
            setError(getErrorMessage(error))
        } finally {
            setSaving(false)
        }
    }

    const totalTasks = tasks.length

    const completedTasks = tasks.filter(
        task => task.completed
    ).length

    const pendingTasks = totalTasks - completedTasks

    return {
        tasks,
        loading,
        saving,
        error,
        addTask,
        updateTask,
        toggleTask,
        deleteTask,
        totalTasks,
        pendingTasks,
        completedTasks,
    }
}