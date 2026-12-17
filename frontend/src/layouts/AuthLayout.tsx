import type { ReactNode } from 'react'

import {
    ListTodo,
    CheckCircle2,
    CalendarDays,
    ChartNoAxesCombined,
} from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

interface AuthLayoutProps {
    title: string
    subtitle: string
    children: ReactNode
}

const features = [
    {
        icon: CheckCircle2,
        title: 'Organize your tasks',
        description: 'Keep your daily priorities in one place.',
    },
    {
        icon: CalendarDays,
        title: 'Stay on schedule',
        description: 'Manage deadlines and upcoming work.',
    },
    {
        icon: ChartNoAxesCombined,
        title: 'Track your progress',
        description: 'See what you have accomplished.',
    },
]

function AuthLayout({
    title,
    subtitle,
    children,
}: AuthLayoutProps) {
    return (
        <main className="
            min-h-screen bg-slate-50
            lg:grid lg:grid-cols-2
        ">
            <aside className="
                relative hidden overflow-hidden
                bg-linear-to-br from-indigo-950
                via-indigo-800 to-indigo-600
                p-16 text-white
                lg:flex lg:flex-col lg:justify-between
            ">
                <div className="
                    absolute -right-32 -top-32
                    h-96 w-96 rounded-full
                    bg-white/5
                " />

                <div className="
                    absolute -bottom-36 -left-36
                    h-96 w-96 rounded-full
                    bg-white/5
                " />

                <div className="
                    relative flex items-center gap-3
                ">
                    <div className="
                        rounded-xl bg-white/15 p-3
                    ">
                        <ListTodo size={28} />
                    </div>

                    <span className="text-2xl font-bold">
                        TaskFlow
                    </span>
                </div>

                <div className="relative max-w-lg py-12">
                    <h1 className="
                        text-5xl font-bold
                        leading-tight tracking-tight
                    ">
                        Make time for
                        <br />
                        what matters.
                    </h1>

                    <p className="
                        mt-6 text-lg leading-8
                        text-indigo-100
                    ">
                        Plan your day, manage your priorities,
                        and turn your goals into progress.
                    </p>

                    <div className="mt-12 space-y-7">
                        {features.map(feature => {
                            const Icon = feature.icon

                            return (
                                <div
                                    key={feature.title}
                                    className="flex items-start gap-4"
                                >
                                    <div className="
                                        rounded-xl bg-white/10 p-3
                                    ">
                                        <Icon size={22} />
                                    </div>

                                    <div>
                                        <h2 className="font-semibold">
                                            {feature.title}
                                        </h2>

                                        <p className="
                                            mt-1 text-sm text-indigo-200
                                        ">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                <p className="relative text-sm text-indigo-200">
                    © {CURRENT_YEAR} TaskFlow. All rights reserved.
                </p>
            </aside>

            <section className="
                flex min-h-screen items-center
                justify-center px-6 py-12
                sm:px-12 lg:px-16
            ">
                <div className="w-full max-w-md">
                    <div className="
                        mb-10 flex items-center gap-2
                        text-indigo-600 lg:hidden
                    ">
                        <ListTodo size={32} />

                        <span className="text-2xl font-bold">
                            TaskFlow
                        </span>
                    </div>

                    <div className="mb-8">
                        <h1 className="
                            text-3xl font-bold
                            tracking-tight text-slate-900
                        ">
                            {title}
                        </h1>

                        <p className="mt-2 text-slate-500">
                            {subtitle}
                        </p>
                    </div>

                    {children}
                </div>
            </section>
        </main>
    )
}

export default AuthLayout