"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Plus } from "lucide-react";
import { content, type Project } from "@/data/content";
import { Reveal, SectionLabel, SectionTitle } from "./shared";

/** Expanded "spec sheet" for one project: what it does, how it flows, what it's built with. */
function Spec({ p }: { p: Project }) {
    return (
        <div className="grid gap-8 pb-10 pt-2 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:pl-[5.5rem]">
            <div>
                <p className="text-lg leading-relaxed text-ink-2">{p.summary}</p>
                <h4 className="mt-7 font-mono text-[11px] font-bold tracking-widest text-orange-deep">WHAT I BUILT</h4>
                <ul className="mt-3 space-y-3">
                    {p.highlights.map((h) => (
                        <li key={h} className="flex gap-3 leading-relaxed text-ink-2">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                            {h}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="space-y-7">
                <div>
                    <h4 className="font-mono text-[11px] font-bold tracking-widest text-orange-deep">HOW IT FLOWS</h4>
                    <ol className="mt-3 overflow-hidden rounded-2xl border border-line bg-paper">
                        {p.flow.map((step, i) => (
                            <li key={step} className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
                                <span className="font-mono text-[11px] font-bold text-muted">0{i + 1}</span>
                                <span className="font-semibold">{step}</span>
                                {i < p.flow.length - 1 && <span className="ml-auto text-orange-deep">↓</span>}
                            </li>
                        ))}
                    </ol>
                </div>
                <div>
                    <h4 className="font-mono text-[11px] font-bold tracking-widest text-orange-deep">BUILT WITH</h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                            <span key={s} className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] text-ink-2">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    {p.github && (
                        <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[12px] font-bold tracking-wider text-white transition hover:bg-orange"
                        >
                            <Github size={14} /> VIEW CODE
                        </a>
                    )}
                    {p.extra && (
                        <a
                            href={p.extra.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[12px] font-bold tracking-wider transition hover:bg-ink hover:text-white"
                        >
                            {p.extra.label.toUpperCase()} <ArrowUpRight size={14} />
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export function Work() {
    const projects = content.projects;
    const [open, setOpen] = useState<string | null>(projects[0]?.slug ?? null);

    return (
        <section id="work" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
            <Reveal>
                <SectionLabel>03 / SELECTED WORK</SectionLabel>
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <SectionTitle ghost="NOT JUST" solid="DEMOS." />
                    <p className="max-w-sm text-lg text-muted md:pb-4">
                        {projects.length} projects I designed and built end to end. Open any row to see how it works.
                    </p>
                </div>
            </Reveal>

            <Reveal delay={0.1}>
                <ul className="mt-14 border-t-2 border-ink">
                    {projects.map((p) => {
                        const isOpen = open === p.slug;
                        return (
                            <li key={p.slug} className="border-b border-ink/15">
                                <button
                                    onClick={() => setOpen(isOpen ? null : p.slug)}
                                    aria-expanded={isOpen}
                                    aria-controls={`spec-${p.slug}`}
                                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                                >
                                    <span
                                        className={`display w-12 text-4xl transition-colors md:w-14 md:text-5xl ${
                                            isOpen ? "text-orange" : "text-ink/25 group-hover:text-orange"
                                        }`}
                                    >
                                        {p.index}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                                            <span className="display text-[clamp(2rem,5vw,3.75rem)] text-ink">{p.name}</span>
                                            <span className="font-mono text-[11px] font-bold tracking-widest text-orange-deep">{p.kind}</span>
                                        </span>
                                        <span className="mt-2 block text-base font-medium text-ink-2 md:text-lg">{p.headline}</span>
                                    </span>
                                    <span
                                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition ${
                                            isOpen ? "rotate-45 border-orange bg-orange text-white" : "border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                                        }`}
                                        aria-hidden
                                    >
                                        <Plus size={18} />
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={`spec-${p.slug}`}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <Spec p={p} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </section>
    );
}
