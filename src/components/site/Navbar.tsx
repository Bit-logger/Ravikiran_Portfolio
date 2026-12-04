"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { content } from "@/data/content";

const links = [
    { id: "top", label: "HOME" },
    { id: "work", label: "WORK" },
    { id: "architecture", label: "SYSTEMS" },
    { id: "journey", label: "JOURNEY" },
    { id: "terminal", label: "TERMINAL" },
    { id: "contact", label: "CONTACT" },
];

export function Navbar() {
    const [active, setActive] = useState("top");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const ids = links.map((l) => l.id);
        const onScroll = () => {
            let current = "top";
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 140) current = id;
            }
            setActive(current);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/40 bg-white/75 py-2 pl-2 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl"
            >
                <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-xs font-bold text-orange">RE</span>
                    <span className="font-mono text-sm font-bold text-ink">
                        ravikiran<span className="text-orange">.dev</span>
                    </span>
                </a>

                <ul className="hidden items-center gap-1 md:flex">
                    {links.map((l) => (
                        <li key={l.id}>
                            <a
                                href={`#${l.id}`}
                                className={`rounded-full px-4 py-2 text-[12px] font-bold tracking-wider transition-colors ${
                                    active === l.id ? "bg-ink text-white" : "text-ink/80 hover:bg-ink/5"
                                }`}
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href={content.personal.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden rounded-full bg-orange px-4 py-2 text-[12px] font-bold tracking-wider text-white transition hover:brightness-110 lg:inline-block"
                >
                    RESUME ↗
                </a>

                <button
                    className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white md:hidden"
                    aria-label={open ? "Close menu" : "Open menu"}
                    onClick={() => setOpen((o) => !o)}
                >
                    {open ? <X size={18} /> : <Menu size={18} />}
                </button>
            </nav>

            {open && (
                <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/40 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
                    {[...links, { id: "resume", label: "RESUME ↗" }].map((l) => (
                        <a
                            key={l.id}
                            href={l.id === "resume" ? content.personal.resume : `#${l.id}`}
                            onClick={() => setOpen(false)}
                            className={`block rounded-2xl px-4 py-3 text-sm font-bold tracking-wider ${
                                active === l.id ? "bg-ink text-white" : "text-ink"
                            }`}
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}
