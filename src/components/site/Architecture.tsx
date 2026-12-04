"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { content } from "@/data/content";
import { Chip, Reveal, SectionLabel } from "./shared";

export function Architecture() {
    const a = content.architecture;
    const [sel, setSel] = useState(2);
    const node = a.nodes[sel];

    return (
        <section id="architecture" className="relative overflow-hidden bg-night text-white">
            <div className="grid-bg absolute inset-0 opacity-50" />
            <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
                <Reveal>
                    <SectionLabel dark>04 / SYSTEM ARCHITECTURE IN MOTION</SectionLabel>
                    <h2 className="display mt-6 max-w-4xl text-[clamp(2.6rem,7vw,6rem)]">
                        HOW AN X-RAY BECOMES <span className="text-orange">A DIAGNOSIS.</span>
                    </h2>
                    <p className="mt-5 max-w-xl text-lg text-white/75">{a.intro}</p>
                </Reveal>

                <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <ol className="relative space-y-2">
                        <span className="absolute bottom-6 left-[27px] top-6 w-px bg-white/10" aria-hidden />
                        {a.nodes.map((n, i) => {
                            const active = i === sel;
                            return (
                                <li key={n.id}>
                                    <button
                                        onClick={() => setSel(i)}
                                        aria-pressed={active}
                                        className={`relative flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition ${
                                            active ? "border-orange bg-orange/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"
                                        }`}
                                    >
                                        <span
                                            className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-[11px] font-bold ${
                                                active ? "bg-orange text-white" : "bg-night-2 text-white/75 ring-1 ring-white/15"
                                            }`}
                                        >
                                            {n.id}
                                        </span>
                                        <span>
                                            <span className="block text-sm font-bold tracking-wider">{n.name}</span>
                                            <span className="block font-mono text-[11px] text-white/70">{n.tech}</span>
                                        </span>
                                        {active && <span className="live-dot ml-auto h-2 w-2 rounded-full bg-emerald-400" />}
                                    </button>
                                </li>
                            );
                        })}
                    </ol>

                    <div className="rounded-3xl border border-white/10 bg-night-2 p-6 md:p-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={node.id}
                                initial={{ opacity: 0, x: 16 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -16 }}
                                transition={{ duration: 0.25 }}
                            >
                                <div className="font-mono text-[11px] font-bold tracking-widest text-orange">STEP {node.id}</div>
                                <h3 className="display mt-2 text-4xl md:text-5xl">{node.name}</h3>
                                <div className="mt-1 font-mono text-sm text-white/70">{node.tech}</div>
                                <p className="mt-5 text-lg leading-relaxed text-white/80">{node.body}</p>

                                <div className="mt-6 font-mono text-[11px] font-bold tracking-widest text-white/70">EXAMPLE PAYLOAD</div>
                                <pre className="mt-2 overflow-x-auto rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-[12.5px] leading-relaxed text-emerald-300">
                                    {node.payload}
                                </pre>

                                <div className="mt-6 font-mono text-[11px] font-bold tracking-widest text-white/70">TECHNOLOGIES</div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {node.techs.map((t) => (
                                        <Chip key={t} dark>
                                            {t}
                                        </Chip>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        <div className="mt-8 flex justify-between">
                            <button
                                onClick={() => setSel((s) => Math.max(0, s - 1))}
                                disabled={sel === 0}
                                className="rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] font-bold disabled:opacity-30"
                            >
                                ← PREV
                            </button>
                            <button
                                onClick={() => setSel((s) => Math.min(a.nodes.length - 1, s + 1))}
                                disabled={sel === a.nodes.length - 1}
                                className="rounded-full bg-white px-4 py-2 font-mono text-[11px] font-bold text-ink disabled:opacity-30"
                            >
                                NEXT →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
