"use client";
import { useState, type ReactElement } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";

// Import Hooks
import { useTheme } from "@/hooks/useTheme";

// Import Components
import BrandMark from "./BrandMark";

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
    <header className="fixed w-full top-0 z-30 border-b border-line/80 bg-paper/80 backdrop-blur-md dark:border-night-line/80 dark:bg-night/80">
      <div className="mx-auto flex items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Link
          href="#top"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-brand"
        >
          <BrandMark />
          <span className="font-display text-lg font-semibold tracking-tight text-ink dark:text-night-ink">
            Org.Flow
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex translate-x-12">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="font-display text-sm font-medium text-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/auth/login"
            className="hidden px-4 py-2 text-sm font-medium text-ink transition-all rounded-full border border-transparent hover:border-amber-brand hover:dark:border-amber-400 hover:text-amber-brand sm:inline-flex dark:text-night-ink"
          >
            Sign in
          </Link>
          <Link
            href="/auth/signup"
            className="hidden items-center justify-center rounded-full bg-navy px-4 py-2 text-sm font-semibold text-paper shadow-sm transition hover:bg-ink sm:inline-flex dark:bg-amber-400 dark:text-night dark:hover:bg-amber-300"
          >
            Get started
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:text-ink dark:border-night-line dark:text-night-muted dark:hover:text-night-ink"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink md:hidden dark:border-night-line dark:text-night-ink"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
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
      )}
    </header>
  );
}

export default Header;