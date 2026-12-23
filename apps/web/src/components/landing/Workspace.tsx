"use client";
import { useEffect, useState, type ReactElement } from "react";
import Link from "next/link";
import { ArrowRight, Check, Kanban, Menu, Moon, Receipt, Sparkles, Sun, Users, Waypoints, X, type LucideIcon, } from "lucide-react";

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

export default function Workspace({ active, onSelect }: { active: ModuleId; onSelect: (id: ModuleId) => void }) {
  const current = modules.find((module) => module.id === active) ?? modules[2];
  const Preview = previews[active];

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_24px_60px_-32px_rgba(20,33,61,0.45)] dark:border-night-line dark:bg-night-card dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3 dark:border-night-line">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e7b3a4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ead59a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#b7c9ae]" />
        </span>
        <span className="font-display text-xs text-muted dark:text-night-muted">workspace / {current.label.toLowerCase()}</span>
      </div>
      <div className="grid min-h-[360px] grid-cols-[64px_1fr] sm:grid-cols-[72px_1fr]">
        <div className="flex flex-col items-center gap-1 border-r border-line bg-paper/70 py-3 dark:border-night-line dark:bg-night/50" role="tablist" aria-label="Workspace modules">
          {modules.map((module) => {
            const Icon = module.icon;
            const selected = module.id === active;
            return (
              <button
                key={module.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={module.title}
                onClick={() => onSelect(module.id)}
                className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${selected
                  ? "bg-navy text-amber-300 shadow-sm dark:bg-amber-400 dark:text-night"
                  : "text-muted hover:bg-white hover:text-ink dark:text-night-muted dark:hover:bg-night-raise dark:hover:text-night-ink"
                  }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          })}
        </div>
        <div className="p-4 sm:p-5">
          <Preview />
        </div>
      </div>
    </div>
  );
}