import {
    CheckCircle2,
    Circle,
} from 'lucide-react'

interface PasswordStrengthProps {
    password: string
}

function PasswordStrength({
    password,
}: PasswordStrengthProps) {
    const requirements = [
        {
            label: 'At least 12 characters',
            valid: password.length >= 12,
        },
        {
            label: 'Contains a letter',
            valid: /\p{L}/u.test(password),
        },
        {
            label: 'Contains a number',
            valid: /\p{N}/u.test(password),
        },
    ]

    const requiredValid = requirements.every(
        requirement => requirement.valid
    )

    const score = [
        requiredValid,
        requiredValid && password.length >= 16,
        requiredValid &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password),
        requiredValid && /[^\p{L}\p{N}\s]/u.test(password),
    ].filter(Boolean).length

    const strength =
        !requiredValid
            ? 'Requirements incomplete'
            : score >= 3
                ? 'Strong'
                : score === 2
                    ? 'Good'
                    : 'Basic'

    const color =
        !requiredValid
            ? 'bg-red-400'
            : score >= 3
                ? 'bg-green-500'
                : 'bg-amber-400'

    return (
        <div className="mt-3 space-y-3">
            {password && (
                <>
                    <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map(level => (
                            <div
                                key={level}
                                className={`
                                    h-1.5 flex-1 rounded-full
                                    ${
                                        level <= Math.max(score, 1)
                                            ? color
                                            : 'bg-slate-200'
                                    }
                                `}
                            />
                        ))}
                    </div>

                    <p className="text-xs text-slate-500">
                        Password strength: {strength}
                    </p>
                </>
            )}

            <div className="space-y-1.5">
                {requirements.map(requirement => (
                    <div
                        key={requirement.label}
                        className={`
                            flex items-center gap-2 text-xs
                            ${
                                requirement.valid
                                    ? 'text-green-600'
                                    : 'text-slate-500'
                            }
                        `}
                    >
                        {requirement.valid
                            ? <CheckCircle2 size={14} />
                            : <Circle size={14} />
                        }

                        {requirement.label}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PasswordStrength