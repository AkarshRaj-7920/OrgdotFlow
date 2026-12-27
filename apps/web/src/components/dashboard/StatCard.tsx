import { Grid2X2 } from "lucide-react";

const StatCard = ({ label, value, icon: Icon, tone = 'amber' }
    : {
        label: string;
        value: number;
        icon: typeof Grid2X2;
        tone?: string
    }) => {
    return (
        <div className="group relative overflow-hidden rounded-2xl border border-line/80 bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-brand/30 hover:shadow-lg hover:shadow-amber-brand/5 dark:border-night-line dark:bg-night-card">
            {/* Subtle accent glow */}
            <div
                className={`absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-10 transition-opacity duration-300 group-hover:opacity-25 ${tone === 'amber'
                    ? 'bg-amber-brand'
                    : tone === 'blue'
                        ? 'bg-blue-500'
                        : tone === 'green'
                            ? 'bg-emerald-500'
                            : 'bg-orange-500'
                    }`}
            />

            <div className="relative flex items-center justify-between">
                <span className="text-xs font-medium tracking-wide text-muted dark:text-night-muted">
                    {label}
                </span>

                <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${tone === 'amber'
                    ? 'bg-amber-brand/10 text-amber-brand'
                    : tone === 'blue'
                        ? 'bg-blue-500/10 text-blue-500'
                        : tone === 'green'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'bg-orange-500/10 text-orange-500'
                    }`}>
                    <Icon size={17} strokeWidth={2} />
                </div>
            </div>

            <div className="relative mt-3">
                <strong className="font-display text-2xl font-bold tracking-tight text-ink dark:text-night-ink">
                    {value}
                </strong>
            </div>

            <div className="relative mt-3 h-1 w-full overflow-hidden rounded-full bg-line/70 dark:bg-night-line">
                <div className="h-full w-1/3 rounded-full bg-current opacity-50 transition-all duration-500 group-hover:w-1/2" />
            </div>
        </div>
    )
}

export default StatCard
