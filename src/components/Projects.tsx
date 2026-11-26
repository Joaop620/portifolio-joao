"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/data/profile";
import SystemGraph from "./SystemGraph";
import { ago, useRepos } from "@/github";
import { Corners, Scramble } from "./ui";

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const techs = new Set(projects.flatMap((p) => p.stack)).size;
  const repos = useRepos();

  return (
    <section id="projetos" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] text-muted">
              <span className="text-dim">01</span> Sistemas
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
              <Scramble text="Mapa de projetos" />
            </h2>
          </div>
          <p className="font-mono text-[11px] text-muted tabular-nums">
            {projects.length} nós · {techs} tecnologias · {projects.reduce((a, p) => a + p.stack.length, 0)} ligações
          </p>
        </div>

        <div className="grid gap-px border border-line bg-line lg:grid-cols-[1.25fr_1fr]">
          {/* Grafo */}
          <div className="relative min-h-[440px] bg-bg sm:min-h-[580px]">
            <Corners className="m-3" />
            <p className="absolute top-4 left-5 font-mono text-[10px] text-dim">FIG. 01 · PROJETO ↔ TECNOLOGIA · ARRASTE OS NÓS</p>
            <div className="absolute inset-0 pt-8">
              <SystemGraph active={active} onActive={setActive} />
            </div>
          </div>

          {/* Lista */}
          <ul className="bg-bg" onMouseLeave={() => setActive(null)}>
            {projects.map((p, i) => {
              const on = active === i;
              const live = repos?.get(p.repo.toLowerCase());
              const fresh = live && Date.now() - new Date(live.pushed_at).getTime() < 14 * 86400000;
              return (
                <li key={p.repo} className="border-b border-line last:border-b-0">
                  <a
                    href={p.live ?? p.repo}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="block px-5 py-4"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className={`font-mono text-[11px] tabular-nums ${on ? "text-signal" : "text-dim"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={`flex-1 font-medium tracking-tight transition-colors ${active !== null && !on ? "text-muted" : "text-fg"}`}>
                        {p.title}
                      </span>
                      {fresh && <span className="font-mono text-[10px] text-signal uppercase">ativo</span>}
                      <span className="font-mono text-[11px] text-dim">{p.year}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                          className="overflow-hidden pl-9"
                        >
                          <p className="pt-2 text-sm leading-relaxed text-muted">{p.description}</p>
                          <p className="pt-2 font-mono text-[10px] text-dim uppercase">
                            {p.type} · {p.stack.join(" / ")}
                            {live && <> · push {ago(live.pushed_at)}</>} · <span className="text-signal">abrir ↗</span>
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
