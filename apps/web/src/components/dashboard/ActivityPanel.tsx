
const ActivityPanel = () => {
    return (
        <section className="surface-panel p-4 sm:p-5 border border-white">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">Recent Activity</h2>
                <span className="text-[11px] text-muted dark:text-night-muted">Live feed</span>
            </div>
            <div className="space-y-4">
                {[
                    ['amber-brand', 'Samir Patel', 'published', 'Design Tokens v2.4', 'Design Systems & Brand · 18m ago'], ['emerald-500', 'Elena Rostova', 'closed 4 sprint deliverables', '', 'Product & Engineering · 1h ago'], ['blue-500', '', 'Weekly executive digest generated for Q1', '', 'Executive Strategy · 4h ago']
                ].map(([color, person, action, emphasis, context]) =>
                    <div className="flex gap-3" key={context}>
                        <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full bg-${color}`} />
                        <div className="text-xs">
                            <p>
                                {person && <strong>{person} </strong>}{action} {emphasis && <strong>{emphasis}</strong>}
                            </p>
                            <span className="text-[11px] text-muted dark:text-night-muted">{context}</span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default ActivityPanel
