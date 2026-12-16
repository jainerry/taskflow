import { useState } from 'react'
import type { FormEvent } from 'react'

import {
    Trash2,
    Pencil,
    Check,
    X,
} from 'lucide-react'

import PriorityBadge from './PriorityBadge'
import PrioritySelect from './PrioritySelect'
import DeadlineBadge from './DeadlineBadge'
import DescriptionField from './DescriptionField'
import TaskDescription from './TaskDescription'

import type {
    Task,
    TaskPriority,
    UpdateTaskPayload,
} from '../types/task'

interface TaskItemProps {
    task: Task

    onToggle: (id: number) => void

    onDelete: (id: number) => void

    onUpdate: (
        id: number,
        payload: UpdateTaskPayload
    ) => Promise<boolean>
}

function TaskItem({
    task,
    onToggle,
    onDelete,
    onUpdate,
}: TaskItemProps) {
    const [isEditing, setIsEditing] =
        useState(false)

    const [editTitle, setEditTitle] =
        useState(task.title)

    const [editPriority, setEditPriority] =
        useState<TaskPriority>(task.priority)
    
    const [editDueDate, setEditDueDate] = 
    useState(task.due_date ?? '')

    const [editDescription, setEditDescription] =
    useState(task.description ?? '')

    const startEditing = () => {
        setEditTitle(task.title)
        setEditPriority(task.priority)
        setEditDueDate(task.due_date ?? '')
        setEditDescription(task.description ?? '')
        setIsEditing(true)
    }

    const cancelEditing = () => {
        setEditTitle(task.title)
        setEditPriority(task.priority)
        setEditDueDate(task.due_date ?? '')
        setEditDescription(task.description ?? '')
        setIsEditing(false)
    }

    const saveEditing = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        const trimmedTitle = editTitle.trim()

        if (!trimmedTitle) return

        const payload: UpdateTaskPayload = {}

        if (trimmedTitle !== task.title) {
            payload.title = trimmedTitle
        }

        if (editPriority !== task.priority) {
            payload.priority = editPriority
        }

        const normalizedDueDate = editDueDate || null

        if (normalizedDueDate !== task.due_date) {
            payload.due_date = normalizedDueDate
        }

        const normalizedDescription =
            editDescription.trim() || null

        if (normalizedDescription !== task.description) {
            payload.description = normalizedDescription
        }

        if (Object.keys(payload).length === 0) {
            setIsEditing(false)
            return
        }

        const success = await onUpdate(
            task.id,
            payload
        )

        if (success) {
            setIsEditing(false)
        }
    }

    return (
        <div className="
            flex items-start gap-3
            rounded-lg border border-slate-200
            p-4 transition hover:border-indigo-300
        ">
            {isEditing ? (
                <form
                    onSubmit={saveEditing}
                    onKeyDown={event => {
                        if (event.key === 'Escape') {
                            cancelEditing()
                        }
                    }}
                    className="
                        flex min-w-0 flex-1
                        flex-wrap items-center gap-2
                    "
                >
                    <input
                        type="text"
                        value={editTitle}
                        onChange={event =>
                            setEditTitle(event.target.value)
                        }
                        maxLength={255}
                        autoFocus
                        aria-label="Edit task title"
                        className="
                            min-w-0 basis-full rounded-lg
                            border border-indigo-400
                            px-3 py-3 outline-none
                            focus:ring-2 focus:ring-indigo-200
                            sm:flex-1
                        "
                    />

                    <div className="w-full basis-full">
                        <DescriptionField
                            value={editDescription}
                            onChange={setEditDescription}
                            label="Edit task description"
                        />
                    </div>

                    <PrioritySelect
                        value={editPriority}
                        onChange={setEditPriority}
                        label="Edit task priority"
                    />

                    <input
                        type="date"
                        value={editDueDate}
                        onChange={event =>
                            setEditDueDate(event.target.value)
                        }
                        aria-label="Edit task due date"
                        className="
                            min-w-0 rounded-lg border
                            border-slate-300 px-3 py-3
                            text-sm text-slate-700 outline-none
                            focus:border-indigo-500
                        "
                    />

                    <button
                        type="submit"
                        disabled={!editTitle.trim()}
                        aria-label="Save task"
                        title="Save changes"
                        className="
                            rounded-lg p-2
                            text-green-600
                            hover:bg-green-50
                            disabled:opacity-40
                        "
                    >
                        <Check size={20} />
                    </button>

                    <button
                        type="button"
                        onClick={cancelEditing}
                        aria-label="Cancel editing"
                        title="Cancel"
                        className="
                            rounded-lg p-2
                            text-slate-500
                            hover:bg-slate-100
                        "
                    >
                        <X size={20} />
                    </button>
                </form>
            ) : (
                <>
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggle(task.id)}
                        aria-label={`Complete ${task.title}`}
                        className="
                            h-5 w-5 shrink-0
                            cursor-pointer accent-indigo-600
                        "
                    />

                    <div className="
                        flex min-w-0 flex-1
                        flex-wrap items-center gap-2
                    ">
                        <span
                            className={`min-w-0 break-words ${
                                task.completed
                                    ? 'text-slate-400 line-through'
                                    : 'text-slate-700'
                            }`}
                        >
                            {task.title}
                        </span>

                        <PriorityBadge
                            priority={task.priority}
                        />

                        <DeadlineBadge
                            dueDate={task.due_date}
                            completed={task.completed}
                        />

                        <TaskDescription
                            description={task.description}
                            completed={task.completed}
                        />

                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                        <button
                            type="button"
                            onClick={startEditing}
                            aria-label={`Edit ${task.title}`}
                            title="Edit task"
                            className="
                                rounded-lg p-2
                                text-indigo-500
                                hover:bg-indigo-50
                                hover:text-indigo-700
                            "
                        >
                            <Pencil size={18} />
                        </button>

                        <button
                            type="button"
                            onClick={() => onDelete(task.id)}
                            aria-label={`Delete ${task.title}`}
                            title="Delete task"
                            className="
                                rounded-lg p-2
                                text-red-500
                                hover:bg-red-50
                                hover:text-red-700
                            "
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}

export default TaskItem