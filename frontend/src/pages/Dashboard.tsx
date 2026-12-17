import {
    ListTodo,
    LoaderCircle,
    AlertCircle,
    SearchX,
    ClipboardList,
    X,
} from 'lucide-react'

import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import TaskStats from '../components/TaskStats'
import TaskFilters from '../components/TaskFilters'

import DashboardSkeleton from '../components/skeletons/DashboardSkeleton'

import EmptyState from '../components/ui/EmptyState'
import ErrorState from '../components/ui/ErrorState'

import { useTasks } from '../hooks/useTasks'
import { useTaskFilters } from '../hooks/useTaskFilters'

function Dashboard() {
    const {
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
    } = useTasks()

    const {
        filters,
        updateFilter,
        resetFilters,
        filteredTasks,
        hasActiveFilters,
        filteredCount,
        totalCount,
    } = useTaskFilters(tasks)

    return (
        <main className="
            min-h-screen bg-slate-100
            px-4 py-6 sm:p-6
        ">
            <div className="mx-auto max-w-4xl">

                {/* Dashboard heading */}
                <div className="
                    mb-8 flex items-center gap-3
                ">
                    <ListTodo
                        size={36}
                        aria-hidden="true"
                        className="text-indigo-600"
                    />

                    <div>
                        <h1 className="
                            text-3xl font-bold
                            text-slate-900
                        ">
                            TaskFlow
                        </h1>

                        <p className="
                            text-sm text-slate-500
                            sm:text-base
                        ">
                            Organize your tasks and stay productive.
                        </p>
                    </div>
                </div>

                {/* Task operation error */}
                {error && (
                    <div
                        role="alert"
                        className="
                            mb-6 flex items-center gap-3
                            rounded-xl border border-red-200
                            bg-red-50 p-4 text-red-700
                        "
                    >
                        <AlertCircle
                            size={20}
                            aria-hidden="true"
                            className="shrink-0"
                        />

                        <span className="flex-1 text-sm">
                            {error}
                        </span>

                        <button
                            type="button"
                            onClick={clearError}
                            aria-label="Dismiss error"
                            className="
                                rounded-lg p-1
                                transition hover:bg-red-100
                            "
                        >
                            <X size={18} />
                        </button>
                    </div>
                )}

                {/* Dashboard loading state */}
                {loading ? (
                    <DashboardSkeleton />
                ) : loadError ? (
                    <ErrorState
                        title="Unable to load tasks"
                        message={loadError}
                        onRetry={retryTasks}
                    />
                ) : (
                    <>
                        {/* Task statistics */}
                        <TaskStats
                            total={totalTasks}
                            pending={pendingTasks}
                            completed={completedTasks}
                        />

                        <div className="
                            rounded-xl bg-white
                            p-4 shadow-sm sm:p-6
                        ">
                            {/* Create task */}
                            <TaskForm
                                onAddTask={addTask}
                                saving={saving}
                            />

                            <div className="
                                my-6 border-t
                                border-slate-200
                            " />

                            {/* Search and filters */}
                            {(tasks.length > 0 ||
                                hasActiveFilters) && (
                                <TaskFilters
                                    filters={filters}
                                    onChange={updateFilter}
                                    onReset={resetFilters}
                                    hasActiveFilters={hasActiveFilters}
                                    filteredCount={filteredCount}
                                    totalCount={totalCount}
                                />
                            )}

                            {/* Saving indicator */}
                            {saving && (
                                <p
                                    role="status"
                                    className="
                                        mb-4 flex items-center
                                        gap-2 text-sm
                                        text-indigo-600
                                    "
                                >
                                    <LoaderCircle
                                        size={16}
                                        aria-hidden="true"
                                        className="
                                            motion-safe:animate-spin
                                        "
                                    />

                                    Saving changes...
                                </p>
                            )}

                            {/* Task list and empty states */}
                            <fieldset
                                disabled={saving}
                                className="min-w-0"
                            >
                                {tasks.length === 0 ? (
                                    <EmptyState
                                        icon={ClipboardList}
                                        title="Your task list is empty"
                                        description="Add your first task using the form above to start organizing your day."
                                    />
                                ) : filteredTasks.length === 0 ? (
                                    <EmptyState
                                        icon={SearchX}
                                        title="No matching tasks"
                                        description="Try another search keyword or adjust your filters."
                                        actionLabel="Clear filters"
                                        onAction={resetFilters}
                                    />
                                ) : (
                                    <TaskList
                                        tasks={filteredTasks}
                                        onToggle={toggleTask}
                                        onDelete={deleteTask}
                                        onUpdate={updateTask}
                                    />
                                )}
                            </fieldset>
                        </div>
                    </>
                )}

            </div>
        </main>
    )
}

export default Dashboard