import { Trash2 } from 'lucide-react'
import type { Task } from '../types/task'

interface TaskItemProps {
    task: Task
    onToggle: (id: number) => void
    onDelete: (id: number) => void
}

function TaskItem({
    task,
    onToggle,
    onDelete,
}: TaskItemProps) {
    return (
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-4">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                aria-label={`Complete ${task.title}`}
                className="h-5 w-5 accent-indigo-600"
            />

            <span
                className={`min-w-0 flex-1 break-words ${
                    task.completed
                        ? 'text-slate-400 line-through'
                        : 'text-slate-700'
                }`}
            >
                {task.title}
            </span>

            <button
                type="button"
                onClick={() => onDelete(task.id)}
                aria-label={`Delete ${task.title}`}
                className="text-red-500 hover:text-red-700"
            >
                <Trash2 size={18} />
            </button>
        </div>
    )
}

export default TaskItem