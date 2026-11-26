"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { profile, projects } from "@/data/profile";

const sections = [
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "stack", label: "Stack" },
  { id: "contato", label: "Contato" },
];

type Cmd = { label: string; hint: string; run: () => void };

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const cmds: Cmd[] = useMemo(
    () => [
      ...sections.map((s) => ({ label: `Ir para ${s.label}`, hint: "seção", run: () => go(s.id) })),
      ...projects.map((p) => ({ label: p.title, hint: "projeto", run: () => window.open(p.repo, "_blank") })),
      { label: "Abrir GitHub", hint: "link", run: () => window.open(profile.links.github, "_blank") },
      { label: "Voltar ao topo", hint: "ação", run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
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
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setActive(0);
  }, [q, open]);

  const select = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    setQ("");
    setTimeout(c.run, 50);
  };

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-accent to-accent-2" />
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav className="flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-line bg-bg/60 py-2 pr-2 pl-5 backdrop-blur-xl">
          <a href="#" className="font-mono text-sm font-medium tracking-tight">
            joão<span className="text-accent">.</span>dev
          </a>
          <ul className="hidden items-center gap-1 sm:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="rounded-full px-3 py-1.5 text-sm text-muted transition hover:bg-white/5 hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1.5 text-sm text-muted transition hover:text-fg"
            aria-label="Abrir paleta de comandos"
          >
            <span className="hidden sm:inline">Buscar</span>
            <kbd className="font-mono text-xs">⌘K</kbd>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-label="Paleta de comandos"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/60"
            >
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                  if (e.key === "Enter") select(filtered[active]);
                }}
                placeholder="Digite um comando ou busque…"
                className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted"
              />
              <ul className="max-h-80 overflow-y-auto p-2" data-lenis-prevent>
                {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nada encontrado.</li>}
                {filtered.map((c, i) => (
                  <li key={c.label}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => select(c)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${i === active ? "bg-white/8 text-fg" : "text-muted"}`}
                    >
                      {c.label}
                      <span className="font-mono text-xs opacity-60">{c.hint}</span>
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
