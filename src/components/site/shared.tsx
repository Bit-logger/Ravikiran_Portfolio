"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

export function SectionLabel({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
    return (
        <div className="flex items-center gap-3">
            <span className={`h-px w-14 ${dark ? "bg-white/40" : "bg-ink/40"}`} />
            <span className={`font-mono text-[11px] font-bold tracking-[0.2em] ${dark ? "text-white/70" : "text-ink/70"}`}>
                {children}
            </span>
        </div>
    );
}

/** Big two-tone section title: first part outlined/ghost, second part solid orange. */
export function SectionTitle({ ghost, solid, dark = false }: { ghost: string; solid: string; dark?: boolean }) {
    return (
        <h2 className="display mt-6 text-[clamp(3.2rem,10vw,8.5rem)]">
            <span className={dark ? "text-white" : "text-ink"}>{ghost}</span>
            <br />
            <span className="text-orange">{solid}</span>
        </h2>
    );
}

export function Chip({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
    return (
        <span
            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                dark ? "border-white/15 bg-white/5 text-white/80" : "border-line bg-paper text-ink-2"
            }`}
        >
            {children}
        </span>
    );
}
