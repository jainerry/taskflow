import { ListTodo } from 'lucide-react'

import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import TaskStats from '../components/TaskStats'

import { useTasks } from '../hooks/useTasks'

function Dashboard() {
    const {
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        totalTasks,
        pendingTasks,
        completedTasks,
    } = useTasks()

    return (
        <main className="min-h-screen bg-slate-100 p-6">
            <div className="mx-auto max-w-2xl">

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

                <TaskStats
                    total={totalTasks}
                    pending={pendingTasks}
                    completed={completedTasks}
                />

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <TaskForm
                        onAddTask={addTask}
                    />

                    <TaskList
                        tasks={tasks}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                    />
                </div>

            </div>
        </main>
    )
}

export default Dashboard