import {
    ListTodo,
    LoaderCircle,
    AlertCircle,
    SearchX,
} from 'lucide-react'

import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import TaskStats from '../components/TaskStats'
import TaskFilters from '../components/TaskFilters'

import { useTasks } from '../hooks/useTasks'
import { useTaskFilters } from '../hooks/useTaskFilters'

function Dashboard() {
    const {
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
        <main className="min-h-screen bg-slate-100 p-6">
            <div className="mx-auto max-w-4xl">

                <div className="mb-8 flex items-center gap-3">
                    <ListTodo
                        size={36}
                        className="text-indigo-600"
                    />

                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            TaskFlow
                        </h1>

                        <p className="text-slate-500">
                            Organize your tasks and stay productive.
                        </p>
                    </div>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
                    >
                        <AlertCircle size={20} />

                        <span>{error}</span>

                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="ml-auto underline"
                        >
                            Reload
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="flex items-center justify-center gap-3 py-16 text-indigo-600">
                        <LoaderCircle
                            size={24}
                            className="animate-spin"
                        />

                        Loading tasks...
                    </div>
                ) : (
                    <>
                        <TaskStats
                            total={totalTasks}
                            pending={pendingTasks}
                            completed={completedTasks}
                        />

                        <div className="rounded-xl bg-white p-6 shadow-sm">

                            <TaskForm
                                onAddTask={addTask}
                                saving={saving}
                            />

                            <div className="my-6 border-t border-slate-200" />

                            <TaskFilters
                                filters={filters}
                                onChange={updateFilter}
                                onReset={resetFilters}
                                hasActiveFilters={hasActiveFilters}
                                filteredCount={filteredCount}
                                totalCount={totalCount}
                            />

                            {saving && (
                                <p
                                    role="status"
                                    className="mb-4 flex items-center gap-2 text-sm text-indigo-600"
                                >
                                    <LoaderCircle
                                        size={16}
                                        className="animate-spin"
                                    />

                                    Saving changes...
                                </p>
                            )}

                            <fieldset disabled={saving}>
                                {filteredTasks.length === 0 &&
                                tasks.length > 0 ? (
                                    <div className="
                                        flex flex-col items-center
                                        justify-center gap-3
                                        py-12 text-center
                                    ">
                                        <SearchX
                                            size={48}
                                            className="text-slate-300"
                                        />

                                        <h3 className="
                                            text-lg font-semibold
                                            text-slate-700
                                        ">
                                            No matching tasks
                                        </h3>

                                        <p className="text-sm text-slate-500">
                                            Try another keyword or adjust your filters.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="
                                                rounded-lg bg-indigo-600
                                                px-4 py-2 text-sm
                                                font-medium text-white
                                                hover:bg-indigo-700
                                            "
                                        >
                                            Clear filters
                                        </button>
                                    </div>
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