
export default function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center rounded-full bg-navy text-amber-300 shadow-sm dark:bg-night-raise dark:ring-1 dark:ring-night-line ${className}`}
        >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" />
                <rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor" fillOpacity=".45" />
                <rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor" fillOpacity=".45" />
                <circle cx="17" cy="17" r="4" fill="currentColor" />
            </svg>
        </span>
    );
}
