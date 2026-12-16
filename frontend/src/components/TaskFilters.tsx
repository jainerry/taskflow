import {
    Search,
    RotateCcw,
    SlidersHorizontal,
    X,
} from 'lucide-react'

import type {
    TaskFilters as FilterValues,
    TaskStatusFilter,
    TaskPriorityFilter,
    TaskDeadlineFilter,
    TaskSortOption,
} from '../types/taskFilters'

interface TaskFiltersProps {
    filters: FilterValues

    onChange: <K extends keyof FilterValues>(
        key: K,
        value: FilterValues[K]
    ) => void

    onReset: () => void

    hasActiveFilters: boolean

    filteredCount: number

    totalCount: number
}

const selectClass = `
    w-full rounded-lg border
    border-slate-300 bg-white
    px-3 py-2.5 text-sm
    text-slate-700 outline-none
    transition
    focus:border-indigo-500
    focus:ring-2 focus:ring-indigo-100
`

function TaskFilters({
    filters,
    onChange,
    onReset,
    hasActiveFilters,
    filteredCount,
    totalCount,
}: TaskFiltersProps) {
    return (
        <section
            aria-label="Task filters"
            className="mb-6 space-y-4"
        >
            <div className="relative">
                <Search
                    size={18}
                    className="
                        absolute left-3 top-1/2
                        -translate-y-1/2 text-slate-400
                    "
                />

                <input
                    type="text"
                    value={filters.search}
                    onChange={event =>
                        onChange(
                            'search',
                            event.target.value
                        )
                    }
                    placeholder="Search title or description..."
                    aria-label="Search tasks"
                    className="
                        w-full rounded-lg border
                        border-slate-300 py-3
                        pl-10 pr-10 text-sm
                        outline-none transition
                        focus:border-indigo-500
                        focus:ring-2 focus:ring-indigo-100
                    "
                />

                {filters.search && (
                    <button
                        type="button"
                        onClick={() =>
                            onChange('search', '')
                        }
                        aria-label="Clear search"
                        className="
                            absolute right-3 top-1/2
                            -translate-y-1/2
                            text-slate-400
                            hover:text-slate-700
                        "
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <div className="
                grid grid-cols-2 gap-3
                lg:grid-cols-4
            ">
                <select
                    value={filters.status}
                    aria-label="Filter by status"
                    onChange={event =>
                        onChange(
                            'status',
                            event.target.value as TaskStatusFilter
                        )
                    }
                    className={selectClass}
                >
                    <option value="all">
                        All statuses
                    </option>

                    <option value="pending">
                        Pending
                    </option>

                    <option value="completed">
                        Completed
                    </option>
                </select>

                <select
                    value={filters.priority}
                    aria-label="Filter by priority"
                    onChange={event =>
                        onChange(
                            'priority',
                            event.target.value as TaskPriorityFilter
                        )
                    }
                    className={selectClass}
                >
                    <option value="all">
                        All priorities
                    </option>

                    <option value="high">
                        High
                    </option>

                    <option value="medium">
                        Medium
                    </option>

                    <option value="low">
                        Low
                    </option>
                </select>

                <select
                    value={filters.deadline}
                    aria-label="Filter by deadline"
                    onChange={event =>
                        onChange(
                            'deadline',
                            event.target.value as TaskDeadlineFilter
                        )
                    }
                    className={selectClass}
                >
                    <option value="all">
                        All deadlines
                    </option>

                    <option value="overdue">
                        Overdue
                    </option>

                    <option value="today">
                        Today
                    </option>

                    <option value="tomorrow">
                        Tomorrow
                    </option>

                    <option value="upcoming">
                        Upcoming
                    </option>

                    <option value="no_deadline">
                        No deadline
                    </option>
                </select>

                <select
                    value={filters.sort}
                    aria-label="Sort tasks"
                    onChange={event =>
                        onChange(
                            'sort',
                            event.target.value as TaskSortOption
                        )
                    }
                    className={selectClass}
                >
                    <option value="newest">
                        Newest first
                    </option>

                    <option value="oldest">
                        Oldest first
                    </option>

                    <option value="priority_high">
                        High priority first
                    </option>

                    <option value="priority_low">
                        Low priority first
                    </option>

                    <option value="due_date">
                        Due date
                    </option>

                    <option value="alphabetical">
                        Alphabetical
                    </option>
                </select>
            </div>

            <div className="
                flex flex-wrap items-center
                justify-between gap-2
            ">
                <div
                    aria-live="polite"
                    className="
                        flex items-center gap-2
                        text-sm text-slate-500
                    "
                >
                    <SlidersHorizontal size={16} />

                    <span>
                        Showing {filteredCount} of {totalCount} tasks
                    </span>
                </div>

                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="
                            flex items-center gap-1.5
                            text-sm font-medium
                            text-indigo-600
                            hover:text-indigo-800
                        "
                    >
                        <RotateCcw size={15} />

                        Clear filters
                    </button>
                )}
            </div>
        </section>
    )
}

export default TaskFilters