import { useEffect, useState } from "react";
import { X, FolderPlus, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from 'framer-motion';

const CreateWorkspaceModal = ({ open, onClose, onCreate }
    : {
        open: boolean;
        onClose: () => void;
        onCreate: (name: string, description: string) => void
    }
) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    useEffect(() => {
        if (!open) return;

        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', onKey);

        return () => document.removeEventListener('keydown', onKey);
    }, [onClose, open]);

    const submit = (event: React.FormEvent) => {
        event.preventDefault();

        if (!name.trim()) return;

        onCreate(name.trim(), description.trim());
        setName('');
        setDescription('');
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101216]/60 p-4 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="create-workspace-title"
                        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-line/80 bg-card shadow-2xl shadow-black/20 dark:border-night-line dark:bg-night-card"
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 16, scale: 0.97 }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 26,
                            mass: 0.8,
                        }}
                    >
                        {/* Decorative Top Accent */}
                        <div className="h-1 w-full bg-gradient-to-r from-[#191970] via-amber-brand to-amber-highlight" />

                        <div className="p-5 sm:p-7">

                            {/* Modal Header */}
                            <div className="mb-7 flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                    <motion.div
                                        initial={{ scale: 0.7, rotate: -12 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: 0.12, type: 'spring' }}
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#191970]/10 text-[#191970] dark:bg-amber-highlight/10 dark:text-amber-highlight"
                                    >
                                        <FolderPlus size={23} />
                                    </motion.div>

                                    <div>
                                        <h2
                                            id="create-workspace-title"
                                            className="font-display text-lg font-bold tracking-tight text-ink dark:text-night-ink"
                                        >
                                            Create Workspace
                                        </h2>

                                        <p className="mt-1 text-xs leading-relaxed text-muted dark:text-night-muted">
                                            Set up a dedicated space for your team and projects.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close dialog"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line text-muted transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-500 dark:border-night-line dark:text-night-muted dark:hover:border-red-900 dark:hover:bg-red-950/30"
                                >
                                    <X size={17} />
                                </button>
                            </div>

                            {/* Form */}
                            <motion.form
                                onSubmit={submit}
                                className="space-y-5"
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: {},
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.09,
                                            delayChildren: 0.12,
                                        },
                                    },
                                }}
                            >
                                {/* Workspace Name */}
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-2"
                                >
                                    <label
                                        htmlFor="workspace-name"
                                        className="block text-xs font-semibold text-ink dark:text-night-ink"
                                    >
                                        Workspace Name
                                        <span className="ml-1 text-amber-brand">*</span>
                                    </label>

                                    <input
                                        id="workspace-name"
                                        required
                                        autoFocus={open}
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        placeholder="e.g. Customer Success Hub"
                                        className="h-11 w-full rounded-xl border border-line bg-surface-card px-3.5 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted/60 hover:border-amber-brand/40 focus:border-amber-brand focus:ring-4 focus:ring-amber-brand/10 dark:border-night-line dark:bg-night-raise dark:text-night-ink dark:placeholder:text-night-muted/50 dark:focus:border-amber-highlight dark:focus:ring-amber-highlight/10"
                                    />
                                </motion.div>

                                {/* Description */}
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-2"
                                >
                                    <label
                                        htmlFor="workspace-description"
                                        className="block text-xs font-semibold text-ink dark:text-night-ink"
                                    >
                                        Description
                                        <span className="ml-1 font-normal text-muted dark:text-night-muted">
                                            (Optional)
                                        </span>
                                    </label>

                                    <textarea
                                        id="workspace-description"
                                        rows={3}
                                        value={description}
                                        onChange={(event) => setDescription(event.target.value)}
                                        placeholder="Describe your team's goals and workspace purpose..."
                                        className="w-full resize-none rounded-xl border border-line bg-surface-card px-3.5 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted/60 hover:border-amber-brand/40 focus:border-amber-brand focus:ring-4 focus:ring-amber-brand/10 dark:border-night-line dark:bg-night-raise dark:text-night-ink dark:placeholder:text-night-muted/50 dark:focus:border-amber-highlight dark:focus:ring-amber-highlight/10"
                                    />
                                </motion.div>

                                {/* Actions */}
                                <motion.div
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        visible: { opacity: 1, y: 0 },
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="flex flex-col-reverse gap-2 border-t border-line pt-5 dark:border-night-line sm:flex-row sm:justify-end"
                                >
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="h-10 rounded-xl border border-line px-5 text-xs font-semibold text-muted transition-all hover:bg-black/5 hover:text-ink dark:border-night-line dark:text-night-muted dark:hover:bg-white/5 dark:hover:text-night-ink"
                                    >
                                        Cancel
                                    </button>

                                    <motion.button
                                        type="submit"
                                        whileHover={{ y: -1 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="group flex h-10 items-center justify-center gap-2 rounded-xl bg-[#191970] px-5 text-xs font-bold text-white shadow-lg shadow-[#191970]/15 transition-all hover:bg-[#25258B] dark:bg-amber-golden dark:text-[#252525] dark:shadow-amber-highlight/10 dark:hover:bg-amber-highlight"
                                    >
                                        Create Workspace
                                        <ArrowRight
                                            size={15}
                                            className="transition-transform duration-200 group-hover:translate-x-1"
                                        />
                                    </motion.button>
                                </motion.div>
                            </motion.form>

                            {/* Footer Hint */}
                            <p className="mt-5 text-center text-[10px] text-muted dark:text-night-muted">
                                Your workspace will be ready to customize after creation.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default CreateWorkspaceModal
