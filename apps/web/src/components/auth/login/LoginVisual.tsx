'use client';

import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Bolt, FolderKanban, TrendingUp, ArrowUpRight} from 'lucide-react';

const previews = [
  {
    title: 'Active Projects',
    subtitle: 'Q4 Agency Sprint',
    metric: '78%',
    footer: '12 Tasks Live',
    status: 'Live',
    color: 'amber',
    icon: FolderKanban,
    chart: 'progress',
  },
  {
    title: 'Team Velocity',
    subtitle: 'Weekly Output',
    metric: '+24%',
    footer: '48 Milestones',
    status: 'On Track',
    color: 'blue',
    icon: Bolt,
    chart: 'bars',
  },
  {
    title: 'Revenue Flow',
    subtitle: 'Monthly Recurring',
    metric: '$48.2k',
    footer: 'Invoices Settled',
    status: '99.2% Paid',
    color: 'green',
    icon: TrendingUp,
    chart: 'line',
  },
] as const;

const accentStyles = {
  amber: {
    border: 'border-amber-500/30 dark:border-amber-400/30',
    icon: 'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
    progress: 'bg-gradient-to-r from-amber-600 to-amber-400',
    dot: 'bg-amber-500',
    glow: 'bg-amber-400',
    pill: 'bg-amber-500 dark:bg-amber-400',
  },
  blue: {
    border: 'border-blue-500/30 dark:border-blue-400/30',
    icon: 'bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-400/15 dark:text-blue-300',
    progress: 'bg-gradient-to-r from-blue-600 to-blue-400',
    dot: 'bg-blue-500',
    glow: 'bg-blue-400',
    pill: 'bg-blue-500',
  },
  green: {
    border: 'border-emerald-500/30 dark:border-emerald-400/30',
    icon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300',
    progress: 'bg-gradient-to-r from-emerald-600 to-emerald-400',
    dot: 'bg-emerald-500',
    glow: 'bg-emerald-400',
    pill: 'bg-emerald-500',
  },
} as const;

const bars = [ 'h-4', 'h-6', 'h-5', 'h-8', 'h-7', 'h-10'];

