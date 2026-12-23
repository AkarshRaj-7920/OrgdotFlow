"use client";
import { useEffect, useState, type ReactElement } from "react";
import Link from "next/link";
import { ArrowRight, Check, Kanban, Menu, Moon, Receipt, Sparkles, Sun, Users, Waypoints, X, type LucideIcon, } from "lucide-react";

const About = () => {
    return (
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 overflow-hidden rounded-3xl bg-navy px-6 py-10 text-paper sm:px-10 dark:bg-night-raise">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">About</p>
            <h2 id="about-heading" className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Org.Flow is the workspace agencies use when the work, the people, and the money have to stay in sync.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/75">
                One record of who did the work, what shipped, and what it earned. No second system of record hiding in someone’s inbox.
            </p>
        </section>
    );
}

export default About