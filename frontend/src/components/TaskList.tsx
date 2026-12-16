import type {
    Task,
    UpdateTaskPayload,
} from '../types/task'

import TaskItem from './TaskItem'

interface TaskListProps {
    tasks: Task[]
    onToggle: (id: number) => void
    onDelete: (id: number) => void
    onUpdate: (
        id: number,
        payload: UpdateTaskPayload
    ) => Promise<boolean>
}

function TaskList({
    tasks,
    onToggle,
    onDelete,
    onUpdate,
}: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <p className="py-8 text-center text-slate-400">
                No tasks yet. Add your first task!
            </p>
        )
    }

    return (
        <div className="space-y-3">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                />
            ))}
        </div>
    )
}

export default TaskList