'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';
import { usePathname } from 'next/navigation';

// Import Hooks
import { useTheme } from '@/hooks/useTheme';

type AuthProps = { children: ReactNode };

export default function Auth({ children }: AuthProps) {
  const pathname = usePathname();
  const { darkMode, toggleTheme } = useTheme()

  const brand = (
    <Link href="/" aria-label="Org.Flow home" className="inline-flex items-center gap-2">
      <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path d="M8 20 24 4l16 16-16 16z" fill="#14213D" />
        <path d="m24 36 16-16 16 16-16 16z" fill="#D97706" />
        <path d="m8 20 16 16v20L8 40z" fill="#252525" />
        <path d="m40 20 16-16v32L40 52z" fill="#F59E0B" />
      </svg>
      <span className="leading-tight">
        <span className="block font-extrabold tracking-tight text-slate-900 dark:text-white">Org.Flow</span>
      </span>
    </Link>
  );
  const navigation = (
    <nav aria-label="Primary navigation" className="flex items-center gap-3 sm:gap-5">
      <Link href="/" className="hidden text-xs text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline">Home</Link>
      <Link href="/#product" className="hidden text-xs text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline">Product</Link>
      <Link href="/#contact" className="hidden text-xs text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline">Help</Link>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition hover:text-slate-950 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
      >
        {darkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
      </button>
    </nav>
  );

  if (pathname === '/auth/login') {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#ECEEF2] px-4 py-6 text-[#252525] dark:bg-[#0F1218] dark:text-[#F9FAFB] sm:px-8 lg:px-13">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl dark:bg-blue-500/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl dark:bg-amber-500/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl dark:bg-emerald-500/10" />

        <div className="relative z-10 w-full overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-2xl shadow-slate-400/40 dark:border-[#393E48] dark:bg-[#22262E] dark:shadow-black/30">
          <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-6 sm:px-10 lg:left-[45%] lg:right-0 lg:px-10 lg:pt-7">
            {brand}
            {navigation}
          </header>

          {children}
        </div>
      </main>
    );
  }

  if (pathname === '/auth/signup') {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#ECEEF2] px-4 py-6 text-[#252525] dark:bg-[#0F1218] dark:text-[#F9FAFB] sm:px-8 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl dark:bg-blue-500/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl dark:bg-emerald-500/10" />

        <div className="relative z-10 w-full overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-2xl shadow-slate-400/40 dark:border-[#393E48] dark:bg-[#22262E] dark:shadow-black/30">
          <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 pt-6 sm:px-10 lg:right-[45%] lg:px-10 lg:pt-7">
            {brand}
            {navigation}
          </header>

          {children}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#ECEEF2] px-4 py-6 text-[#252525] dark:bg-[#0F1218] dark:text-[#F9FAFB] sm:px-8 lg:flex lg:items-center lg:justify-center">

      {/* Main authentication card */}
      <div className="mx-auto w-full overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white shadow-2xl shadow-slate-300/40 dark:border-[#393E48] dark:bg-[#22262E] dark:shadow-black/30">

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
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#E7E5E4] text-[#656E83] transition hover:border-amber-brand hover:text-amber-brand dark:border-[#393E48] dark:text-[#A1A1AA] dark:hover:border-[#FBBF24] dark:hover:text-[#FBBF24]"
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
