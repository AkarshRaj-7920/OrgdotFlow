"use client";
import { type ReactElement } from "react";
import { Kanban, Receipt, Sparkles, Users, Waypoints, type LucideIcon, } from "lucide-react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
} from "framer-motion";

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
      description: "Roles, attendance, and capacity live next to the work they belong to.",
      icon: Users,
    },
    {
      id: "projects",
      label: "Projects",
      kicker: "Delivery",
      cardTitle: "Projects & tasks",
      cardDescription: "Delivery & clients",
      title: "Projects & tasks",
      description: "Clients, boards, and deadlines stay in one delivery view.",
      icon: Kanban,
    },
    {
      id: "os",
      label: "Flow",
      kicker: "Connected",
      cardTitle: "Unified OS",
      cardDescription: "One connected flow",
      title: "One operating system",
      description: "Hours roll into projects, projects into invoices, invoices into the forecast.",
      icon: Waypoints,
    },
    {
      id: "finance",
      label: "Finance",
      kicker: "Revenue",
      cardTitle: "Finance & billing",
      cardDescription: "Revenue & invoices",
      title: "Finance & billing",
      description: "See what is owed, what is paid, and which work is ready to bill.",
      icon: Receipt,
    },
    {
      id: "ai",
      label: "AI",
      kicker: "Assist",
      cardTitle: "AI & workflows",
      cardDescription: "Smart automation",
      title: "AI & workflows",
      description: "Draft the update, flag the slip, and send the invoice from the same thread.",
      icon: Sparkles,
    },
  ];

