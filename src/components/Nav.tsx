"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile, projects } from "@/data/profile";
import LocalTime from "./LocalTime";

const sections = [
  { id: "projetos", label: "Projetos", color: "#ff5a1f" },
  { id: "atividade", label: "Atividade", color: "#b6f04a" },
  { id: "sobre", label: "Sobre", color: "#4d8dff" },
  { id: "console", label: "Console", color: "#2fe0b5" },
];

type Cmd = { label: string; group: string; run: () => void };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [current, setCurrent] = useState<string | null>(null);

  // Seção visível no momento
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setCurrent(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  const cmds: Cmd[] = useMemo(
    () => [
      ...sections.map((s, i) => ({ label: s.label, group: `Seção · ${i + 1}`, run: () => go(s.id) })),
      ...projects.map((p) => ({ label: p.title, group: "Projeto", run: () => window.open(p.repo, "_blank") })),
      { label: "GitHub", group: "Link", run: () => window.open(profile.links.github, "_blank") },
      { label: "Código-fonte deste site", group: "Link", run: () => window.open(profile.links.source, "_blank") },
    ],
    [],
  );

  const filtered = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
      // Atalhos: 1-4 seções, 0 topo, / console (ignorados enquanto se digita)
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || el.closest("input, textarea, [contenteditable]")) return;
      if (/^[1-4]$/.test(e.key)) go(sections[Number(e.key) - 1].id);
      if (e.key === "0") window.scrollTo({ top: 0, behavior: "smooth" });
      if (e.key === "/") {
        e.preventDefault();
        go("console");
        setTimeout(() => document.getElementById("tty")?.focus({ preventScroll: true }), 700);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => setActive(0), [q, open]);

  const select = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    setQ("");
    setTimeout(c.run, 30);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <a href="#" className="text-sm font-medium tracking-tight">
            {profile.short}
          </a>
          <ul className="hidden items-center gap-7 md:flex">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={current === s.id ? "location" : undefined}
                  className={`text-sm transition-colors hover:text-fg ${current === s.id ? "text-fg" : "text-muted"}`}
                >
                  <span className="mr-1.5 font-mono text-[11px]" style={{ color: current === s.id ? s.color : undefined }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-xs text-muted sm:inline">
              JPR <LocalTime />
            </span>
            <button
              onClick={() => setOpen(true)}
              className="flex h-8 items-center gap-2 rounded-md border border-line px-2.5 font-mono text-xs text-muted transition-colors hover:border-muted hover:text-fg"
              aria-label="Abrir busca"
            >
              <kbd>⌘K</kbd>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 px-4 pt-[16vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-label="Busca"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-lg border border-line bg-surface"
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <span className="font-mono text-xs text-dim">&gt;</span>
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                    if (e.key === "Enter") select(filtered[active]);
                  }}
                  placeholder="Buscar seção, projeto ou link"
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-dim"
                />
                <kbd className="font-mono text-[11px] text-dim">ESC</kbd>
              </div>
              <ul className="max-h-80 overflow-y-auto py-1.5" data-lenis-prevent>
                {filtered.length === 0 && <li className="px-4 py-6 text-sm text-muted">Nenhum resultado.</li>}
                {filtered.map((c, i) => (
                  <li key={c.group + c.label}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => select(c)}
                      className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm ${i === active ? "bg-white/[0.06] text-fg" : "text-muted"}`}
                    >
                      {c.label}
                      <span className="font-mono text-[11px] text-dim">{c.group}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
