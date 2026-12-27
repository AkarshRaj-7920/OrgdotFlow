import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Grid2X2, Plus, Users } from "lucide-react";

const QuickActions = ({ onCreate }: { onCreate: () => void }) => {
    const actions = [[Plus, 'Create Workspace', 'New team hub', onCreate],
    [ArrowRight, 'Join Workspace', 'Enter invite code', undefined],
    [Users, 'Invite Member', 'Send email invite', undefined],
    [Grid2X2, 'View All', 'Full analytics', undefined]] as const;

    const containerVariants: Variants = {
        hidden: { opacity: 0, y: 14 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                staggerChildren: 0.08,
                ease: 'easeOut',
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 12, scale: 0.97 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.35,
                ease: 'easeOut',
            },
        },
    };

    return (
    <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="surface-panel overflow-hidden p-3 sm:p-4"
    >
        {/* HEADER */}
        <motion.div
            variants={itemVariants}
            className="mb-4 flex items-center justify-between px-1"
        >
            <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-ink dark:text-night-ink">
                    Quick Actions
                </h2>
                <p className="mt-1 text-[11px] text-muted dark:text-night-muted">
                    Get things done faster
                </p>
            </div>

            <span className="rounded-full border border-line bg-variant/60 px-2.5 py-1 text-[10px] font-medium text-muted dark:border-night-line dark:bg-night-raise dark:text-night-muted">
                Shortcuts for Alex
            </span>
        </motion.div>

        {/* ACTION GRID */}
        <motion.div
            variants={containerVariants}
            className="quick-grid"
        >
            {actions.map(([Icon, title, subtitle, action]) => (
                <motion.button
                    key={title}
                    type="button"
                    variants={itemVariants}
                    onClick={action}
                    whileHover={{
                        y: -3,
                        scale: 1.015,
                        transition: { duration: 0.2 },
                    }}
                    whileTap={{
                        scale: 0.97,
                        transition: { duration: 0.12 },
                    }}
                    className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-line/80 bg-card p-3 text-left transition-colors duration-200 hover:border-amber-brand/40 hover:bg-amber-brand/[0.035] dark:border-night-line/80 dark:bg-night-raise/50 dark:hover:border-amber-brand/40 dark:hover:bg-amber-brand/[0.06]"
                >
                    {/* SUBTLE HOVER GLOW */}
                    <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-amber-brand/[0.08] to-transparent"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.25 }}
                    />

                    {/* ICON */}
                    <motion.span
                        whileHover={{ rotate: -6, scale: 1.1 }}
                        transition={{
                            type: 'spring',
                            stiffness: 350,
                            damping: 15,
                        }}
                        className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-brand/15 bg-amber-brand/10 text-amber-brand transition-colors duration-200 group-hover:border-amber-brand/30 group-hover:bg-amber-brand/15"
                    >
                        <Icon size={18} strokeWidth={1.9} />
                    </motion.span>

                    {/* TEXT */}
                    <span className="relative z-10 min-w-0 flex-1">
                        <strong className="block truncate text-[13px] font-semibold text-ink transition-colors duration-200 group-hover:text-amber-brand dark:text-night-ink">
                            {title}
                        </strong>

                        <small className="mt-0.5 block truncate text-[11px] text-muted dark:text-night-muted">
                            {subtitle}
                        </small>
                    </span>

                    {/* ARROW */}
                    <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0, x: -4 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                        className="relative z-10 hidden text-amber-brand sm:block"
                    >
                        <ArrowRight size={15} />
                    </motion.span>
                </motion.button>
            ))}
        </motion.div>
    </motion.section>

    )
}

export default QuickActions
