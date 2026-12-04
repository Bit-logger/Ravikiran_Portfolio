import { content } from "@/data/content";
import { Reveal, SectionLabel, SectionTitle } from "./shared";

export function About() {
    const p = content.personal;
    return (
        <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
            <Reveal>
                <SectionLabel>01 / ABOUT.TXT</SectionLabel>
                <SectionTitle ghost="WHO IS" solid={`${p.firstName}?`} />
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <Reveal delay={0.1}>
                    <p className="text-2xl font-semibold leading-snug md:text-3xl">{p.aboutLead}</p>
                    {p.aboutBody.map((t) => (
                        <p key={t} className="mt-5 text-lg leading-relaxed text-muted">
                            {t}
                        </p>
                    ))}
                </Reveal>

                <Reveal delay={0.2}>
                    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
                        {p.facts.map((f) => (
                            <div key={f.label} className="bg-paper p-6 transition hover:bg-ink hover:text-white">
                                <div className="display text-3xl md:text-4xl">{f.value}</div>
                                <div className="mt-2 font-mono text-[11px] font-bold tracking-[0.15em] text-orange-deep">{f.label.toUpperCase()}</div>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
