"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, type Project } from "@/data/profile";
import { BASE } from "@/lib";
import { ago, useRepos, type Repo } from "@/github";
import SystemGraph from "./SystemGraph";
import Reveal from "./Reveal";
import { Corners, Scramble } from "./ui";

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Showcase({ p, i, live, big }: { p: Project; i: number; live?: Repo; big?: boolean }) {
  const fresh = live && Date.now() - new Date(live.pushed_at).getTime() < 14 * 86400000;
  return (
    <article
      style={{ ["--c" as string]: p.color }}
      className="group relative flex h-full flex-col border border-line bg-surface/40 transition-colors duration-300 hover:border-[color:var(--c)]/60"
    >
      {/* Janela do navegador com a captura real do site */}
      <a href={p.live ?? p.repo} target="_blank" rel="noreferrer" className="block" aria-label={`Abrir ${p.title}`}>
        <div className="flex items-center gap-3 border-b border-line px-3 py-2">
          <span className="flex gap-1">
            <span className="size-2 rounded-full bg-[color:var(--c)]" />
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
          </span>
          <span className="flex-1 truncate rounded-sm bg-bg/80 px-2 py-0.5 font-mono text-[10px] text-muted">
            {p.live ? host(p.live) : host(p.repo)}
          </span>
          {p.live && (
            <span className="flex items-center gap-1.5 font-mono text-[9px] text-lime uppercase">
              <span className="size-1.5 rounded-full bg-lime" /> no ar
            </span>
          )}
        </div>
        <div className={`relative overflow-hidden bg-bg ${big ? "aspect-[16/10]" : "aspect-[16/11]"}`}>
          {p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`${BASE}${p.image}`}
              alt={`Captura do site ${p.title}`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover [object-position:50%_0%] transition-[object-position] duration-[5000ms] ease-in-out group-hover:[object-position:50%_100%]"
            />
          )}
          <span className="pointer-events-none absolute right-3 bottom-3 bg-bg/85 px-2 py-1 font-mono text-[9px] text-muted uppercase opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
            rolando a página ↓
          </span>
        </div>
      </a>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] text-[color:var(--c)]">{String(i + 1).padStart(2, "0")}</span>
          <h3 className={`flex-1 font-medium tracking-tight ${big ? "text-2xl sm:text-3xl" : "text-xl"}`}>{p.title}</h3>
          {fresh && <span className="border border-lime/30 px-1.5 py-0.5 font-mono text-[9px] text-lime uppercase">ativo</span>}
        </div>
        <p className="mt-1 font-mono text-[10px] text-dim uppercase">
          {p.type} · {p.year}
          {live && <> · push {ago(live.pushed_at)}</>}
        </p>
        <p className={`mt-4 leading-relaxed text-muted ${big ? "" : "text-sm"}`}>{p.description}</p>
        {p.highlights && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {p.highlights.map((h) => (
              <li key={h} className="border border-[color:var(--c)]/30 bg-[color:var(--c)]/[0.06] px-2 py-0.5 text-[11px] text-fg/80">
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="font-mono text-[10px] text-dim">{p.stack.join(" / ")}</p>
          <div className="flex shrink-0 gap-4 font-mono text-[11px]">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="text-[color:var(--c)] hover:underline">
                site ↗
              </a>
            )}
            <a href={p.repo} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
              código ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const techs = new Set(projects.flatMap((p) => p.stack)).size;
  const repos = useRepos();
  const withImage = projects.filter((p) => p.image);
  const others = projects.filter((p) => !p.image);
  const liveOf = (p: Project) => repos?.get(p.repo.toLowerCase());

  return (
    <section id="projetos" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] text-muted">
              <span className="bg-signal px-1.5 py-0.5 text-bg">01</span> Projetos
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
              <Scramble text="Sites no ar" />
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] leading-relaxed text-muted">
            {projects.filter((p) => p.live).length} sites publicados, {projects.length} repositórios.
            <span className="hidden md:inline"> Passe o mouse sobre uma captura para rolar a página.</span>
          </p>
        </div>

        {/* Vitrine */}
        <div className="grid gap-4 lg:grid-cols-12">
          {withImage.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className={i < 2 ? "lg:col-span-6" : "lg:col-span-4"}>
              <Showcase p={p} i={i} live={liveOf(p)} big={i < 2} />
            </Reveal>
          ))}
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="flex h-full flex-col border border-line">
              <p className="border-b border-line px-5 py-3 font-mono text-[10px] text-dim uppercase">Outros repositórios</p>
              <ul className="flex flex-1 flex-col">
                {others.map((p, j) => (
                  <li key={p.slug} className="flex flex-1 border-b border-line last:border-b-0">
                    <a href={p.live ?? p.repo} target="_blank" rel="noreferrer" className="group grid w-full content-center gap-1 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:grid-cols-[2.5rem_12rem_1fr_auto] sm:items-baseline sm:gap-4">
                      <span className="font-mono text-[11px]" style={{ color: p.color }}>
                        {String(withImage.length + j + 1).padStart(2, "0")}
                      </span>
                      <span className="font-medium tracking-tight group-hover:underline">{p.title}</span>
                      <span className="text-sm text-muted">{p.description}</span>
                      <span className="font-mono text-[10px] text-dim">{p.stack.join(" / ")}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Grafo */}
        <div className="mt-20 mb-6 flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">Mapa de tecnologias</h3>
          <p className="font-mono text-[11px] text-muted tabular-nums">
            {projects.length} projetos · {techs} tecnologias · {projects.reduce((a, p) => a + p.stack.length, 0)} ligações
          </p>
        </div>
        <div className="grid gap-px border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
          <div className="relative min-h-[440px] bg-bg sm:min-h-[540px]">
            <Corners className="m-3" />
            <p className="absolute top-4 left-5 font-mono text-[10px] text-dim">FIG. 01 · PROJETO ↔ TECNOLOGIA · ARRASTE OS NÓS</p>
            <div className="absolute inset-0 pt-8">
              <SystemGraph active={active} onActive={setActive} />
            </div>
          </div>
          <ul className="bg-bg" onMouseLeave={() => setActive(null)}>
            {projects.map((p, i) => {
              const on = active === i;
              return (
                <li key={p.slug} className="border-b border-line last:border-b-0">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => window.open(p.live ?? p.repo, "_blank")}
                    className="flex w-full items-center gap-4 px-5 py-3 text-left"
                  >
                    <span className="size-2 shrink-0 transition-transform" style={{ background: p.color, transform: on ? "scale(1.6)" : undefined }} />
                    <span className={`flex-1 text-sm tracking-tight transition-colors ${active !== null && !on ? "text-muted" : "text-fg"}`}>{p.title}</span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="font-mono text-[10px] text-muted"
                        >
                          {p.stack.join(" / ")}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
