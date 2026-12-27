import { Workspace } from "@/types/Dashboard/workspace"
import { ArrowRight, FolderOpen, Users } from "lucide-react";

const WorkspaceCard = ({ workspace }: { workspace: Workspace }) => {
    const featured = workspace.featured;

    return (

        <article
            className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl ${featured
                    ? 'border-[#191970] bg-gradient-to-br from-[#191970] via-[#20205F] to-[#252525] text-white shadow-lg shadow-[#191970]/15 hover:shadow-[#191970]/25'
                    : 'border-line/80 bg-card text-ink shadow-sm hover:border-amber-brand/40 hover:shadow-lg hover:shadow-amber-brand/5 dark:border-night-line dark:bg-night-card dark:text-night-ink'
                }`}
        >
            {/* Decorative background glow */}
            {featured && (
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl transition-opacity duration-500 group-hover:bg-amber-400/20" />
            )}

            <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold shadow-sm transition-transform duration-300 group-hover:scale-105 ${featured
                                ? 'bg-amber-golden text-[#252525]'
                                : workspace.accent === 'amber'
                                    ? 'bg-amber-deep text-white'
                                    : workspace.accent === 'sky'
                                        ? 'border border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900 dark:bg-blue-950/40'
                                        : 'bg-[#191970] text-white'
                            }`}
                    >
                        {workspace.initials}
                    </div>

                    <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ${featured
                                ? 'border border-amber-400/20 bg-amber-400/10 text-amber-300'
                                : workspace.status === 'Shared'
                                    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                                    : workspace.status === 'Review'
                                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                                        : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            }`}
                    >
                        <span
                            className={`h-1.5 w-1.5 rounded-full ${featured
                                    ? 'bg-amber-400'
                                    : workspace.status === 'Shared'
                                        ? 'bg-blue-500'
                                        : workspace.status === 'Review'
                                            ? 'bg-amber-500'
                                            : 'bg-emerald-500'
                                }`}
                        />
                        {featured ? 'Featured' : workspace.status}
                    </span>
                </div>

                {/* Workspace information */}
                <div className="mt-4">
                    <h3
                        className={`font-display text-[16px] font-bold tracking-tight ${featured ? 'text-white' : 'text-ink dark:text-night-ink'
                            }`}
                    >
                        {workspace.name}
                    </h3>

                    <p
                        className={`mt-1 text-[11px] font-semibold ${featured
                                ? 'text-amber-300'
                                : 'text-amber-deep dark:text-amber-highlight'
                            }`}
                    >
                        {workspace.organization}
                        <span className="mx-1.5 opacity-50">/</span>
                        {workspace.category === 'owned' ? 'Owned' : 'Shared'}
                    </p>

                    <p
                        className={`mt-2.5 line-clamp-2 min-h-10 text-xs leading-[1.65] ${featured
                                ? 'text-white/70'
                                : 'text-muted dark:text-night-muted'
                            }`}
                    >
                        {workspace.description}
                    </p>
                </div>

                {/* Decorative activity indicator */}
                <div
                    className="mt-3 flex h-6 items-end gap-1.5"
                    aria-hidden="true"
                >
                    {[2, 3, 2.5, 4, 3.5].map((height, index) => (
                        <span
                            key={index}
                            className={`w-1.5 rounded-full transition-all duration-300 group-hover:opacity-100 ${featured
                                    ? 'bg-amber-400/80'
                                    : 'bg-amber-brand/50'
                                }`}
                            style={{
                                height: `${height * 4}px`,
                                opacity: 0.65 + index * 0.07,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div
                className={`relative mt-4 border-t pt-3 ${featured
                        ? 'border-white/15'
                        : 'border-line dark:border-night-line'
                    }`}
            >
                <div
                    className={`mb-3 flex items-center justify-between gap-2 text-[11px] font-medium ${featured
                            ? 'text-white/65'
                            : 'text-muted dark:text-night-muted'
                        }`}
                >
                    <span className="inline-flex items-center gap-1.5">
                        <Users size={14} />
                        {workspace.members}
                        <span className="hidden sm:inline">Members</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5">
                        <FolderOpen size={14} />
                        {workspace.projects} Projects
                    </span>

                    <span className="whitespace-nowrap text-[10px]">
                        {workspace.lastActive}
                    </span>
                </div>

                {/* Open workspace action */}
                <button
                    type="button"
                    className={`flex h-10 w-full items-center justify-between rounded-xl border px-3.5 text-xs font-semibold transition-all duration-300 active:scale-[0.98] ${featured
                            ? 'border-amber-400/30 bg-amber-500 text-[#252525] hover:border-amber-300 hover:bg-amber-400'
                            : 'border-line bg-surface-card text-ink hover:border-amber-brand/50 hover:bg-amber-brand/5 dark:border-night-line dark:bg-night-raise dark:text-night-ink dark:hover:border-amber-highlight/40'
                        }`}
                >
                    <span>Open Workspace</span>
                    <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </button>
            </div>
        </article>

    )
}

export default WorkspaceCard
