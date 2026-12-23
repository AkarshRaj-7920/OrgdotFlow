"use client";
import Link from "next/link";
import { ArrowRight, Check, Kanban, Receipt, Sparkles, Users, Waypoints, type LucideIcon, } from "lucide-react";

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


export default function HeroSection({ active, onSelect }: { active: ModuleId; onSelect: (id: ModuleId) => void }) {
  return (
    <section id="product" aria-labelledby="hero-heading" className="flex flex-col items-center text-center">
      <div className="flex flex-col items-center mt-5">
        <p className="inline-flex items-center gap-2 rounded-full border border-amber-brand/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-brand dark:text-amber-300">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-brand dark:bg-amber-300" aria-hidden="true" />
          Workspace for modern agencies
        </p>
        <h1 id="hero-heading" className="mt-6 max-w-5xl font-display text-[2.65rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl dark:text-night-ink">
          Your entire organization.
          <span className="mt-1 block text-amber-brand dark:text-amber-300">One workspace. One flow.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg dark:text-night-muted">
          Manage your people, projects, clients, and finances from one intelligent workspace.
        </p>
      </div>

      <div className="mt-8 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {modules.map((module) => {
          const Icon = module.icon;
          const selected = module.id === active;

          return (
            <button
              key={module.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(module.id)}
              className={`group flex min-h-36 flex-col items-center justify-center rounded-2xl border px-3 py-4 text-center transition ${selected
                ? "border-amber-brand bg-amber-500/5 shadow-[0_8px_24px_-16px_rgba(217,119,6,0.65)] ring-1 ring-amber-brand/30"
                : "border-line bg-card hover:border-amber-brand/50 dark:border-night-line dark:bg-night-card dark:hover:border-amber-300/50"
                }`}
            >
              <span className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl ${selected
                ? "bg-amber-brand text-white dark:bg-amber-400 dark:text-night"
                : "bg-paper text-navy dark:bg-night-raise dark:text-amber-300"
                }`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-display text-sm font-semibold text-ink dark:text-night-ink">{module.cardTitle}</span>
              <span className="mt-1 text-xs text-muted dark:text-night-muted">{module.cardDescription}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-paper shadow-sm transition hover:bg-ink dark:bg-amber-400 dark:text-night dark:hover:bg-amber-300"
          >
            Get started — it’s free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#workspace"
            className="inline-flex items-center px-5 py-3 gap-1 text-sm font-semibold rounded-full text-muted transition-all duration-200 hover:text-ink dark:text-night-muted dark:hover:text-night-ink border border-transparent hover:border hover:border-ink hover:dark:border-night-ink"
          >
            Explore the workspace
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted sm:text-sm dark:text-night-muted">
          {["14-day trial", "No credit card", "Setup in 5 minutes"].map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-amber-brand" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
