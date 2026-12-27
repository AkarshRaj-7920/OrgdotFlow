"use client";
import { useState } from "react";
import { Kanban, Receipt, Sparkles, Users, Waypoints, type LucideIcon, } from "lucide-react";
import Header from "./Header";
import Workspace from "./Workspace";
import HeroSection from "./HeroSection";
import Solutions from "./Solutions";
import Resources from "./Resources";
import About from "./About";
import Footer from "./Footer";

// Hero Section check buttons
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

// Workspace showcase section
function WorkspaceShowcase({ active, onSelect }: { active: ModuleId; onSelect: (id: ModuleId) => void }) {
  const current = modules.find((module) => module.id === active) ?? modules[2];

  return (
    <section id="workspace" aria-labelledby="workspace-heading" className="scroll-mt-24">
      <div className="mb-7 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-brand dark:text-amber-300">One connected workspace</p>
        <h2 id="workspace-heading" className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Every part of the work, in sync.
        </h2>
      </div>
      <div className="mx-auto max-w-4xl">
        {/* Main Workspace */}
        <Workspace active={active} onSelect={onSelect} />
        <p className="mt-4 px-1 text-sm leading-relaxed text-muted dark:text-night-muted">
          <span className="font-semibold text-ink dark:text-night-ink">{current.title}. </span>
          {current.description}
        </p>
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [activeModule, setActiveModule] = useState<ModuleId>("os");

  return (
    <div className="relative min-h-screen flex flex-col bg-stone-50 dark:bg-[#15171B] overflow-hidden transition-colors duration-500">
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-x-0 top-0 h-300 z-0"
      />

      <Header />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 pb-16 pt-12 sm:gap-20 sm:px-8 sm:pt-16">
        <HeroSection active={activeModule} onSelect={setActiveModule} />
        <WorkspaceShowcase active={activeModule} onSelect={setActiveModule} />
        <Solutions />
        <Resources />
        <About />
        <Footer />
      </main>
    </div>
  );
}
