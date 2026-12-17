interface SkeletonProps {
    className?: string
}

function Skeleton({
    className = '',
}: SkeletonProps) {
    return (
        <div
            aria-hidden="true"
            className={`
                rounded-lg bg-slate-200
                motion-safe:animate-pulse
                ${className}
            `}
        />
    )
}

export default Skeleton