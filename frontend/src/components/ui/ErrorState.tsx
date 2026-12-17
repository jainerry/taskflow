import {
    AlertCircle,
    RefreshCw,
} from 'lucide-react'

interface ErrorStateProps {
    title?: string
    message: string
    onRetry?: () => void
}

function ErrorState({
    title = 'Something went wrong',
    message,
    onRetry,
}: ErrorStateProps) {
    return (
        <div
            role="alert"
            className="
                flex flex-col items-center
                justify-center rounded-xl
                border border-slate-200
                bg-white px-6 py-16
                text-center shadow-sm
            "
        >
            <div className="
                mb-5 flex h-20 w-20
                items-center justify-center
                rounded-full bg-red-50
            ">
                <AlertCircle
                    size={38}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-red-500"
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
                {message}
            </p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="
                        mt-6 flex items-center gap-2
                        rounded-lg bg-indigo-600
                        px-5 py-3 text-sm font-medium
                        text-white shadow-sm
                        transition-colors
                        hover:bg-indigo-700
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-indigo-600
                    "
                >
                    <RefreshCw
                        size={16}
                        aria-hidden="true"
                    />

                    Try Again
                </button>
            )}
        </div>
    )
}

export default ErrorState