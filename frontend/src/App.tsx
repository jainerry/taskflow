
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Plus, Trash2, ListTodo } from 'lucide-react'

interface Task {
    id: string
    title: string
    completed: boolean
}

function App() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [taskTitle, setTaskTitle] = useState('')

    const addTask = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!taskTitle.trim()) return

        const newTask: Task = {
            id: crypto.randomUUID(),
            title: taskTitle.trim(),
            completed: false,
        }

        setTasks(previousTasks => [...previousTasks, newTask])
        setTaskTitle('')
    }

    const toggleTask = (id: string) => {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        )
    }

    const deleteTask = (id: string) => {
        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== id)
        )
    }

    const completedTasks = tasks.filter(
        task => task.completed
    ).length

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

                <div className="mb-6 grid grid-cols-3 gap-4">
                    <div className="rounded-xl bg-white p-4 shadow-sm">
                        <p className="text-sm text-slate-500">Total</p>
                        <p className="text-2xl font-bold text-indigo-600">
                            {tasks.length}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-4 shadow-sm">
                        <p className="text-sm text-slate-500">Pending</p>
                        <p className="text-2xl font-bold text-amber-600">
                            {tasks.length - completedTasks}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-4 shadow-sm">
                        <p className="text-sm text-slate-500">Completed</p>
                        <p className="text-2xl font-bold text-green-600">
                            {completedTasks}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <form
                        onSubmit={addTask}
                        className="mb-6 flex gap-2"
                    >
                        <input
                            type="text"
                            value={taskTitle}
                            onChange={event =>
                                setTaskTitle(event.target.value)
                            }
                            placeholder="Enter a new task..."
                            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                        />

                        <button
                            type="submit"
                            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700"
                        >
                            <Plus size={18} />
                            Add
                        </button>
                    </form>

                    {tasks.length === 0 ? (
                        <p className="py-8 text-center text-slate-400">
                            No tasks yet. Add your first task!
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {tasks.map(task => (
                                <div
                                    key={task.id}
                                    className="flex items-center gap-3 rounded-lg border border-slate-200 p-4"
                                >
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => toggleTask(task.id)}
                                        aria-label={`Complete ${task.title}`}
                                        className="h-5 w-5 accent-indigo-600"
                                    />

                                    <span
                                        className={`flex-1 ${
                                            task.completed
                                                ? 'text-slate-400 line-through'
                                                : 'text-slate-700'
                                        }`}
                                    >
                                        {task.title}
                                    </span>

                                    <button
                                        onClick={() => deleteTask(task.id)}
                                        aria-label={`Delete ${task.title}`}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}

export default App
