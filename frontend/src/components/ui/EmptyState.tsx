import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
    icon: LucideIcon
    title: string
    description: string
    actionLabel?: string
    onAction?: () => void
}

function EmptyState({
    icon: Icon,
    title,
    description,
    actionLabel,
    onAction,
}: EmptyStateProps) {
    return (
        <div className="
            flex flex-col items-center
            justify-center px-4 py-14
            text-center
        ">
            <div className="
                mb-5 flex h-20 w-20
                items-center justify-center
                rounded-full bg-indigo-50
            ">
                <Icon
                    size={38}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-indigo-500"
                />
            </div>

            <h2 className="
                text-xl font-semibold
                text-slate-800
            ">
                {title}
            </h2>

            <p className="
                mt-2 max-w-sm text-sm
                leading-6 text-slate-500
            ">
                {description}
            </p>

            {actionLabel && onAction && (
                <button
                    type="button"
                    onClick={onAction}
                    className="
                        mt-6 rounded-lg bg-indigo-600
                        px-5 py-3 text-sm font-medium
                        text-white shadow-sm
                        transition-colors
                        hover:bg-indigo-700
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-indigo-600
                    "
                >
                    {actionLabel}
                </button>
            )}
        </div>
    )
}

export default EmptyState