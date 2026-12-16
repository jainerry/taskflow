import { useState } from 'react'
import type { FormEvent } from 'react'
import { Plus } from 'lucide-react'

interface TaskFormProps {
    onAddTask: (title: string) => void
}

function TaskForm({ onAddTask }: TaskFormProps) {
    const [title, setTitle] = useState('')

    const handleSubmit = (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const trimmedTitle = title.trim()

        if (!trimmedTitle) return

        onAddTask(trimmedTitle)

        setTitle('')
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 flex gap-2"
        >
            <input
                type="text"
                value={title}
                onChange={event =>
                    setTitle(event.target.value)
                }
                placeholder="Enter a new task..."
                aria-label="New task title"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            />

            <button
                type="submit"
                disabled={!title.trim()}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <Plus size={18} />
                Add
            </button>
        </form>
    )
}

export default TaskForm