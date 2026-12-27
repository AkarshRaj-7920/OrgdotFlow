import { useMemo, useState } from "react";

// Types
import { Workspace, WorkspaceFilter, WorkspaceSort } from "@/types/Dashboard/workspace";
import { ArrowRight, ChevronDown, FolderOpen, Plus } from "lucide-react";
import WorkspaceCard from "./WorkspaceCard";

const WorkspaceSection = ({ workspaces, onCreate, searchQuery }
    : {
        workspaces: Workspace[];
        onCreate: () => void; searchQuery: string
    }
) => {
    const [filter, setFilter] = useState<WorkspaceFilter>('all');
    const [sort, setSort] = useState<WorkspaceSort>('recent');
    const filtered = useMemo(() => [...workspaces].filter((workspace) => (
        filter === 'all' || workspace.category === filter
    ) && `${workspace.name} ${workspace.description} ${workspace.organization}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase()))
        .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'projects' ? b.projects - a.projects : a.recent - b.recent),
        [filter, searchQuery, sort, workspaces]
    );

    return (
        <section className="overflow-hidden rounded-2xl border border-line/80 bg-card p-4 shadow-sm transition-colors duration-300 sm:p-5 lg:p-6 dark:border-night-line dark:bg-night-card">
            {/* Section Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">

                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <h2 className="font-display text-lg font-bold tracking-tight text-ink dark:text-night-ink">
                            My Workspaces
                        </h2>

                        <span className="rounded-full bg-amber-brand/10 px-2 py-0.5 text-[10px] font-bold text-amber-deep dark:text-amber-highlight">
                            {filtered.length} Active
                        </span>
                    </div>

                    <p className="max-w-md text-xs leading-relaxed text-muted dark:text-night-muted">
                        Jump back into your active teams, operations, and shared hubs.
                    </p>
                </div>

                {/* Filters and Sorting */}
                <div className="flex flex-wrap items-center gap-2">

                    {/* Segmented Filter */}
                    <div className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface-card p-1 dark:border-night-line dark:bg-night-raise">
                        {(['all', 'owned', 'shared', 'archived'] as WorkspaceFilter[]).map((item) => (
                            <button
                                type="button"
                                key={item}
                                onClick={() => setFilter(item)}
                                className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold capitalize transition-all duration-200 ${filter === item
                                        ? 'bg-[#191970] text-white shadow-sm dark:bg-amber-golden dark:text-[#252525]'
                                        : 'text-muted hover:bg-black/5 hover:text-ink dark:text-night-muted dark:hover:bg-white/5 dark:hover:text-night-ink'
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative">
                        <select
                            aria-label="Sort workspaces"
                            value={sort}
                            onChange={(event) => setSort(event.target.value as WorkspaceSort)}
                            className="h-9 appearance-none rounded-xl border border-line bg-surface-card py-0 pl-3 pr-9 text-xs font-medium text-ink outline-none transition-all hover:border-amber-brand/50 focus:border-amber-brand focus:ring-2 focus:ring-amber-brand/10 dark:border-night-line dark:bg-night-raise dark:text-night-ink"
                        >
                            <option value="recent">Recently Active</option>
                            <option value="name">Name A-Z</option>
                            <option value="projects">Most Projects</option>
                        </select>

                        <ChevronDown
                            size={14}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted dark:text-night-muted"
                        />
                    </div>
                </div>
            </div>

            {/* Workspace Grid */}
            <div className="workspace-grid">
                {filtered.map((workspace) => (
                    <WorkspaceCard
                        key={workspace.id}
                        workspace={workspace}
                    />
                ))}

                {/* Create Workspace Card */}
                <button
                    type="button"
                    onClick={onCreate}
                    className="group relative flex min-h-[240px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-amber-brand/40 bg-gradient-to-br from-amber-brand/[0.04] to-transparent p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-amber-brand hover:bg-amber-brand/[0.08] hover:shadow-lg hover:shadow-amber-brand/5 active:scale-[0.98] dark:border-amber-highlight/25 dark:from-amber-highlight/[0.04] dark:hover:border-amber-highlight/60 dark:hover:bg-amber-highlight/[0.07]"
                >
                    {/* Decorative glow */}
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-brand/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#191970] text-white shadow-md shadow-[#191970]/15 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-amber-golden dark:text-[#252525]">
                        <Plus size={23} strokeWidth={2.2} />
                    </span>

                    <strong className="relative mt-4 font-display text-sm font-bold text-ink dark:text-night-ink">
                        Create New Workspace
                    </strong>

                    <small className="relative mt-2 max-w-[210px] text-xs leading-relaxed text-muted dark:text-night-muted">
                        Launch a dedicated hub for a new team, client, or initiative.
                    </small>

                    <span className="relative mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-deep transition-all duration-300 group-hover:gap-2.5 dark:text-amber-highlight">
                        Get started
                        <ArrowRight size={14} />
                    </span>
                </button>
            </div>

            {/* Empty State */}
            {filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-brand/10 text-amber-deep dark:text-amber-highlight">
                        <FolderOpen size={22} />
                    </div>

                    <h3 className="mt-3 text-sm font-semibold text-ink dark:text-night-ink">
                        No workspaces found
                    </h3>

                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted dark:text-night-muted">
                        No workspaces match your current filters. Try changing your selection or create a new workspace.
                    </p>

                    <button
                        type="button"
                        onClick={() => setFilter('all')}
                        className="mt-4 rounded-lg bg-[#191970] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#25258B] dark:bg-amber-golden dark:text-[#252525] dark:hover:bg-amber-highlight"
                    >
                        View all workspaces
                    </button>
                </div>
            )}
        </section>

    )
}

export default WorkspaceSection
