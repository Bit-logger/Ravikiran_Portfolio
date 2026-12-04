import { content } from "@/data/content";

export function Footer() {
    return (
        <footer className="overflow-hidden bg-night text-white">
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-6 font-mono text-[11px] text-white/70 md:flex-row">
                    <span>
                        <span className="font-bold text-white">{content.personal.name.toUpperCase()}</span> · {content.personal.role} · Hyderabad, India
                    </span>
                    <span>© {new Date().getFullYear()} · built &amp; shipped by Ravi</span>
                </div>
            </div>
            <div className="display select-none whitespace-nowrap text-center text-[19vw] leading-[0.8] text-white/[0.04]" aria-hidden>
                RAVIKIRAN
            </div>
        </footer>
    );
}
