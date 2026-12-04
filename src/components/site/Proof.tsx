import { Award } from "lucide-react";
import { content } from "@/data/content";
import { Reveal, SectionLabel, SectionTitle } from "./shared";

export function Proof() {
    return (
        <section id="proof" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
            <Reveal>
                <SectionLabel>07 / PROOF OF WORK</SectionLabel>
                <SectionTitle ghost="BEYOND" solid="CODE." />
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {content.achievements.map((a, i) => (
                    <Reveal key={a.title} delay={i * 0.06} className="h-full">
                        <div className="flex h-full flex-col rounded-3xl border border-line bg-paper p-5">
                            <div className="display break-words text-3xl text-orange">{a.value}</div>
                            <div className="mt-3 font-bold">{a.title}</div>
                            <p className="mt-1 text-sm leading-relaxed text-muted">{a.body}</p>
                        </div>
                    </Reveal>
                ))}
            </div>

            <Reveal>
                <div className="mt-16 flex items-center gap-3 font-mono text-[11px] font-bold tracking-widest">
                    <span>CERTIFICATIONS</span>
                    <span className="h-px flex-1 bg-line" />
                </div>
            </Reveal>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {content.certifications.map((c, i) => (
                    <Reveal key={c.title} delay={i * 0.05}>
                        <div className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-4">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-orange">
                                <Award size={20} />
                            </span>
                            <div className="min-w-0">
                                <div className="font-bold">{c.title}</div>
                                <div className="text-sm text-muted">{c.issuer}</div>
                            </div>
                            <span className="ml-auto font-mono text-xs font-bold text-muted">{c.date}</span>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
