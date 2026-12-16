interface TaskStatsProps {
    total: number
    pending: number
    completed: number
}

function TaskStats({
    total,
    pending,
    completed,
}: TaskStatsProps) {
    return (
        <div className="mb-6 grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">
                    Total
                </p>

                <p className="text-2xl font-bold text-indigo-600">
                    {total}
                </p>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">
                    Pending
                </p>

                <p className="text-2xl font-bold text-amber-600">
                    {pending}
                </p>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">
                    Completed
                </p>

                <p className="text-2xl font-bold text-green-600">
                    {completed}
                </p>
            </div>
        </div>
    )
}

export default TaskStats