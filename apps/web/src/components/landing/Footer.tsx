"use client";
import { type ReactElement } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";

const Footer = (): ReactElement => {
    return (
        <footer className="flex flex-col gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between dark:border-night-line dark:text-night-muted">
            <div className="flex items-center gap-2.5">
                <BrandMark className="h-7 w-7" />
                <span className="font-display font-semibold text-ink dark:text-night-ink">Org.Flow</span>
            </div>
            <p>© 2026 Org.Flow. One workspace, one flow.</p>
        </footer>
    );
}


export default Footer