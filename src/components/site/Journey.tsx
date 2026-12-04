"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { content } from "@/data/content";
import { Chip, Reveal, SectionLabel, SectionTitle } from "./shared";

export function Journey() {
    const stages = content.journey;
    const [sel, setSel] = useState(stages.length - 1);
    const s = stages[sel];

    return (
        <section id="journey" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
            <Reveal>
                <SectionLabel>05 / DEVELOPER EVOLUTION</SectionLabel>
                <SectionTitle ghost="MY" solid="ROADMAP." />
                <p className="mt-6 max-w-xl text-lg text-muted">
                    From a 10.0 GPA in school to shipping AI for real clients. Click a stage to see what I learned and what it unlocked.
                </p>
            </Reveal>

            <Reveal delay={0.1}>
                <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    {stages.map((st, i) => {
                        const active = i === sel;
                        return (
                            <button
                                key={st.n}
                                onClick={() => setSel(i)}
                                aria-pressed={active}
                                className={`relative rounded-2xl border p-4 text-left transition ${
                                    active ? "border-ink bg-ink text-white" : "border-line bg-paper hover:border-ink/40"
                                }`}
                            >
                                <span
                                    className={`absolute right-3 top-3 h-2 w-2 rounded-full ${
                                        "active" in st && st.active ? "live-dot bg-orange" : "bg-emerald-500"
                                    }`}
                                />
                                <div className="display text-3xl text-orange">{st.n}</div>
                                <div className={`mt-3 font-mono text-[10px] font-bold tracking-widest ${active ? "text-white/75" : "text-muted"}`}>
                                    {st.stage}
                                </div>
                                <div className="text-sm font-bold">{st.short}</div>
                            </button>
                        );
                    })}
                </div>
            </Reveal>

            <div className="mt-4 overflow-hidden rounded-3xl border border-line bg-paper">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={s.n}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="grid gap-8 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10"
                    >
                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="font-mono text-[11px] font-bold tracking-widest text-orange-deep">
                                    STAGE {s.n} · {s.stage} · {s.year}
                                </span>
                                {"active" in s && s.active && (
                                    <span className="rounded-full bg-orange/10 px-3 py-1 font-mono text-[10px] font-bold text-orange-deep">ACTIVE FOCUS</span>
                                )}
                            </div>
                            <h3 className="display mt-3 text-4xl md:text-5xl">{s.title}</h3>
                            <div className="mt-2 font-semibold text-muted">{s.place}</div>
                            <p className="mt-5 text-lg leading-relaxed text-ink-2">{s.body}</p>
                        </div>
                        <div className="space-y-6">
                            <div>
                                <div className="font-mono text-[11px] font-bold tracking-widest text-muted">SKILLS PICKED UP</div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {s.skills.map((k) => (
                                        <Chip key={k}>{k}</Chip>
                                    ))}
                                </div>
                            </div>
                            {s.unlocked.length > 0 && (
                                <div>
                                    <div className="font-mono text-[11px] font-bold tracking-widest text-muted">PROJECTS UNLOCKED</div>
                                    <ul className="mt-2 space-y-1.5">
                                        {s.unlocked.map((u) => (
                                            <li key={u} className="flex items-center gap-2 font-semibold">
                                                <span className="text-orange">▸</span> {u}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
