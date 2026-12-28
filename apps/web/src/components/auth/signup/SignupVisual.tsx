'use client';
import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Bolt, FolderKanban, Mail, TrendingUp, ArrowUpRight, Check } from 'lucide-react';

const nodes = [
  {
    label: 'People',
    description: 'Keep your team connected.',
    detail: 'People & collaboration',
    icon: Mail,
    color: 'amber',
    path: 'M68 68 C115 68 125 135 170 170',
  },
  {
    label: 'Projects',
    description: 'Bring every project together.',
    detail: 'Projects & delivery',
    icon: FolderKanban,
    color: 'blue',
    path: 'M272 68 C225 68 215 135 170 170',
  },
  {
    label: 'Clients',
    description: 'Build stronger relationships.',
    detail: 'Client management',
    icon: TrendingUp,
    color: 'green',
    path: 'M68 272 C115 272 125 205 170 170',
  },
  {
    label: 'Finance',
    description: 'Stay on top of business.',
    detail: 'Finance & operations',
    icon: Bolt,
    color: 'gold',
    path: 'M272 272 C225 272 215 205 170 170',
  },
] as const;

const nodeStyles = {
  amber: {
    border: 'border-amber-500/40 dark:border-amber-400/30',
    icon: 'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
    glow: '#D97706',
    dot: 'bg-amber-500',
    text: 'text-amber-700 dark:text-amber-300',
    background: 'bg-amber-50 dark:bg-amber-400/10',
  },
  blue: {
    border: 'border-blue-500/40 dark:border-blue-400/30',
    icon: 'bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300',
    glow: '#3B82F6',
    dot: 'bg-blue-500',
    text: 'text-blue-700 dark:text-blue-300',
    background: 'bg-blue-50 dark:bg-blue-400/10',
  },
  green: {
    border: 'border-emerald-500/40 dark:border-emerald-400/30',
    icon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
    glow: '#16A37A',
    dot: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-300',
    background: 'bg-emerald-50 dark:bg-emerald-400/10',
  },
  gold: {
    border: 'border-amber-400/50 dark:border-amber-400/30',
    icon: 'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
    glow: '#F59E0B',
    dot: 'bg-amber-400',
    text: 'text-amber-700 dark:text-amber-300',
    background: 'bg-amber-50 dark:bg-amber-400/10',
  },
} as const;

