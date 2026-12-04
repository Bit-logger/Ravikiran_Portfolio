import { content } from "@/data/content";
import { Reveal, SectionLabel, SectionTitle } from "./shared";

export function Toolkit() {
    const groups = Object.entries(content.skills);
    const all = groups.flatMap(([, v]) => v);

    return (
        <section id="toolkit" className="border-y border-line bg-paper py-24 md:py-32">
            <div className="mx-auto max-w-6xl px-5">
                <Reveal>
                    <SectionLabel>06 / TOOLKIT</SectionLabel>
                    <SectionTitle ghost="WHAT I BUILD" solid="WITH." />
                </Reveal>
            </div>

            <div className="mt-12 overflow-hidden border-y border-ink bg-ink py-4 text-white" aria-hidden>
                <div className="marquee flex w-max gap-6 whitespace-nowrap">
                    {[...all, ...all].map((s, i) => (
                        <span key={i} className="display flex items-center gap-6 text-3xl">
                            {s}
                            <span className="text-orange">✦</span>
                        </span>
                    ))}
                </div>
            </div>

            <div className="mx-auto mt-12 grid max-w-6xl gap-px overflow-hidden px-5 sm:grid-cols-2 lg:grid-cols-3">
                {groups.map(([g, items], i) => (
                    <Reveal key={g} delay={(i % 3) * 0.08} className="h-full">
                        <div className="h-full rounded-3xl border border-line bg-bg p-6">
                            <div className="font-mono text-[11px] font-bold tracking-widest text-orange-deep">{g}</div>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {items.map((s) => (
                                    <li key={s} className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm font-semibold transition hover:border-ink hover:bg-ink hover:text-white">
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
