"use client";
import { type ReactElement } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Resources = (): ReactElement => {
    const items = [
        ["Implementation guide", "Stand up people, projects, and billing in an afternoon."],
        ["Workflow recipes", "Weekly client updates, capacity checks, and invoice runs."],
        ["Security overview", "How workspace data is separated, stored, and accessed."],
    ];

    return (
        <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-24">
            <h2 id="resources-heading" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Start from a working pattern.
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line dark:divide-night-line dark:border-night-line">
                {items.map(([title, body]) => (
                    <li key={title}>
                        <a href="#get-started" className="group flex items-center justify-between gap-6 py-5">
                            <span>
                                <span className="block font-display text-lg font-semibold">{title}</span>
                                <span className="mt-1 block text-sm text-muted dark:text-night-muted">{body}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-ink dark:text-night-muted dark:group-hover:text-night-ink" />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Resources