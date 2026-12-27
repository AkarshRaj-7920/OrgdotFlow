"use client";
import { useState, type ReactElement } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Import Hooks
import { useTheme } from "@/hooks/useTheme";

// Import Components
import BrandLogo from "../others/BrandLogo";

// Main Variable
const navItems = [
  ["Product", "#product"],
  ["Solutions", "#solutions"],
  ["Resources", "#resources"],
  ["About", "#about"],
] as const;

// Main Navbar component
const Header = (): ReactElement => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="fixed w-full top-0 z-30 bg-white/80 dark:bg-[#1B1E24]/80 backdrop-blur-md border-b border-stone-200/80 dark:border-[#393E48]/80 px-8 py-3 transition-colors duration-500">

      <div className="mx-auto flex items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-md"
        >
          <BrandLogo />
        </Link>

        {/* Navbar Desktop View */}
        {/* <nav aria-label="Primary" className="hidden items-center gap-7 md:flex translate-x-12">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="font-display text-sm font-medium text-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              {label}
            </Link>
          ))}
        </nav> */}


        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sign in */}
          <Link
            href="/auth/login"
            className="hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-ink dark:text-night-ink border border-transparent hover:border-amber-500/30 hover:bg-amber-500/5 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-300 ease-out"
          >
            Sign in
          </Link>

          {/* Get started */}
          <Link
            href="/auth/signup"
            className="hidden sm:inline-flex group items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 dark:from-amber-400 dark:to-amber-300 px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950 shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 ease-out"
          >
            Get started
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          {/* Theme toggle */}
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.88, rotate: -12 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 17,
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-600 shadow-sm backdrop-blur-md hover:border-amber-400/50 hover:bg-amber-50 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:bg-slate-700 dark:hover:text-amber-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={darkMode ? "sun" : "moon"}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.5,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.5,
                }}
                transition={{
                  duration: 0.25,
                  ease: "easeInOut",
                }}
              >
                {darkMode ? (
                  <Sun className="h-[18px] w-[18px]" />
                ) : (
                  <Moon className="h-[18px] w-[18px]" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-700 shadow-sm backdrop-blur-md hover:border-amber-400/50 hover:bg-amber-50 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:bg-slate-700 dark:hover:text-amber-400 transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 md:hidden"
          >
            <span className="transition-transform duration-200 group-hover:scale-110">
              {menuOpen ? (
                <X className="h-[18px] w-[18px]" />
              ) : (
                <Menu className="h-[18px] w-[18px]" />
              )}
            </span>
          </button>

        </div>

      </div>

      {/* Navbar Mobile View */}
      {/* {menuOpen && (
        <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-4 md:hidden dark:border-night-line">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-base text-ink dark:text-night-ink"
            >
              {label}
            </Link>
          ))}
          <Link href="#get-started" onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-amber-brand">
            Get started
          </Link>
        </nav>
      )} */}
    </header>
  );
}

export default Header;