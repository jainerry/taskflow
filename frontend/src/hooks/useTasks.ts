import { useState } from 'react'
import type { Task } from '../types/task'

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([])

    const addTask = (title: string) => {
        const trimmedTitle = title.trim()

        if (!trimmedTitle) return

        const newTask: Task = {
            id: crypto.randomUUID(),
            title: trimmedTitle,
            completed: false,
        }

        setTasks(previousTasks => [
            ...previousTasks,
            newTask,
        ])
    }

    const toggleTask = (id: string) => {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? {
                        ...task,
                        completed: !task.completed,
                    }
                    : task
            )
        )
    }

    const deleteTask = (id: string) => {
        setTasks(previousTasks =>
            previousTasks.filter(
                task => task.id !== id
            )
        )
    }

    const totalTasks = tasks.length

    const completedTasks = tasks.filter(
        task => task.completed
    ).length

    const pendingTasks =
        totalTasks - completedTasks

    return {
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        totalTasks,
        pendingTasks,
        completedTasks,
    }
}