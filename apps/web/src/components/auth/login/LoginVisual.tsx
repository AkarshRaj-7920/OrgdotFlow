'use client';
import { useState } from 'react';
import { Bolt, FolderKanban, TrendingUp } from 'lucide-react';

const previews = [
  {
    title: 'Active Projects',
    subtitle: 'Q4 Agency Sprint',
    metric: '78%',
    footer: '12 Tasks Live',
    color: 'amber',
  },
  {
    title: 'Team Velocity',
    subtitle: 'Weekly Output',
    metric: '+24%',
    footer: '48 Milestones',
    color: 'blue',
  },
  {
    title: 'Revenue Flow',
    subtitle: 'Monthly Recurring',
    metric: '$48.2k',
    footer: '99.2% Paid',
    color: 'green',
  },
];

export default function LoginVisual() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = previews[activeIndex];
  const icons = [FolderKanban, Bolt, TrendingUp];
  const ActiveIcon = icons[activeIndex];
  const accentStyles = {
    amber: {
      border: 'border-amber-500/40',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300',
      progress: 'bg-gradient-to-r from-amber-600 to-amber-400',
      dot: 'bg-amber-500',
    },
    blue: {
      border: 'border-blue-500/40',
      badge: 'bg-blue-100 text-blue-800 dark:bg-blue-400/20 dark:text-blue-300',
      progress: 'bg-blue-500',
      dot: 'bg-blue-500',
    },
    green: {
      border: 'border-emerald-500/40',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-300',
      progress: 'bg-emerald-500',
      dot: 'bg-emerald-500',
    },
  };
  const styles = accentStyles[active.color as keyof typeof accentStyles];

  return (
    <aside
      aria-label="Interactive Org.Flow workspace preview"
      className="relative hidden min-h-[600px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-amber-50 to-emerald-50 p-8 dark:from-[#121D36] dark:via-[#14213D] dark:to-[#0F1A2E] lg:flex"
    >
      <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-60 w-60 rounded-full bg-amber-400/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-8 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />

      <svg viewBox="0 0 140 900" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-y-0 -right-px z-20 hidden h-full w-16 lg:block">
        <path d="M140 0H48C78 115 22 195 64 300C104 395 32 490 60 605C86 710 48 795 86 865C96 884 104 894 110 900H140Z" className="fill-white dark:fill-[#22262E]" />
        <path d="M62 0C92 115 36 195 78 300C118 395 46 490 74 605C100 710 62 795 100 865" fill="none" stroke="url(#login-curve-gradient)" strokeWidth="2" strokeDasharray="5 6" />
        <defs>
          <linearGradient id="login-curve-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#0F7659" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 w-full max-w-[320px] lg:-translate-x-3">
        <div className="relative h-[190px]">
          <div aria-hidden="true" className="absolute inset-x-1 bottom-8 h-[136px] rotate-[-3deg] rounded-2xl border border-amber-200 bg-white/90 shadow-lg dark:border-amber-500/30 dark:bg-[#22262E]/90" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-5 h-[136px] rotate-[2deg] rounded-2xl border border-emerald-200 bg-white/95 shadow-lg dark:border-emerald-500/30 dark:bg-[#22262E]/95" />

          <div className={`absolute inset-x-0 bottom-0 rounded-2xl border ${styles.border} bg-white p-4 shadow-xl dark:bg-[#22262E]`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`grid h-9 w-9 place-items-center rounded-full ${styles.badge}`}>
                  <ActiveIcon size={17} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#252525] dark:text-white">{active.title}</p>
                  <p className="text-xs text-[#656E83] dark:text-[#A1A1AA]">{active.subtitle}</p>
                </div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles.badge}`}>{active.metric}</span>
            </div>

            {activeIndex === 1 ? (
              <div className="mt-3 flex h-10 items-end gap-1 px-1" aria-hidden="true">
                {['h-4 bg-blue-500/30', 'h-6 bg-blue-500/45', 'h-5 bg-blue-500/40', 'h-8 bg-blue-500/70', 'h-7 bg-blue-500/60', 'h-10 bg-blue-500'].map((bar, index) => (
                  <span key={index} className={`flex-1 rounded-t-md ${bar}`} />
                ))}
              </div>
            ) : (
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                <div className={`h-full w-[78%] rounded-full ${styles.progress}`} />
              </div>
            )}

            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2.5 dark:border-slate-700">
              <span className="text-xs text-[#656E83] dark:text-[#A1A1AA]">{active.footer}</span>
              <span className="flex items-center gap-1.5 text-xs text-[#374151] dark:text-slate-300">
                <span className={`h-2 w-2 rounded-full ${styles.dot}`} />
                {activeIndex === 1 ? 'On Track' : 'Live'}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-2.5" role="tablist" aria-label="Workspace preview cards">
          {previews.map((preview, index) => (
            <button
              key={preview.title}
              type="button"
              role="tab"
              aria-label={`Show ${preview.title}`}
              aria-selected={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index ? 'w-8 bg-blue-500' : 'w-2 bg-slate-500/30 hover:bg-blue-500'
              }`}
            />
          ))}
        </div>

        <div className="mt-4 text-center">
          <h2 className="text-sm font-semibold tracking-tight text-[#252525] dark:text-white">One workspace. Always in sync.</h2>
          <p className="mt-1.5 text-xs text-[#656E83] dark:text-[#A1A1AA]">Click any card to preview live workspace modules.</p>
        </div>
      </div>
    </aside>
  );
}