const nodePositions = [
  'left-[0%] top-[5%]',
  'right-[0%] top-[5%]',
  'left-[0%] bottom-[5%]',
  'right-[0%] bottom-[5%]',
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function SignupVisual() {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = nodes[activeIndex];
  const activeStyles = nodeStyles[active.color];

  function cycleFlow() {
    setActiveIndex((index) => (index + 1) % nodes.length);
  }

  return (
    <MotionConfig reducedMotion="user">
      <aside
        aria-label="Interactive Org.Flow business modules"
        className="relative hidden min-h-175 items-center justify-center overflow-hidden bg-linear-to-br from-[#F2F7FF] via-[#FFFBF2] to-[#ECFDF5] dark:from-[#121D36] dark:via-[#14213D] dark:to-[#0F1A2E] lg:flex transition-colors duration-500"
      >
        {/* Dotted background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(rgba(20,33,61,0.13) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        {/* Animated ambient glows */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-300/30 blur-[100px] transition-colors duration-500"
          animate={{
            x: [0, -20, 0],
            y: [0, 25, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-blue-300/30 blur-[100px]"
          animate={{
            x: [0, 25, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-emerald-300/25 blur-[100px]"
          animate={{
            x: [0, -20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Organic curved boundary */}
        <svg
          viewBox="0 0 140 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-px z-20 h-full w-16"
        >
          <path
            d="M0 0H92C62 115 118 195 76 300C36 395 108 490 80 605C54 710 92 795 54 865C44 884 36 894 30 900H0Z"
            className="fill-white dark:fill-[#22262E] transition-colors duration-500"
          />

          <motion.path
            d="M78 0C48 115 104 195 62 300C22 395 94 490 66 605C40 710 78 795 40 865"
            fill="none"
            stroke="url(#signup-curve-gradient)"
            strokeWidth="2"
            strokeDasharray="5 7"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 2, ease }}
          />

          <defs>
            <linearGradient
              id="signup-curve-gradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#0F7659" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main visual content */}
        <div className="relative z-10 flex w-full max-w-110 -translate-x-2 flex-col items-center px-5">
          {/* Orbital diagram */}
          <div className="relative aspect-square w-full max-w-97.5">

            {/* Center ambient glow */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-tr from-amber-300/30 via-blue-300/20 to-emerald-300/30 blur-3xl transition-colors duration-500"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Orbital rings and connection paths */}
            <svg
              viewBox="0 0 340 340"
              className="absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="signup-ring-outer"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#D97706" stopOpacity=".65" />
                  <stop offset="50%" stopColor="#3B82F6" stopOpacity=".45" />
                  <stop offset="100%" stopColor="#0F7659" stopOpacity=".65" />
                </linearGradient>

                <linearGradient
                  id="signup-ring-inner"
                  x1="100%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity=".5" />
                  <stop offset="50%" stopColor="#F59E0B" stopOpacity=".5" />
                  <stop offset="100%" stopColor="#16A37A" stopOpacity=".5" />
                </linearGradient>
              </defs>

              {/* Outer rotating ring */}
              <motion.circle
                cx="170"
                cy="170"
                r="142"
                fill="none"
                stroke="url(#signup-ring-outer)"
                strokeWidth="1.5"
                strokeDasharray="4 7"
                style={{ transformOrigin: '170px 170px' }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 65,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Inner orbital ring */}
              <motion.circle
                cx="170"
                cy="170"
                r="96"
                fill="none"
                stroke="url(#signup-ring-inner)"
                strokeWidth="1.2"
                strokeDasharray="2 5"
                style={{ transformOrigin: '170px 170px' }}
                animate={{ rotate: -360 }}
                transition={{
                  duration: 85,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Inner center ring */}
              <circle
                cx="170"
                cy="170"
                r="56"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="1"
                strokeDasharray="3 5"
                opacity=".4"
              />

              {/* Connection paths */}
              {nodes.map((node, index) => {
                const isActive = activeIndex === index;
                const color = nodeStyles[node.color].glow;

                return (
                  <g key={node.label}>
                    <path
                      d={node.path}
                      fill="none"
                      stroke={color}
                      strokeWidth="2"
                      strokeOpacity="0.15"
                    />

                    <motion.path
                      d={node.path}
                      fill="none"
                      stroke={color}
                      strokeWidth={isActive ? 3 : 1.5}
                      strokeLinecap="round"
                      initial={false}
                      animate={{
                        pathLength: isActive ? 1 : 0.5,
                        opacity: isActive ? 1 : 0.35,
                      }}
                      transition={{
                        duration: 0.5,
                        ease,
                      }}
                    />
                  </g>
                );
              })}

              {/* Orbital points */}
              {[
                { x: 170, y: 28, color: '#D97706' },
                { x: 312, y: 170, color: '#3B82F6' },
                { x: 170, y: 312, color: '#0F7659' },
                { x: 28, y: 170, color: '#F59E0B' },
              ].map((point, index) => (
                <g key={index}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="8"
                    fill={point.color}
                    fillOpacity=".15"
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="3.5"
                    fill={point.color}
                  />
                </g>
              ))}
            </svg>

            {/* Interactive module nodes */}
            {nodes.map((node, index) => {
              const Icon = node.icon;
              const styles = nodeStyles[node.color];
              const isActive = activeIndex === index;

              return (
                <motion.button
                  key={node.label}
                  type="button"
                  aria-label={`Highlight ${node.label} flow`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    opacity: 1,
                    scale: isActive ? 1.05 : 1,
                    y: isActive ? -3 : 0,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -5,
                    scale: 1.08,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`absolute ${nodePositions[index]} z-10 flex h-19 w-21.5 flex-col items-center justify-center gap-1.5 rounded-2xl border bg-white/95 shadow-lg backdrop-blur-xl transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-[#22262E]/95 ${styles.border
                    } ${isActive
                      ? 'shadow-xl shadow-slate-900/10 dark:shadow-black/20'
                      : 'shadow-slate-900/5'
                    } transition-colors duration-500`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl ${styles.icon}`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </span>

                  <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-200 transition-colors duration-500">
                    {node.label}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="signup-active-indicator"
                      className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white dark:border-[#22262E] ${styles.dot}`}
                    />
                  )}
                </motion.button>
              );
            })}

            {/* Center brand button */}
            <motion.button
              type="button"
              aria-label="Cycle through business modules"
              onClick={cycleFlow}
              whileHover={{ scale: 1.07, rotate: 3 }}
              whileTap={{ scale: 0.94 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 20,
              }}
              className="absolute left-1/2 top-1/2 z-20 grid h-21.5 w-21.5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[26px] border border-amber-500/50 bg-white shadow-[0_12px_35px_-8px_rgba(20,33,61,0.25)] dark:border-amber-400/50 dark:bg-[#22262E] dark:shadow-black/30 transition-colors duration-500"
            >
              <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-[#14213D] shadow-inner dark:bg-[#101A30] transition-colors duration-500">
                <svg
                  viewBox="0 0 64 64"
                  className="h-10 w-10"
                  aria-hidden="true"
                >
                  <path
                    d="M8 20 24 4l16 16-16 16z"
                    fill="#F8FAFC"
                  />
                  <path
                    d="m24 36 16-16 16 16-16 16z"
                    fill="#F59E0B"
                  />
                  <path
                    d="m8 20 16 16v20L8 40z"
                    fill="#CBD5E1"
                  />
                  <path
                    d="m40 20 16-16v32L40 52z"
                    fill="#D97706"
                  />
                </svg>
              </div>

              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-amber-500 text-white dark:border-[#22262E] transition-colors duration-500">
                <ArrowUpRight size={10} />
              </span>
            </motion.button>
          </div>

          {/* Active module information */}
          <div className="mt-5 w-full max-w-[320px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.label}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                transition={{ duration: 0.3, ease }}
                className={`flex items-center justify-between rounded-2xl border border-white/70 px-4 py-3 shadow-sm backdrop-blur-md dark:border-white/5 ${activeStyles.background} transition-colors duration-500`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl ${activeStyles.icon}`}
                  >
                    <active.icon size={17} aria-hidden="true" />
                  </span>

                  <div>
                    <p className={`text-xs font-bold ${activeStyles.text}`}>
                      {active.detail}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      {active.description}
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <Check size={12} />
                  Connected
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom caption */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6, ease }}
            className="mt-7 text-center"
          >
            <h3 className="text-sm font-bold tracking-tight text-[#14213D] dark:text-white">
              One workspace. One flow.
            </h3>

            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Everything your business needs, working together.
            </p>
          </motion.div>

          {/* Module navigation */}
          <div
            className="mt-5 flex items-center gap-2"
            role="group"
            aria-label="Select a business module"
          >
            {nodes.map((node, index) => {
              const isActive = activeIndex === index;
              const styles = nodeStyles[node.color];

              return (
                <motion.button
                  key={node.label}
                  type="button"
                  aria-label={`Select ${node.label}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  animate={{
                    width: isActive ? 25 : 7,
                    opacity: isActive ? 1 : 0.45,
                  }}
                  whileHover={{ opacity: 1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{
                    type: 'spring',
                    stiffness: 350,
                    damping: 25,
                  }}
                  className={`h-1.5 rounded-full ${styles.dot} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#14213D] transition-colors duration-500`}
                />
              );
            })}
          </div>
        </div>
      </aside>
    </MotionConfig>
  );
}
