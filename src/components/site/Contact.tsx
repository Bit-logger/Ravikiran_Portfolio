"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Github, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import { content } from "@/data/content";
import { Reveal, SectionLabel } from "./shared";

export function Contact() {
    const p = content.personal;
    const [copied, setCopied] = useState(false);

    const cards = [
        { label: "EMAIL", value: p.email, href: `mailto:${p.email}`, icon: Mail },
        { label: "PHONE", value: p.phone, href: p.phoneHref, icon: Phone },
        { label: "GITHUB", value: "Bit-logger", href: content.socials.github, icon: Github },
        { label: "LINKEDIN", value: "ravikiran-edaboina", href: content.socials.linkedin, icon: Linkedin },
        { label: "X / TWITTER", value: "@sos_ethan", href: content.socials.twitter, icon: Twitter },
        { label: "INSTAGRAM", value: "@iyk_kiran", href: content.socials.instagram, icon: Instagram },
    ];

    return (
        <section id="contact" className="relative overflow-hidden bg-night text-white">
            <div className="grid-bg absolute inset-0 opacity-50" />
            <div className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-orange/20 blur-[140px]" />
            <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
                <Reveal>
                    <SectionLabel dark>09 / SAY HELLO</SectionLabel>
                    <h2 className="display mt-6 text-[clamp(3.4rem,11vw,9.5rem)]">
                        LET&apos;S BUILD
                        <br />
                        <span className="text-orange">SOMETHING.</span>
                    </h2>
                    <p className="mt-6 max-w-lg text-lg text-white/75">
                        Hiring for an AI or Forward Deployed role, or have a product that needs to work in the real world? I reply fast.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <a href={`mailto:${p.email}`} className="group inline-flex items-center gap-3 rounded-full bg-orange px-6 py-4 text-sm font-bold tracking-wider hover:brightness-110">
                            EMAIL ME <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
                        </a>
                        <button
                            onClick={async () => {
                                try {
                                    await navigator.clipboard.writeText(p.email);
                                    setCopied(true);
                                    setTimeout(() => setCopied(false), 1800);
                                } catch {
                                    /* clipboard blocked: ignore */
                                }
                            }}
                            className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 font-mono text-sm hover:bg-white/10"
                        >
                            {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />} {copied ? "Copied!" : p.email}
                        </button>
                        <a href={p.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-bold tracking-wider hover:bg-white hover:text-ink">
                            RESUME <Download size={16} />
                        </a>
                    </div>
                </Reveal>

                <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map(({ label, value, href, icon: Icon }, i) => (
                        <Reveal key={label} delay={i * 0.05}>
                            <a
                                href={href}
                                target={href.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-orange/60 hover:bg-white/[0.06]"
                            >
                                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-orange">
                                    <Icon size={20} />
                                </span>
                                <span className="min-w-0">
                                    <span className="block font-mono text-[10px] font-bold tracking-widest text-white/70">{label}</span>
                                    <span className="block truncate font-semibold">{value}</span>
                                </span>
                                <ArrowUpRight size={16} className="ml-auto shrink-0 text-white/70 transition group-hover:rotate-45 group-hover:text-orange" />
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