function PeoplePreview() {
  const people = [
    ["Maya Chen", "Design lead", "In", "32h", 86],
    ["Jonah Patel", "Producer", "In", "28h", 74],
    ["Amina Rossi", "Finance", "Away", "18h", 48],
    ["Leo Hart", "Engineer", "In", "36h", 94],
  ] as const;

  return (
    <div className="preview-in flex h-full flex-col gap-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-night-muted">This week</p>
          <p className="mt-1 font-display text-2xl font-semibold tracking-tight">82% utilized</p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          4 of 5 in
        </span>
      </div>
      <ul className="space-y-3">
        {people.map(([name, role, status, hours, load]) => (
          <li key={name} className="grid grid-cols-[1fr_auto] items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${status === "In" ? "bg-emerald-500" : "bg-amber-400"}`} />
                <span className="text-sm font-medium">{name}</span>
                <span className="text-xs text-muted dark:text-night-muted">{role}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line dark:bg-night-line">
                <div className="h-full rounded-full bg-navy dark:bg-amber-400" style={{ width: `${load}%` }} />
              </div>
            </div>
            <span className="font-display text-sm tabular-nums text-muted dark:text-night-muted">{hours}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectsPreview() {
  const columns = [
    ["Scoping", ["Alder Q1", "Veltrix audit"]],
    ["Building", ["Kestrel site", "Meridian kit"]],
    ["Review", ["Northstar rebrand"]],
  ] as const;

  return (
    <div className="preview-in grid h-full grid-cols-3 gap-2.5">
      {columns.map(([title, cards]) => (
        <div key={title} className="rounded-xl bg-paper/80 p-2.5 dark:bg-night/60">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted dark:text-night-muted">{title}</p>
          <div className="space-y-2">
            {cards.map((card) => (
              <div key={card} className="rounded-lg border border-line bg-card px-2.5 py-2 text-xs font-medium shadow-sm dark:border-night-line dark:bg-night-raise">
                {card}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function OsPreview() {
  const steps = [
    ["01", "Hours", "Logged against the brief"],
    ["02", "Projects", "Delivery stays in view"],
    ["03", "Invoices", "Ready when the work is"],
    ["04", "Forecast", "Margin before month end"],
  ] as const;

  return (
    <div className="preview-in grid h-full content-center gap-3">
      {steps.map(([index, title, detail], i) => (
        <div key={title} className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy font-display text-[11px] font-semibold text-amber-300 dark:bg-amber-400 dark:text-night">
            {index}
          </span>
          <div className="min-w-0 flex-1 border-b border-dashed border-line pb-3 dark:border-night-line">
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-xs text-muted dark:text-night-muted">{detail}</p>
          </div>
          {i < steps.length - 1 ? null : (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-brand dark:text-amber-300">
              Live
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function FinancePreview() {
  const invoices = [
    ["INV-2041", "Northstar", "Paid", "$18,400"],
    ["INV-2044", "Kestrel", "Due", "$9,750"],
    ["INV-2046", "Alder", "Draft", "$6,200"],
  ] as const;

  return (
    <div className="preview-in flex h-full flex-col">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-night-muted">Outstanding</p>
          <p className="mt-1 font-display text-3xl font-semibold tracking-tight">$48.2k</p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-night-muted">Paid this month</p>
          <p className="mt-1 font-display text-3xl font-semibold tracking-tight">$126k</p>
        </div>
      </div>
      <ul className="mt-5 divide-y divide-line dark:divide-night-line">
        {invoices.map(([id, client, status, amount]) => (
          <li key={id} className="flex items-center justify-between py-2.5 text-sm">
            <span>
              <span className="font-medium">{client}</span>
              <span className="ml-2 text-xs text-muted dark:text-night-muted">{id}</span>
            </span>
            <span className="flex items-center gap-3">
              <span className={`text-xs font-medium ${status === "Paid" ? "text-emerald-600 dark:text-emerald-300" : status === "Due" ? "text-amber-brand dark:text-amber-300" : "text-muted dark:text-night-muted"}`}>
                {status}
              </span>
              <span className="w-16 text-right font-display tabular-nums">{amount}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AiPreview() {
  return (
    <div className="preview-in flex h-full flex-col gap-3">
      <div className="rounded-xl bg-navy px-4 py-3 text-paper dark:bg-night">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">Suggested</p>
        <p className="mt-1 text-sm leading-relaxed">Draft the weekly client update for Northstar, using this week’s logged hours and the review board.</p>
      </div>
      <ul className="space-y-2 text-sm">
        {[
          "3 tasks slipped past Friday",
          "INV-2044 is ready to send",
          "Maya is over capacity next week",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2 rounded-lg border border-line bg-card px-3 py-2.5 dark:border-night-line dark:bg-night-raise">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-brand" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const previews: Record<ModuleId, () => ReactElement> = {
  people: PeoplePreview,
  projects: ProjectsPreview,
  os: OsPreview,
  finance: FinancePreview,
  ai: AiPreview,
};


export default function Workspace({
  active,
  onSelect,
}: {
  active: ModuleId;
  onSelect: (id: ModuleId) => void;
}) {
  const current =
    modules.find((module) => module.id === active) ?? modules[2];

  const Preview = previews[current.id];

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.975 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mx-auto w-full max-w-6xl"
      >
        {/* Ambient glow behind workspace */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-linear-to-br from-amber-500/10 via-transparent to-blue-500/5 opacity-80 blur-3xl dark:from-amber-400/8 dark:to-blue-400/6 transition-colors duration-500"
        />
        {/* Main workspace frame */}
        <div className="group relative overflow-hidden rounded-2xl bg-white/90 shadow-[0_30px_100px_-35px_rgba(15,23,42,0.25)] backdrop-blur-2xl transition-shadow duration-500 hover:shadow-[0_35px_110px_-35px_rgba(15,23,42,0.32)] sm:rounded-3xl dark:bg-[#1B1E24]/95 dark:shadow-[0_30px_100px_-35px_rgba(0,0,0,0.8)]">
          {/* Top browser toolbar */}
          <div className="relative flex min-h-14.5 items-center justify-between gap-3 bg-slate-50/80 px-4 py-3 dark:bg-[#20242C]/90 sm:px-6 transition-colors duration-500">

            {/* Browser controls and title */}
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F87171] shadow-sm" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24] shadow-sm" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34D399] shadow-sm" />
              </div>

              <div className="hidden h-5 w-px bg-slate-200 dark:bg-slate-700 sm:block" />

              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/20 dark:from-amber-400 dark:to-amber-500 transition-colors duration-500">
                  <Waypoints className="h-3.5 w-3.5" />
                </div>

                <span className="truncate text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
                  Org.Flow
                </span>

                <span className="hidden text-xs text-slate-400 sm:inline">
                  /
                </span>

                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="hidden truncate text-xs font-medium text-slate-500 sm:inline dark:text-slate-400"
                  >
                    {current.label}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Right toolbar status */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
              <div className="hidden items-center gap-2 rounded-full border border-emerald-500/15 bg-emerald-500/6 px-3 py-1.5 sm:flex transition-colors duration-500">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  All systems operational
                </span>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition-colors duration-500">
                OF
              </div>
            </div>
          </div>

          {/* Workspace body */}
          <div className="grid min-h-87.5 grid-cols-[58px_1fr] sm:min-h-102.5 sm:grid-cols-[76px_1fr]">

            {/* Sidebar */}
            <aside className="relative flex flex-col items-center border-r border-slate-200/80 bg-slate-50/70 px-2 py-4 dark:border-slate-700/70 dark:bg-[#20242C]/70 sm:px-3 sm:py-5 transition-colors duration-500">

              {/* Workspace home icon */}
              <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-200/70 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300">
                <Waypoints className="h-4 w-4" />
              </div>

              <div className="mb-4 h-px w-7 bg-slate-200 dark:bg-slate-700" />

              {/* Module navigation */}
              <div
                className="flex w-full flex-col items-center gap-2"
                role="tablist"
                aria-label="Workspace modules"
              >
                {modules.map((module) => {
                  const Icon = module.icon;
                  const selected = module.id === active;

                  return (
                    <motion.button
                      key={module.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={module.title}
                      title={module.title}
                      onClick={() => onSelect(module.id)}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      }}
                      className={`group relative flex h-10 w-10 items-center justify-center rounded-xl outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-amber-500 sm:h-11 sm:w-11 ${selected
                        ? "bg-linear-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25 dark:from-amber-400 dark:to-amber-500 dark:text-slate-950"
                        : "text-slate-400 hover:bg-white hover:text-slate-800 dark:text-slate-500 dark:hover:bg-slate-700/70 dark:hover:text-slate-100"
                        }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="workspace-active-indicator"
                          className="absolute -left-3.25 h-5 w-1 rounded-r-full bg-amber-500 sm:-left-4.25"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}

                      <Icon
                        className="h-4.25 w-4.25"
                        strokeWidth={selected ? 2.3 : 1.8}
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* Bottom sidebar decoration */}
              <div className="mt-auto flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                <Sparkles className="h-4 w-4" />
              </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 overflow-hidden bg-linear-to-br from-white via-white to-slate-50/80 p-4 dark:from-[#1B1E24] dark:via-[#1B1E24] dark:to-[#20242C] sm:p-6 lg:p-8 transition-colors duration-500">

              {/* Dashboard heading */}
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="mb-2 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                          {current.kicker} overview
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                        {current.title}
                      </h3>

                      <p className="mt-1 max-w-lg text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                        {current.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="hidden items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-medium text-slate-500 shadow-sm sm:flex dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Live workspace
                </div>
              </div>

              {/* Preview surface */}
              <div className="relative min-h-55 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.2)] sm:min-h-65 sm:p-5 dark:border-slate-700/70 dark:bg-[#22262E] dark:shadow-[0_8px_30px_-18px_rgba(0,0,0,0.5)] transition-colors duration-500">

                {/* Subtle preview decoration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-amber-500/[0.035] blur-3xl dark:bg-amber-400/4"
                />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={{
                      opacity: 0,
                      y: 12,
                      filter: "blur(4px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                      filter: "blur(3px)",
                    }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 h-full"
                  >
                    <Preview />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom workspace status */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2 text-[10px] font-medium text-slate-400 dark:text-slate-500 sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span className="truncate">
                    Everything connected. Everything in flow.
                  </span>
                </div>

                <span className="shrink-0 text-[10px] font-medium text-slate-400 dark:text-slate-500 sm:text-xs">
                  Org.Flow
                </span>
              </div>
            </main>
          </div>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
