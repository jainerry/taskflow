import { useState } from 'react'
import type { FormEvent } from 'react'
import { Plus } from 'lucide-react'

import PrioritySelect from './PrioritySelect'

import type { TaskPriority } from '../types/task'

interface TaskFormProps {
    onAddTask: (
        title: string,
        priority: TaskPriority
    ) => Promise<boolean>

    saving: boolean
}

function TaskForm({
    onAddTask,
    saving,
}: TaskFormProps) {
    const [title, setTitle] = useState('')

    const [priority, setPriority] =
        useState<TaskPriority>('medium')

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const trimmedTitle = title.trim()

        if (!trimmedTitle || saving) return

        const success = await onAddTask(
            trimmedTitle,
            priority
        )

        if (success) {
            setTitle('')
            setPriority('medium')
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 flex flex-col gap-3 sm:flex-row"
        >
            <input
                type="text"
                value={title}
                disabled={saving}
                maxLength={255}
                onChange={event =>
                    setTitle(event.target.value)
                }
                placeholder="Enter a new task..."
                aria-label="New task title"
                className="
                    min-w-0 flex-1 rounded-lg
                    border border-slate-300
                    px-4 py-3 outline-none
                    focus:border-indigo-500
                    focus:ring-2 focus:ring-indigo-100
                    disabled:bg-slate-100
                "
            />

            <PrioritySelect
                value={priority}
                onChange={setPriority}
                disabled={saving}
                label="New task priority"
            />

            <button
                type="submit"
                disabled={!title.trim() || saving}
                className="
                    flex items-center justify-center gap-2
                    rounded-lg bg-indigo-600
                    px-5 py-3 text-white
                    transition hover:bg-indigo-700
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                "
            >
                <Plus size={18} />

                Add
            </button>
        </form>
    )
}

export default TaskForm