
export default function BrandMark() {
    return (
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#14213D] dark:bg-[#2B3039] text-amber-400 shrink-0 border border-stone-200 dark:border-[#393E48] shadow-sm">
            <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
            >
                <rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor" />
                <rect x="13" y="3" width="8" height="8" rx="2" fill="currentColor" fillOpacity="0.45" />
                <rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor" fillOpacity="0.45" />
                <circle cx="17" cy="17" r="4" fill="currentColor" />
            </svg>
        </span>
    );
}
