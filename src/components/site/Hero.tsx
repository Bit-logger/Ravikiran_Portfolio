"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { content } from "@/data/content";

const quick = [
    { k: "RESUME.pdf", v: "Download my CV", href: content.personal.resume },
    { k: "EMAIL", v: content.personal.email, href: `mailto:${content.personal.email}` },
    { k: "GITHUB", v: "github.com/Bit-logger", href: content.socials.github },
    { k: "LINKEDIN", v: "Connect with me", href: content.socials.linkedin },
];

export function Hero() {
    const p = content.personal;
    return (
        <section className="relative overflow-hidden bg-night text-white">
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-orange/25 blur-[140px]" />

            <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:pt-36 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 lg:pb-24">
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                        {quick.map((q) => (
                            <a
                                key={q.k}
                                href={q.href}
                                target="_blank"
                                rel="noreferrer"
                                className="group rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 transition hover:border-orange/60 hover:bg-white/[0.07]"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
                                        <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                                        {q.k}
                                    </span>
                                    <ArrowUpRight size={12} className="text-orange transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                                <div className="mt-0.5 truncate text-[10px] text-white/70">{q.v}</div>
                            </a>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-3 pr-4"
                    >
                        <span className="live-dot h-2 w-2 rounded-full bg-emerald-400" />
                        <span className="font-mono text-[11px] font-bold tracking-wider text-white/75">NOW</span>
                        <span className="text-[13px] font-semibold">Forward Deployed Engineer @ Jobflex</span>
                    </motion.div>

                    <h1 className="display mt-6 text-[clamp(2.9rem,6.6vw,6.6rem)]">
                        {p.heroLines.map((line, i) => (
                            <motion.span
                                key={line}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className={`block whitespace-nowrap ${i === p.heroLines.length - 1 ? "text-orange" : ""}`}
                            >
                                {line}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg"
                    >
                        {p.heroSub}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75 }}
                        className="mt-8 flex flex-wrap gap-3"
                    >
                        <a href="#work" className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-3.5 text-[13px] font-bold tracking-wider text-white transition hover:brightness-110">
                            VIEW MY WORK <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
                        </a>
                        <a href="#contact" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-[13px] font-bold tracking-wider transition hover:bg-white hover:text-ink">
                            GET IN TOUCH <ArrowUpRight size={16} />
                        </a>
                    </motion.div>
                </div>

                {/* Full portrait — shown uncropped (image and frame share the same 3:4 ratio). */}
                <motion.figure
                    initial={{ opacity: 0, scale: 0.96, rotate: 2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto w-full max-w-[360px] lg:max-w-none"
                >
                    <div className="absolute -inset-3 rounded-[34px] border border-white/10" />
                    <div className="relative aspect-[3/4] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                        <picture>
                            <source srcSet={p.photo} type="image/webp" />
                            <img src={p.photoFallback} alt={`Portrait of ${p.name}`} className="h-full w-full object-contain" />
                        </picture>
                    </div>
                    <figcaption className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 font-mono text-[11px] font-bold shadow-lg">
                        <span className="text-orange">●</span> {p.name.toUpperCase()} · HYD, IN
                    </figcaption>
                </motion.figure>
            </div>

            <div className="relative border-t border-white/10 py-4 text-center font-mono text-[11px] tracking-[0.25em] text-white/70">
                SCROLL TO EXPLORE ↓
            </div>
        </section>
    );
}
