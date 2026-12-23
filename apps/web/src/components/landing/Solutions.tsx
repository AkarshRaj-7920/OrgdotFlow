"use client";
import { type ReactElement } from "react";

const Solutions = (): ReactElement => {
    const items = [
        {
            title: "Studios",
            body: "Keep retainers, sprints, and client reviews on one board instead of three tools that never agree.",
        },
        {
            title: "Consultancies",
            body: "Staff the right people against the brief, then see utilization before the week is already gone.",
        },
        {
            title: "Operators",
            body: "Watch margin while the work is still moving — not after finance rebuilds the month in a spreadsheet.",
        },
    ];

    return (
        <section id="solutions" aria-labelledby="solutions-heading" className="scroll-mt-24">
            <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-brand dark:text-amber-300">Solutions</p>
                <h2 id="solutions-heading" className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                    Built for teams that sell time and ship work.
                </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
                {items.map((item, index) => (
                    <article
                        key={item.title}
                        className="rounded-2xl border border-line bg-card p-6 dark:border-night-line dark:bg-night-card"
                    >
                        <p className="font-display text-xs font-semibold text-amber-brand dark:text-amber-300">0{index + 1}</p>
                        <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted dark:text-night-muted">{item.body}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Solutions