import {
    useEffect,
    useMemo,
    useState,
} from 'react'

import type { Task } from '../types/task'

import type {
    TaskFilters,
} from '../types/taskFilters'

import { filterTasks } from '../utils/filterTasks'

const defaultFilters: TaskFilters = {
    search: '',
    status: 'all',
    priority: 'all',
    deadline: 'all',
    sort: 'newest',
}

export function useTaskFilters(tasks: Task[]) {
    const [filters, setFilters] =
        useState<TaskFilters>(defaultFilters)

    const [now, setNow] = useState(
        () => new Date()
    )

    useEffect(() => {
        const timer = window.setInterval(() => {
            setNow(new Date())
        }, 60000)

        return () => {
            window.clearInterval(timer)
        }
    }, [])

    const updateFilter = <K extends keyof TaskFilters>(
        key: K,
        value: TaskFilters[K]
    ) => {
        setFilters(previous => ({
            ...previous,
            [key]: value,
        }))
    }

    const resetFilters = () => {
        setFilters(defaultFilters)
    }

    const filteredTasks = useMemo(() => {
        return filterTasks(tasks, filters, now)
    }, [tasks, filters, now])

    const hasActiveFilters =
        filters.search.trim() !== '' ||
        filters.status !== 'all' ||
        filters.priority !== 'all' ||
        filters.deadline !== 'all' ||
        filters.sort !== 'newest'

    return {
        filters,
        updateFilter,
        resetFilters,
        filteredTasks,
        hasActiveFilters,
        filteredCount: filteredTasks.length,
        totalCount: tasks.length,
    }
}