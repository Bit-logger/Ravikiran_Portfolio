import { content } from "@/data/content";
import { Reveal, SectionLabel, SectionTitle } from "./shared";

export function Experience() {
    return (
        <section id="experience" className="border-y border-line bg-paper">
            <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
                <Reveal>
                    <SectionLabel>02 / EXPERIENCE.LOG</SectionLabel>
                    <SectionTitle ghost="WHERE I" solid="SHIP." />
                </Reveal>

                <div className="mt-14 space-y-6">
                    {content.experience.map((e, i) => (
                        <Reveal key={e.company} delay={i * 0.1}>
                            <article
                                className={`grid gap-6 rounded-3xl border p-7 md:grid-cols-[0.9fr_1.1fr] md:p-10 ${
                                    e.current ? "border-ink bg-ink text-white" : "border-line bg-bg"
                                }`}
                            >
                                <div>
                                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold tracking-widest">
                                        <span className={e.current ? "text-orange" : "text-muted"}>{e.dates.toUpperCase()}</span>
                                        {e.current && (
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1">
                                                <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> CURRENT
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="display mt-4 text-4xl md:text-5xl">{e.role}</h3>
                                    <p className={`mt-3 font-semibold ${e.current ? "text-white/70" : "text-muted"}`}>
                                        {e.company} · {e.place}
                                    </p>
                                </div>
                                <ul className="space-y-4 self-center">
                                    {e.points.map((pt) => (
                                        <li key={pt} className="flex gap-3 text-base leading-relaxed md:text-lg">
                                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                                            <span className={e.current ? "text-white/85" : "text-ink-2"}>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
