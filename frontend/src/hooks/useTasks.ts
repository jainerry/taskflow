import { useEffect, useState } from 'react'

import { taskService } from '../services/taskService'

import {
    getApiErrorMessage,
    getApiErrorStatus,
} from '../utils/apiError'

import type {
    Task,
    UpdateTaskPayload,
    TaskPriority,
} from '../types/task'

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([])

    const [loading, setLoading] = useState(true)

    const [saving, setSaving] = useState(false)

    const [loadError, setLoadError] =
        useState<string | null>(null)

    const [error, setError] =
        useState<string | null>(null)

    const [retryCount, setRetryCount] = useState(0)

    /**
     * Retrieve tasks for the authenticated user.
     */
    useEffect(() => {
        const controller = new AbortController()

        const fetchTasks = async () => {
            try {
                const data = await taskService.getAll(
                    controller.signal
                )

                if (controller.signal.aborted) return

                setTasks(data)
            } catch (error) {
                if (controller.signal.aborted) return

                setLoadError(
                    getApiErrorMessage(error)
                )
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        void fetchTasks()

        return () => {
            controller.abort()
        }
    }, [retryCount])

    /**
     * Retry a failed task list request.
     */
    const retryTasks = () => {
        if (loading || saving) return

        setLoadError(null)
        setError(null)
        setLoading(true)

        setRetryCount(previous => previous + 1)
    }

    /**
     * Dismiss a task operation error.
     */
    const clearError = () => {
        setError(null)
    }

    /**
     * Handle errors when modifying existing tasks.
     */
    const handleTaskError = (
        error: unknown,
        taskId: number
    ): void => {
        const status = getApiErrorStatus(error)

        if (status === 401) {
            return
        }

        if (status === 404) {
            setTasks(previousTasks =>
                previousTasks.filter(
                    task => task.id !== taskId
                )
            )

            setError(
                'This task is no longer available. Your task list has been updated.'
            )

            return
        }

        setError(getApiErrorMessage(error))
    }

    /**
     * Create a new task.
     */
    const addTask = async (
        title: string,
        priority: TaskPriority = 'medium',
        dueDate: string | null = null,
        description: string | null = null
    ): Promise<boolean> => {
        if (
            !title.trim() ||
            saving ||
            loading ||
            loadError
        ) {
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
            if (getApiErrorStatus(error) !== 401) {
                setError(getApiErrorMessage(error))
            }

            return false
        } finally {
            setSaving(false)
        }
    }

    /**
     * Update an existing task.
     */
    const updateTask = async (
        id: number,
        payload: UpdateTaskPayload
    ): Promise<boolean> => {
        if (saving || loading || loadError) {
            return false
        }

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
            handleTaskError(error, id)

            return false
        } finally {
            setSaving(false)
        }
    }

    /**
     * Toggle task completion.
     */
    const toggleTask = async (id: number) => {
        const task = tasks.find(
            task => task.id === id
        )

        if (!task) return

        await updateTask(id, {
            completed: !task.completed,
        })
    }

    /**
     * Delete an existing task.
     */
    const deleteTask = async (id: number) => {
        if (saving || loading || loadError) return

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
            handleTaskError(error, id)
        } finally {
            setSaving(false)
        }
    }

    /**
     * Calculate dashboard statistics.
     */
    const totalTasks = tasks.length

    const completedTasks = tasks.filter(
        task => task.completed
    ).length

    const pendingTasks = totalTasks - completedTasks

    return {
        tasks,
        loading,
        saving,
        loadError,
        error,
        retryTasks,
        clearError,
        addTask,
        updateTask,
        toggleTask,
        deleteTask,
        totalTasks,
        pendingTasks,
        completedTasks,
    }
}