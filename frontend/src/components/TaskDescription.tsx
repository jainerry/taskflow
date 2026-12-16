import { useState } from 'react'

import {
    ChevronDown,
    ChevronUp,
} from 'lucide-react'

interface TaskDescriptionProps {
    description: string | null
    completed?: boolean
}

function TaskDescription({
    description,
    completed = false,
}: TaskDescriptionProps) {
    const [expanded, setExpanded] =
        useState(false)

    if (!description?.trim()) {
        return null
    }

    const characterLimit = 120

    const isLong =
        description.length > characterLimit

    const displayText =
        isLong && !expanded
            ? `${description.slice(0, characterLimit)}...`
            : description

    return (
        <div className="mt-2 w-full">
            <p
                className={`
                    whitespace-pre-wrap
                    break-words text-sm leading-6
                    ${
                        completed
                            ? 'text-slate-400'
                            : 'text-slate-500'
                    }
                `}
            >
                {displayText}
            </p>

            {isLong && (
                <button
                    type="button"
                    onClick={() =>
                        setExpanded(previous => !previous)
                    }
                    aria-expanded={expanded}
                    className="
                        mt-1 inline-flex items-center
                        gap-1 text-xs font-medium
                        text-indigo-600
                        hover:text-indigo-800
                    "
                >
                    {expanded ? (
                        <>
                            Show less

                            <ChevronUp size={14} />
                        </>
                    ) : (
                        <>
                            Show more

                            <ChevronDown size={14} />
                        </>
                    )}
                </button>
            )}
        </div>
    )
}

export default TaskDescription