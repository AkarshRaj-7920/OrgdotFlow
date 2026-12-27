'use client';
import Link from "next/link";

export default function BrandLogo() {
    return (
        <Link
            href="/"
            aria-label="Org.Flow home"
            className="group inline-flex items-center gap-2.5"
        >
            {/* Brand mark */}
            <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-navy/10 bg-navy shadow-md shadow-[#14213D]/15 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-amber-500/20 dark:border-white/10 dark:shadow-black/20">

                <svg
                    viewBox="0 0 64 64"
                    className="h-7 w-7"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M8 20 24 4l16 16-16 16L8 20Z"
                        fill="#F8FAFC"
                    />
                    <path
                        d="m24 36 16-16 16 16-16 16-16-16Z"
                        fill="#F59E0B"
                    />
                    <path
                        d="m8 20 16 16v20L8 40V20Z"
                        fill="#CBD5E1"
                    />
                    <path
                        d="m40 20 16-16v32L40 52V20Z"
                        fill="#D97706"
                    />
                </svg>

                {/* Small highlight */}
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            </span>

            {/* Brand name */}
            <span className="flex flex-col leading-none">
                <span className="text-[19px] font-extrabold tracking-[-0.8px] text-[#14213D] transition-colors duration-500 dark:text-white">
                    Org<span className="text-amber-600 dark:text-amber-400">.</span>Flow
                </span>
            </span>
        </Link>
    );
}