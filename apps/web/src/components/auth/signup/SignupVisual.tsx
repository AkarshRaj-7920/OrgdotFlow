'use client';

import { useState } from 'react';
import { Bolt, FolderKanban, Mail, TrendingUp } from 'lucide-react';

const nodes = [
  { label: 'Highlight people flow', icon: Mail, color: 'amber', path: 'M68 68 C115 68 125 135 170 170' },
  { label: 'Highlight project flow', icon: FolderKanban, color: 'blue', path: 'M272 68 C225 68 215 135 170 170' },
  { label: 'Highlight client flow', icon: TrendingUp, color: 'green', path: 'M68 272 C115 272 125 205 170 170' },
  { label: 'Highlight finance flow', icon: Bolt, color: 'gold', path: 'M272 272 C225 272 215 205 170 170' },
] as const;

const nodeStyles = {
  amber: {
    border: 'border-amber-500/40',
    icon: 'bg-amber-100 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300',
  },
  blue: {
    border: 'border-blue-500/40',
    icon: 'bg-blue-100 text-blue-700 dark:bg-blue-400/20 dark:text-blue-300',
  },
  green: {
    border: 'border-emerald-500/40',
    icon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300',
  },
  gold: {
    border: 'border-amber-400/50',
    icon: 'bg-amber-100 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300',
  },
};

export default function SignupVisual() {
  const [activeIndex, setActiveIndex] = useState(0);

  function cycleFlow() {
    setActiveIndex((index) => (index + 1) % nodes.length);
  }

  return (
    <aside
      aria-label="Interactive Org.Flow workspace visual"
      className="relative hidden min-h-175 items-center justify-center overflow-hidden bg-linear-to-br from-amber-50 via-blue-50 to-emerald-50 dark:from-[#162442] dark:via-[#14213D] dark:to-[#0F1A2E] lg:flex"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(20,33,61,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,.05) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-amber-300/40 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-12 top-1/3 h-60 w-60 rounded-full bg-blue-300/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-4 h-64 w-64 rounded-full bg-emerald-300/35 blur-3xl" />

      <svg viewBox="0 0 140 900" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-px z-20 hidden h-full w-16 lg:block">
        <path d="M0 0H92C62 115 118 195 76 300C36 395 108 490 80 605C54 710 92 795 54 865C44 884 36 894 30 900H0Z" className="fill-white dark:fill-[#22262E]" />
        <path d="M78 0C48 115 104 195 62 300C22 395 94 490 66 605C40 710 78 795 40 865" fill="none" stroke="url(#signup-curve-gradient)" strokeWidth="2" strokeDasharray="5 6" />
        <defs>
          <linearGradient id="signup-curve-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#0F7659" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 aspect-square w-full max-w-90">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-tr from-amber-300/30 via-blue-300/25 to-emerald-300/30 blur-2xl" />

        <svg viewBox="0 0 340 340" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="signup-ring-outer" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D97706" stopOpacity=".7" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity=".55" />
              <stop offset="100%" stopColor="#0F7659" stopOpacity=".7" />
            </linearGradient>
            <linearGradient id="signup-ring-inner" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity=".45" />
              <stop offset="50%" stopColor="#F59E0B" stopOpacity=".45" />
              <stop offset="100%" stopColor="#16A37A" stopOpacity=".45" />
            </linearGradient>
          </defs>

          <circle cx="170" cy="170" r="142" fill="none" stroke="url(#signup-ring-outer)" strokeWidth="1.5" strokeDasharray="4 6" />
          <circle cx="170" cy="170" r="96" fill="none" stroke="url(#signup-ring-inner)" strokeWidth="1.25" />
          <circle cx="170" cy="170" r="56" fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2 4" opacity=".45" />

          {nodes.map((node, index) => (
            <path
              key={node.label}
              d={node.path}
              fill="none"
              stroke={['#D97706', '#3B82F6', '#0F7659', '#F59E0B'][index]}
              strokeWidth={activeIndex === index ? 3 : 2}
              strokeOpacity={activeIndex === index ? 0.95 : 0.5}
              className="transition-all duration-300"
            />
          ))}

          <circle cx="170" cy="28" r="8" fill="#D97706" fillOpacity=".2" />
          <circle cx="170" cy="28" r="4" fill="#D97706" />
          <circle cx="312" cy="170" r="8" fill="#3B82F6" fillOpacity=".2" />
          <circle cx="312" cy="170" r="4" fill="#3B82F6" />
          <circle cx="170" cy="312" r="8" fill="#0F7659" fillOpacity=".2" />
          <circle cx="170" cy="312" r="4" fill="#0F7659" />
          <circle cx="28" cy="170" r="8" fill="#F59E0B" fillOpacity=".2" />
          <circle cx="28" cy="170" r="4" fill="#F59E0B" />
        </svg>

        {nodes.map((node, index) => {
          const Icon = node.icon;
          const styles = nodeStyles[node.color];
          const position = [
            'left-[12%] top-[12%]',
            'right-[12%] top-[12%]',
            'bottom-[12%] left-[12%]',
            'bottom-[12%] right-[12%]',
          ][index];

          return (
            <button
              key={node.label}
              type="button"
              aria-label={node.label}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`absolute ${position} grid h-14 w-14 place-items-center rounded-2xl border bg-white/95 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-[#22262E]/95 ${styles.border} ${activeIndex === index ? 'scale-105 shadow-amber-500/20' : ''}`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${styles.icon}`}>
                <Icon size={17} aria-hidden="true" />
              </span>
            </button>
          );
        })}

        <button
          type="button"
          aria-label="Cycle workspace flow"
          onClick={cycleFlow}
          className="absolute left-1/2 top-1/2 z-10 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border-2 border-amber-600/60 bg-white shadow-xl transition hover:scale-105 hover:shadow-amber-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-amber-400/75 dark:bg-navy"
        >
          <svg viewBox="0 0 88 88" className="h-10 w-10" aria-hidden="true">
            <path d="M18 34 38 14l20 20-20 20z" fill="#14213D" />
            <path d="m38 54 20-20 20 20-20 20z" fill="#D97706" />
            <path d="m18 34 20 20v24L18 58z" fill="#3B82F6" />
            <path d="m58 34 20-20v40L58 74z" fill="#F59E0B" />
          </svg>
        </button>
      </div>
    </aside>
  );
}