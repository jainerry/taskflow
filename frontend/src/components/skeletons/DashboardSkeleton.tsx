import Skeleton from '../ui/Skeleton'

function StatsSkeleton() {
    return (
        <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
            {Array.from({ length: 3 }, (_, index) => (
                <div
                    key={index}
                    className="
                        rounded-xl bg-white
                        p-4 shadow-sm
                    "
                >
                    <Skeleton className="mb-3 h-4 w-2/3" />

                    <Skeleton className="h-7 w-10" />
                </div>
            ))}
        </div>
    )
}

function TaskFormSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-12 w-full" />

            <Skeleton className="h-24 w-full" />

            <div className="
                flex flex-col gap-3
                sm:flex-row
            ">
                <Skeleton className="h-11 w-full sm:w-28" />

                <Skeleton className="h-11 flex-1" />

                <Skeleton className="h-11 w-full sm:w-32" />
            </div>
        </div>
    )
}

function TaskFiltersSkeleton() {
    return (
        <div className="space-y-4">
            <Skeleton className="h-11 w-full" />

            <div className="
                grid grid-cols-2 gap-3
                sm:grid-cols-4
            ">
                {Array.from({ length: 4 }, (_, index) => (
                    <Skeleton
                        key={index}
                        className="h-10 w-full"
                    />
                ))}
            </div>

            <Skeleton className="h-4 w-36" />
        </div>
    )
}

function TaskCardSkeleton() {
    return (
        <div className="
            rounded-xl border border-slate-200
            bg-white p-4
        ">
            <div className="flex items-start gap-3">
                <Skeleton className="h-5 w-5 shrink-0" />

                <div className="flex-1 space-y-3">
                    <div className="
                        flex flex-wrap items-center gap-3
                    ">
                        <Skeleton className="h-5 w-1/2" />

                        <Skeleton className="h-6 w-16 rounded-full" />

                        <Skeleton className="h-6 w-24 rounded-full" />
                    </div>

                    <Skeleton className="h-4 w-5/6" />

                    <Skeleton className="h-4 w-2/3" />
                </div>

                <div className="flex gap-3">
                    <Skeleton className="h-5 w-5" />

                    <Skeleton className="h-5 w-5" />
                </div>
            </div>
        </div>
    )
}

function DashboardSkeleton() {
    return (
        <div role="status">
            <span className="sr-only">
                Loading your tasks...
            </span>

            <StatsSkeleton />

            <div className="
                rounded-xl bg-white
                p-4 shadow-sm sm:p-6
            ">
                <TaskFormSkeleton />

                <div className="
                    my-6 border-t border-slate-200
                " />

                <TaskFiltersSkeleton />

                <div className="mt-6 space-y-3">
                    {Array.from({ length: 3 }, (_, index) => (
                        <TaskCardSkeleton key={index} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DashboardSkeleton