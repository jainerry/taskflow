import { useState } from 'react'
import type { FormEvent } from 'react'

import {
    Plus,
    CalendarDays,
} from 'lucide-react'

import PrioritySelect from './PrioritySelect'
import DescriptionField from './DescriptionField'

import type { TaskPriority } from '../types/task'

interface TaskFormProps {
    onAddTask: (
        title: string,
        priority: TaskPriority,
        dueDate: string | null,
        description: string | null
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

    const [dueDate, setDueDate] = useState('')

    const [description, setDescription] = useState('')

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const trimmedTitle = title.trim()

        if (!trimmedTitle || saving) return

        const success = await onAddTask(
            trimmedTitle,
            priority,
            dueDate || null,
            description.trim() || null
        )

        if (success) {
            setTitle('')
            setPriority('medium')
            setDueDate('')
            setDescription('')
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 space-y-3"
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
                    w-full rounded-lg border
                    border-slate-300 px-4 py-3
                    outline-none focus:border-indigo-500
                    focus:ring-2 focus:ring-indigo-100
                    disabled:bg-slate-100
                "
            />

            <DescriptionField
                value={description}
                onChange={setDescription}
                disabled={saving}
                label="New task description"
            />

            <div className="
                flex flex-col gap-3
                sm:flex-row sm:items-center
            ">
                <PrioritySelect
                    value={priority}
                    onChange={setPriority}
                    disabled={saving}
                    label="New task priority"
                />

                <div className="
                    flex min-w-0 flex-1 items-center
                    gap-2 rounded-lg border
                    border-slate-300 px-3 py-3
                    focus-within:border-indigo-500
                ">
                    <CalendarDays
                        size={18}
                        className="shrink-0 text-slate-400"
                    />

                    <input
                        type="date"
                        value={dueDate}
                        disabled={saving}
                        onChange={event =>
                            setDueDate(event.target.value)
                        }
                        aria-label="Task due date"
                        className="
                            min-w-0 flex-1
                            text-sm text-slate-700
                            outline-none
                        "
                    />
                </div>

                <button
                    type="submit"
                    disabled={!title.trim() || saving}
                    className="
                        flex items-center justify-center
                        gap-2 rounded-lg bg-indigo-600
                        px-5 py-3 text-white transition
                        hover:bg-indigo-700
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    <Plus size={18} />

                    Add Task
                </button>
            </div>
        </form>
    )
}

export default TaskForm