'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { motion, MotionConfig, AnimatePresence } from 'framer-motion';
import BrandLogo from '../others/BrandLogo';

// Import Hooks
import { useTheme } from '@/hooks/useTheme';

type AuthProps = { children: ReactNode };

export default function Auth({ children }: AuthProps) {
  const pathname = usePathname();
  const { darkMode, toggleTheme } = useTheme()

  const navigation = (
    <nav
      aria-label="Primary navigation"
      className="flex items-center gap-3 sm:gap-5"
    >
      {/* Home link */}
      <motion.div
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
        className="hidden sm:block"
      >
        <Link
          href="/"
          className="group relative px-1 py-2 text-sm font-medium text-slate-600 transition-colors duration-500 hover:text-[#14213D] dark:text-slate-300 dark:hover:text-white"
        >
          Home

          <motion.span
            className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-amber-500"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
        </Link>
      </motion.div>

      {/* Theme toggle */}
      <motion.button
        type="button"
        onClick={toggleTheme}
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={darkMode}
        whileHover={{ scale: 1.06, y: -1 }}
        whileTap={{ scale: 0.92 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 20,
        }}
        className="group relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 shadow-sm shadow-slate-900/5 backdrop-blur-md transition-colors duration-500 hover:border-amber-400/60 hover:bg-amber-50 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:bg-amber-400/10 dark:hover:text-amber-300"
      >
        {/* Animated icon */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={darkMode ? 'sun' : 'moon'}
            initial={{
              opacity: 0,
              rotate: -45,
              scale: 0.5,
              y: 5,
            }}
            animate={{
              opacity: 1,
              rotate: 0,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              rotate: 45,
              scale: 0.5,
              y: -5,
            }}
            transition={{
              duration: 0.2,
              ease: 'easeOut',
            }}
            className="relative z-10"
          >
            {darkMode ? (
              <Sun size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.8} aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>

        {/* Hover glow */}
        <span className="pointer-events-none absolute inset-0 rounded-xl bg-amber-400/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </motion.button>
    </nav>

  );

  if (pathname === '/auth/login') {
    return (
      <MotionConfig reducedMotion="user">
        {/* Your existing main layout */}
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#ECEEF2] px-3 py-4 text-[#252525] dark:bg-[#0F1218] dark:text-[#F9FAFB] sm:px-6 sm:py-8 lg:px-10 transition-colors duration-500">
          {/* Ambient background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl dark:bg-blue-500/10"
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl dark:bg-amber-500/10"
            animate={{
              x: [0, -25, 0],
              y: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl dark:bg-emerald-500/10"
            animate={{
              x: [0, 25, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Main sign-in container */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full max-w-7xl overflow-hidden rounded-[28px] border border-[#E7E5E4] bg-white shadow-[0_24px_80px_-24px_rgba(15,23,42,0.22)] dark:border-[#393E48] dark:bg-[#22262E] dark:shadow-[0_24px_80px_-24px_rgba(0,0,0,0.55)] transition-colors duration-500"
          >
            {/* Header */}
            <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:left-[45%] lg:right-0 lg:px-10">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                <div className='pointer-events-none'>
                  {<BrandLogo />}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {navigation}
              </motion.div>
            </header>

            {/* Sign-in content */}
            {children}
          </motion.div>
        </main>
      </MotionConfig>
    );
  }

  if (pathname === '/auth/signup') {
    return (
      <MotionConfig reducedMotion="user">
        {/* Your existing main layout */}
        <MotionConfig reducedMotion="user">
          <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#ECEEF2] px-3 py-4 text-[#252525] dark:bg-[#0F1218] dark:text-[#F9FAFB] sm:px-6 sm:py-8 lg:px-10 transition-colors duration-500">

            {/* Ambient background glows */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/10"
              animate={{
                x: [0, 20, 0],
                y: [0, 15, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 13,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl dark:bg-blue-500/10"
              animate={{
                x: [0, -25, 0],
                y: [0, 20, 0],
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl dark:bg-emerald-500/10"
              animate={{
                x: [0, 20, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 17,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Main sign-up container */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-7xl overflow-hidden rounded-[28px] border border-[#E7E5E4] bg-white shadow-[0_24px_80px_-24px_rgba(15,23,42,0.22)] dark:border-[#393E48] dark:bg-[#22262E] dark:shadow-[0_24px_80px_-24px_rgba(0,0,0,0.55)] transition-colors duration-500"
            >

              {/* Header */}
              <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:right-[45%] lg:px-10">

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                >
                  <div className='pointer-events-none'>
                    {<BrandLogo />}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  {navigation}
                </motion.div>

              </header>

              {/* Sign-up content */}
              {children}

            </motion.div>
          </main>
        </MotionConfig>

      </MotionConfig>
    );
  }

  return (
    <main className="min-h-screen bg-[#ECEEF2] px-4 py-6 text-[#252525] dark:bg-[#0F1218] dark:text-[#F9FAFB] sm:px-8 lg:flex lg:items-center lg:justify-center transition-colors duration-500">
      {/* Main authentication card */}
      <div className="mx-auto max-w-6xl w-full overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-2xl shadow-slate-300/40 dark:border-[#393E48] dark:bg-[#22262E] dark:shadow-black/30">
        {/* Authentication content */}
        <section className="flex min-h-180 flex-col p-6 sm:p-10 lg:p-14">
          {/* Shared header */}
          <header className="flex items-center justify-between">
            <Link
              href="/auth/login"
              className="font-semibold tracking-tight"
            >
              Org.Flow
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#E7E5E4] text-[#656E83] transition hover:border-amber-<BrandLogo /> hover:text-amber-<BrandLogo /> dark:border-[#393E48] dark:text-[#A1A1AA] dark:hover:border-[#FBBF24] dark:hover:text-[#FBBF24]"
            >
              {darkMode ? "☀" : "☾"}
            </button>
          </header>

          {/* Login / Signup page content */}
          <div className="flex flex-1 items-center py-10">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