export default function LoginVisual() {
  const [activeIndex, setActiveIndex] = useState(1);

  const active = previews[activeIndex];
  const styles = accentStyles[active.color];

  return (
    <MotionConfig reducedMotion="user">
      <aside
        aria-label="Interactive Org.Flow workspace preview"
        className="relative hidden min-h-162.5 flex-col items-center justify-center overflow-hidden bg-linear-to-br from-blue-50 via-amber-50 to-emerald-50 p-8 dark:from-[#101A30] dark:via-[#14213D] dark:to-[#101A2D] lg:flex transition-colors duration-500"
      >
        {/* Ambient background glows */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-blue-400/20 blur-[100px]"
          animate={{
            x: [0, 25, 0],
            y: [0, 20, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-amber-400/20 blur-[100px]"
          animate={{
            x: [0, -20, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-emerald-400/15 blur-[100px]"
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Curved panel boundary */}
        <svg
          viewBox="0 0 140 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -right-px z-20 hidden h-full w-16 lg:block"
        >
          <path
            d="M140 0H48C78 115 22 195 64 300C104 395 32 490 60 605C86 710 48 795 86 865C96 884 104 894 110 900H140Z"
            className="fill-white dark:fill-[#22262E] transition-colors duration-500"
          />

          <motion.path
            d="M62 0C92 115 36 195 78 300C118 395 46 490 74 605C100 710 62 795 100 865"
            fill="none"
            stroke="url(#login-curve-gradient)"
            strokeWidth="2"
            strokeDasharray="5 7"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />

          <defs>
            <linearGradient
              id="login-curve-gradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#0F7659" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main content */}
        <div className="relative z-10 w-full max-w-[340px] -translate-x-3">
          {/* Small brand label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center justify-center gap-2"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#14213D] text-amber-400 shadow-lg shadow-[#14213D]/20">
              <Bolt size={17} />
            </span>
            <span className="text-sm font-bold tracking-tight text-[#14213D] dark:text-white">
              Org<span className="text-amber-600 dark:text-amber-400">.</span>Flow
            </span>
            <span className="ml-1 rounded-full border border-[#14213D]/10 bg-white/50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              Workspace
            </span>
          </motion.div>

          {/* Interactive card deck */}
          <div className="relative h-[230px]">
            {previews.map((preview, index) => {
              const Icon = preview.icon;
              const cardStyles = accentStyles[preview.color];

              const position = (index - activeIndex + previews.length) % previews.length;

              const isActive = position === 0;

              const cardPosition = [
                { y: 0, scale: 1, opacity: 1, zIndex: 30 },
                { y: -17, scale: 0.95, opacity: 0.8, zIndex: 20 },
                { y: -34, scale: 0.9, opacity: 0.55, zIndex: 10 },
              ][position];

              return (
                <motion.button
                  key={preview.title}
                  type="button"
                  aria-label={`Preview ${preview.title}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  initial={false}
                  animate={{
                    y: cardPosition.y,
                    scale: cardPosition.scale,
                    opacity: cardPosition.opacity,
                    zIndex: cardPosition.zIndex,
                  }}
                  whileHover={
                    isActive
                      ? { y: -5, scale: 1.015 }
                      : { y: cardPosition.y - 5, scale: cardPosition.scale + 0.015 }
                  }
                  whileTap={{ scale: cardPosition.scale - 0.015 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 25,
                    mass: 0.8,
                  }}
                  className={`absolute inset-x-0 bottom-0 w-full rounded-2xl border ${cardStyles.border} bg-white/95 p-4 text-left shadow-xl shadow-slate-900/10 backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-[#22262E]/95 dark:shadow-black/20 ${isActive ? 'cursor-default' : 'cursor-pointer'} transition-colors duration-500`}
                >
                  {/* Card header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <motion.span
                        layout
                        className={`grid h-10 w-10 place-items-center rounded-xl ${cardStyles.icon}`}
                      >
                        <Icon size={18} />
                      </motion.span>

                      <div>
                        <p className="text-sm font-semibold text-[#252525] dark:text-white">
                          {preview.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#656E83] dark:text-[#A1A1AA]">
                          {preview.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${cardStyles.badge}`}
                    >
                      {preview.metric}
                    </span>
                  </div>

                  {/* Card chart */}
                  <div className="mt-4 h-10">
                    {preview.chart === 'progress' && (
                      <div className="flex h-full flex-col justify-center gap-2">
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                          <motion.div
                            className={`h-full rounded-full ${cardStyles.progress}`}
                            initial={false}
                            animate={{ width: isActive ? '78%' : '0%' }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Project progress</span>
                          <span>78 / 100</span>
                        </div>
                      </div>
                    )}

                    {preview.chart === 'bars' && (
                      <div className="flex h-full items-end gap-1.5 px-1">
                        {bars.map((height, barIndex) => (
                          <motion.span
                            key={barIndex}
                            className={`flex-1 rounded-t-md bg-blue-500 ${barIndex === bars.length - 1
                                ? 'opacity-100'
                                : 'opacity-50'
                              } ${height}`}
                            initial={false}
                            animate={{
                              scaleY: isActive ? 1 : 0.75,
                              opacity: isActive ? 1 : 0.5,
                            }}
                            transition={{
                              duration: 0.5,
                              delay: barIndex * 0.04,
                            }}
                            style={{ transformOrigin: 'bottom' }}
                          />
                        ))}
                      </div>
                    )}

                    {preview.chart === 'line' && (
                      <svg
                        viewBox="0 0 240 42"
                        className="h-full w-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 34C45 32 68 20 108 22C148 24 176 8 236 6"
                          stroke="#16A37A"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="236" cy="6" r="3.5" fill="#16A37A" />
                      </svg>
                    )}
                  </div>

                  {/* Card footer */}
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-700">
                    <span className="text-xs text-[#656E83] dark:text-[#A1A1AA]">
                      {preview.footer}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <span className={`h-2 w-2 rounded-full ${cardStyles.dot}`} />
                      {preview.status}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive indicators */}
          <div className="mt-6 flex items-center justify-center gap-3">
            {previews.map((preview, index) => {
              const isActive = activeIndex === index;
              const pillStyles = accentStyles[preview.color];

              return (
                <motion.button
                  key={preview.title}
                  type="button"
                  aria-label={`Show ${preview.title}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  animate={{
                    width: isActive ? 30 : 9,
                    opacity: isActive ? 1 : 0.5,
                  }}
                  whileHover={{ opacity: 1, scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`h-2.5 rounded-full ${pillStyles.pill} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#14213D]`}
                />
              );
            })}
          </div>

          {/* Caption with animated content */}
          <div className="mt-7 text-center">
            <motion.div
              key={active.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-2 flex items-center justify-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-[#252525] dark:text-white">
                  One workspace. Always in sync.
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-amber-600 dark:text-amber-400"
                />
              </div>

              <p className="text-xs leading-relaxed text-[#656E83] dark:text-[#A1A1AA]">
                Explore how projects, people, and business performance come together.
              </p>
            </motion.div>
          </div>

          {/* Current preview label */}
          <motion.div
            key={`label-${active.title}`}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-6 flex items-center justify-center gap-2"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Currently exploring {active.title}
            </span>
          </motion.div>
        </div>
      </aside>
    </MotionConfig>
  );
}
