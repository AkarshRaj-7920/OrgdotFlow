"use client";
import Link from "next/link";
import { ArrowRight, Check, Kanban, Receipt, Sparkles, Users, Waypoints, type LucideIcon } from "lucide-react";
import { motion, AnimatePresence, MotionConfig, } from "framer-motion";

type ModuleId = "people" | "projects" | "os" | "finance" | "ai";

const modules: {
  id: ModuleId;
  label: string;
  kicker: string;
  cardTitle: string;
  cardDescription: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
    {
      id: "people",
      label: "People",
      kicker: "Hours",
      cardTitle: "People & hours",
      cardDescription: "Roles & attendance",
      title: "People & hours",
      description:
        "Roles, attendance, and capacity live next to the work they belong to.",
      icon: Users,
    },
    {
      id: "projects",
      label: "Projects",
      kicker: "Delivery",
      cardTitle: "Projects & tasks",
      cardDescription: "Delivery & clients",
      title: "Projects & tasks",
      description:
        "Clients, boards, and deadlines stay in one delivery view.",
      icon: Kanban,
    },
    {
      id: "os",
      label: "Flow",
      kicker: "Connected",
      cardTitle: "Unified OS",
      cardDescription: "One connected flow",
      title: "One operating system",
      description:
        "Hours roll into projects, projects into invoices, invoices into the forecast.",
      icon: Waypoints,
    },
    {
      id: "finance",
      label: "Finance",
      kicker: "Revenue",
      cardTitle: "Finance & billing",
      cardDescription: "Revenue & invoices",
      title: "Finance & billing",
      description:
        "See what is owed, what is paid, and which work is ready to bill.",
      icon: Receipt,
    },
    {
      id: "ai",
      label: "AI",
      kicker: "Assist",
      cardTitle: "AI & workflows",
      cardDescription: "Smart automation",
      title: "AI & workflows",
      description:
        "Draft the update, flag the slip, and send the invoice from the same thread.",
      icon: Sparkles,
    },
  ];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function HeroSection({ active, onSelect }: { active: ModuleId; onSelect: (id: ModuleId) => void; }) {
  const activeModule = modules.find(
    (module) => module.id === active
  ) ?? modules[2];

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        id="product"
        aria-labelledby="hero-heading"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative flex flex-col items-center text-center px-4 pt-8 pb-10 sm:pt-8 lg:pt-8"
      >
        {/* Decorative ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-100 w-[90%] -translate-x-1/2 rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/[0.07]"
        />

        {/* Eyebrow badge */}
        <motion.div variants={itemVariants}>
          <div className="group inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/[0.07] px-4 py-2 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-amber-500/40 hover:bg-amber-500/10">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500 dark:bg-amber-400" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-300 sm:text-xs">
              Workspace for modern agencies
            </span>

            <ArrowRight className="h-3.5 w-3.5 text-amber-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-amber-400" />
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div
          variants={itemVariants}
          className="mt-7 max-w-5xl"
        >
          <h1
            id="hero-heading"
            className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl lg:text-7xl dark:text-night-ink transition-colors duration-500"
          >
            Your entire organization.

            <span className="mt-2 block bg-linear-to-r from-amber-600 via-amber-500 to-orange-400 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-orange-300">
              One workspace. One flow.
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-lg sm:leading-8 dark:text-night-muted">
            Manage your people, projects, clients, and finances
            from one intelligent workspace. Everything connected.
            Everything in flow.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={itemVariants}
          className="mt-12 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
        >
          {modules.map((module) => {
            const Icon = module.icon;
            const selected = module.id === active;

            return (
              <motion.button
                key={module.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(module.id)}
                whileHover={{
                  y: -5,
                  transition: {
                    type: "spring",
                    stiffness: 350,
                    damping: 20,
                  },
                }}
                whileTap={{ scale: 0.97 }}
                className={`group relative flex min-h-36.25 flex-col items-center justify-center overflow-hidden rounded-2xl border p-4 text-center outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#15171B] ${selected
                  ? "border-amber-500/70 bg-amber-500/[0.07] shadow-[0_12px_35px_-18px_rgba(217,119,6,0.35)] dark:border-amber-400/60 dark:bg-amber-400/[0.07]"
                  : "border-line/80 bg-card/80 shadow-sm hover:border-amber-500/40 hover:bg-amber-500/2.5 dark:border-night-line dark:bg-night-card/80 dark:hover:border-amber-400/40"
                  }`}
              >
                {/* Animated selection background */}
                {selected && (
                  <motion.div
                    layoutId="active-module-background"
                    className="absolute inset-0 rounded-2xl bg-linear-to-b from-amber-500/[0.07] to-transparent dark:from-amber-400/[0.08]"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  />
                )}

                {/* Selection indicator */}
                <AnimatePresence>
                  {selected && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute right-3 top-3 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-white dark:bg-amber-400 dark:text-slate-950"
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Icon */}
                <motion.span
                  animate={{
                    scale: selected ? 1.08 : 1,
                    rotate: selected ? 0 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 18,
                  }}
                  className={`relative z-10 mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${selected
                    ? "bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/20 dark:from-amber-400 dark:to-amber-500 dark:text-slate-950"
                    : "bg-paper text-navy group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:bg-night-raise dark:text-amber-300 dark:group-hover:bg-amber-400/10"
                    }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </motion.span>

                {/* Card text */}
                <span className="relative z-10 font-display text-sm font-semibold text-ink dark:text-night-ink">
                  {module.cardTitle}
                </span>

                <span className="relative z-10 mt-1 text-[11px] text-muted dark:text-night-muted">
                  {module.cardDescription}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Dynamic module description */}
        <div className="mt-6 min-h-[72px] w-full max-w-xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex flex-col items-center gap-2"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                <span className="h-px w-5 bg-amber-500/50" />
                {activeModule.kicker}
                <span className="h-px w-5 bg-amber-500/50" />
              </span>

              <p className="text-sm leading-6 text-muted dark:text-night-muted sm:text-base">
                {activeModule.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-7 flex w-full flex-col items-center"
        >
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            {/* Primary CTA */}
            <Link href="/auth/signup">
              <motion.span
                whileHover={{ y: -3, scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 20,
                }}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-amber-600/20 transition-shadow duration-300 hover:shadow-xl hover:shadow-amber-500/30 dark:from-amber-400 dark:to-amber-300 dark:text-slate-950"
              >
                Get started — it&#39;s free

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.span>
            </Link>
          </div>

          {/* Trust indicators */}
          {/* <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {[
              "14-day trial",
              "No credit card",
              "Setup in 5 minutes",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 text-xs font-medium text-muted dark:text-night-muted"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>

                {item}
              </span>
            ))}
          </div> */}
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}
