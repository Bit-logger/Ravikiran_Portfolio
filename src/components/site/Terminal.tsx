"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/data/content";
import { Reveal, SectionLabel } from "./shared";

type Line = { kind: "cmd" | "out" | "err"; text: string };

const PROMPT = "ravi@portfolio:~$";
const SHORTCUTS = ["whoami", "projects", "experience", "skills", "education", "contact", "resume", "sudo hire"];

function run(raw: string): Line[] | "clear" {
    const cmd = raw.trim().toLowerCase();
    const out = (...t: string[]): Line[] => t.map((text) => ({ kind: "out", text }));
    const p = content.personal;

    switch (cmd) {
        case "":
            return [];
        case "help":
            return out("Available commands:", ...[...SHORTCUTS, "ls", "cat about.txt", "github", "linkedin", "date", "clear"].map((c) => `  ${c}`));
        case "whoami":
            return out(`> ${p.name}`, `> ${p.role}`, `> ${p.location}`, "> Focus: AI products end to end: vision models, LLM apps, client deployments");
        case "ls":
        case "ls projects":
        case "ls projects/":
        case "projects":
            return out(...content.projects.map((pr) => `> ${pr.index}. ${pr.slug}/  [${pr.kind.toLowerCase()}]`), "  tip: scroll up to #work for case studies");
        case "experience":
            return out(...content.experience.flatMap((e) => [`> ${e.role} @ ${e.company} (${e.dates})`]));
        case "skills":
            return out(...Object.entries(content.skills).map(([k, v]) => `> ${k.padEnd(13)} ${v.slice(0, 6).join(", ")}${v.length > 6 ? " …" : ""}`));
        case "education":
            return out(
                "> B.Tech CSE (Cyber Security) · Sree Dattha Group of Institutions · 7.3 CGPA · 2023–2027",
                "> Intermediate (MPC) · TSMS Junior College · 76.9% · 2021–2023",
                "> SSC · TMRS Chandrayangutta Boys-1 · 10.0 GPA · 2021",
            );
        case "cat about.txt":
            return out(p.aboutLead, ...p.aboutBody);
        case "contact":
            return out(`> email:    ${p.email}`, `> phone:    ${p.phone}`, `> github:   ${content.socials.github}`, `> linkedin: ${content.socials.linkedin}`);
        case "resume":
        case "cat resume.pdf":
            if (typeof window !== "undefined") window.open(p.resume, "_blank");
            return out("> Opening resume.pdf in a new tab…");
        case "github":
            if (typeof window !== "undefined") window.open(content.socials.github, "_blank");
            return out("> Opening GitHub…");
        case "linkedin":
            if (typeof window !== "undefined") window.open(content.socials.linkedin, "_blank");
            return out("> Opening LinkedIn…");
        case "date":
            return out(`> ${new Date().toString()}`);
        case "sudo hire":
        case "sudo hire ravi":
            return out(
                "[sudo] password for recruiter: ********",
                "> Access granted ✔",
                "> Candidate: Ravikiran Edaboina, Forward Deployed Engineer × AI",
                `> Next step: email ${p.email} or call ${p.phone}`,
            );
        case "sudo":
            return [{ kind: "err", text: "usage: sudo hire" }];
        case "clear":
            return "clear";
        default:
            return [{ kind: "err", text: `command not found: ${raw.trim()}. Type 'help' to see commands.` }];
    }
}

export function Terminal() {
    const [lines, setLines] = useState<Line[]>(() => [
        { kind: "cmd", text: "whoami" },
        ...(run("whoami") as Line[]),
        { kind: "cmd", text: "ls projects/" },
        ...(run("ls projects/") as Line[]).slice(0, 5),
    ]);
    const [input, setInput] = useState("");
    const [history, setHistory] = useState<string[]>([]);
    const [hIdx, setHIdx] = useState(-1);
    const bodyRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const mounted = useRef(false);

    useEffect(() => {
        if (!mounted.current) {
            mounted.current = true;
            return;
        }
        bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
    }, [lines]);

    const exec = (raw: string) => {
        const res = run(raw);
        if (raw.trim()) setHistory((h) => [raw, ...h]);
        setHIdx(-1);
        if (res === "clear") return setLines([]);
        setLines((l) => [...l, { kind: "cmd", text: raw }, ...res]);
    };

    return (
        <section id="terminal" className="bg-[linear-gradient(180deg,var(--bg),#dfe9f5)] py-24 md:py-32">
            <div className="mx-auto max-w-5xl px-5">
                <Reveal>
                    <SectionLabel>08 / RAVI-OS SHELL</SectionLabel>
                    <h2 className="display mt-6 text-[clamp(2.6rem,7vw,6rem)]">
                        <span className="text-ink">TALK TO MY</span> <span className="text-orange">TERMINAL.</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="mt-10 overflow-hidden rounded-3xl border border-black/10 bg-night shadow-[0_40px_100px_rgba(15,30,60,0.35)]">
                        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
                            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                            <span className="ml-3 font-mono text-xs text-white/70">ravi@portfolio: ~ (RaviOS Shell)</span>
                        </div>

                        <div className="px-5 pt-4 font-mono text-[13px] text-white/75">
                            Welcome to <span className="text-orange">RaviOS CLI</span>. Type a command or tap a shortcut below.
                            <div className="mt-3 flex flex-wrap gap-2">
                                {SHORTCUTS.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => {
                                            exec(s);
                                            inputRef.current?.focus({ preventScroll: true });
                                        }}
                                        className="rounded-full border border-sky-400/30 bg-sky-400/5 px-3 py-1 text-[12px] text-sky-300 transition hover:bg-sky-400/15"
                                    >
                                        $ {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div
                            ref={bodyRef}
                            className="h-[340px] overflow-y-auto px-5 py-4 font-mono text-[13px] leading-relaxed"
                            onClick={() => inputRef.current?.focus({ preventScroll: true })}
                            role="log"
                            aria-live="polite"
                        >
                            {lines.map((l, i) =>
                                l.kind === "cmd" ? (
                                    <div key={i} className="mt-3 first:mt-0">
                                        <span className="font-bold text-orange">{PROMPT}</span> <span className="text-white">{l.text}</span>
                                    </div>
                                ) : (
                                    <div key={i} className={`whitespace-pre-wrap ${l.kind === "err" ? "text-red-400" : "text-white/75"}`}>
                                        {l.text}
                                    </div>
                                ),
                            )}
                        </div>

                        <form
                            className="m-4 mt-0 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-[13px]"
                            onSubmit={(e) => {
                                e.preventDefault();
                                exec(input);
                                setInput("");
                            }}
                        >
                            <span className="shrink-0 font-bold text-orange">{PROMPT}</span>
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "ArrowUp" && history.length) {
                                        e.preventDefault();
                                        const n = Math.min(hIdx + 1, history.length - 1);
                                        setHIdx(n);
                                        setInput(history[n]);
                                    } else if (e.key === "ArrowDown") {
                                        e.preventDefault();
                                        const n = hIdx - 1;
                                        setHIdx(n);
                                        setInput(n >= 0 ? history[n] : "");
                                    }
                                }}
                                placeholder="type 'help'…"
                                aria-label="Terminal command"
                                autoComplete="off"
                                spellCheck={false}
                                className="min-w-0 flex-1 bg-transparent text-white placeholder:text-white/30 focus:outline-none"
                            />
                            <button type="submit" className="grid h-7 w-7 place-items-center rounded-full bg-orange text-xs font-bold text-white" aria-label="Run">
                                ↵
                            </button>
                        </form>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
