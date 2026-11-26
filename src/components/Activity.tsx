"use client";

import { useEffect, useMemo, useState } from "react";
import { profile, projects } from "@/data/profile";
import { ago, fetchActivity, localDay, type Commit } from "@/github";
import Reveal from "./Reveal";

const WEEKS = 12;
const SHOWN = 6;
type State = { status: "loading" } | { status: "error"; msg: string } | { status: "ok"; commits: Commit[]; perDay: Map<string, number> };

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export default function Activity() {
  const [s, set] = useState<State>({ status: "loading" });
  const [hover, setHover] = useState<{ day: string; n: number } | null>(null);

  useEffect(() => {
    fetchActivity(WEEKS)
      .then((r) => set(r.total ? { status: "ok", commits: r.commits, perDay: r.perDay } : { status: "error", msg: "sem commits recentes" }))
      .catch((e) => set({ status: "error", msg: (e as Error).message }));
  }, []);

  // Grade: colunas = semanas (domingo a sábado), última coluna = semana atual
  const grid = useMemo(() => {
    // "Hoje" no fuso de Ji-Paraná
    const end = new Date(`${localDay(new Date())}T00:00:00Z`);
    const start = new Date(end);
    start.setUTCDate(end.getUTCDate() - end.getUTCDay() - (WEEKS - 1) * 7);
    const cols: { day: string; future: boolean }[][] = [];
    for (let w = 0; w < WEEKS; w++) {
      const col = [];
      for (let d = 0; d < 7; d++) {
        const dt = new Date(start);
        dt.setUTCDate(start.getUTCDate() + w * 7 + d);
        col.push({ day: dayKey(dt), future: dt > end });
      }
      cols.push(col);
    }
    return cols;
  }, []);

  const perDay = s.status === "ok" ? s.perDay : new Map<string, number>();
  const max = Math.max(1, ...perDay.values());
  const days = grid.flat().filter((c) => !c.future);
  const active = days.filter((c) => perDay.get(c.day)).length;
  const total = days.reduce((a, c) => a + (perDay.get(c.day) ?? 0), 0);
  let streak = 0, best = 0;
  for (const c of days) {
    streak = perDay.get(c.day) ? streak + 1 : 0;
    best = Math.max(best, streak);
  }
  const topRepo = (() => {
    if (s.status !== "ok") return "--";
    const m = new Map<string, number>();
    s.commits.forEach((c) => m.set(c.repo, (m.get(c.repo) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "--";
  })();

  // Escala de uma cor só: do neutro ao laranja
  const LEVELS = ["#1c1b19", "rgba(242,92,38,0.35)", "rgba(242,92,38,0.65)", "#f25c26"];
  const cell = (n: number, future: boolean) => {
    if (future) return "transparent";
    if (!n) return LEVELS[0];
    const k = n / max;
    return k > 0.66 ? LEVELS[3] : k > 0.33 ? LEVELS[2] : LEVELS[1];
  };
  const fmtDay = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "short" });

  return (
    <section id="atividade" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-32">
        <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-2 md:items-end md:gap-6">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">Atividade</h2>
          <p className="max-w-md text-muted md:justify-self-end">
            O que publiquei no GitHub nas últimas semanas, lido direto da API pública quando você abre a página.
          </p>
        </div>

        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="w-fit">
              <div className="flex items-baseline justify-between gap-6 text-sm">
                <span className="text-muted">Últimas {WEEKS} semanas</span>
                <span className="text-dim">
                  {hover ? `${fmtDay(hover.day)}: ${hover.n} ${hover.n === 1 ? "commit" : "commits"}` : ""}
                </span>
              </div>
              <div className="mt-4 grid w-fit gap-1 [--cell:1.4rem] sm:[--cell:1.75rem]" style={{ gridTemplateColumns: `repeat(${WEEKS}, var(--cell))` }} onMouseLeave={() => setHover(null)}>
                {grid.map((col, i) => (
                  <div key={i} className="grid gap-1">
                    {col.map((c) => {
                      const n = perDay.get(c.day) ?? 0;
                      return (
                        <span
                          key={c.day}
                          onMouseEnter={() => !c.future && setHover({ day: c.day, n })}
                          className={`block aspect-square w-full ${s.status === "loading" && !c.future ? "animate-pulse" : ""}`}
                          style={{ background: cell(n, c.future) }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
                {[
                  ["Commits", s.status === "ok" ? total : "–"],
                  ["Dias ativos", s.status === "ok" ? active : "–"],
                  ["Maior sequência", s.status === "ok" ? `${best} ${best === 1 ? "dia" : "dias"}` : "–"],
                  ["Mais ativo", topRepo === "--" ? "–" : topRepo === "portifolio-joao" ? "Este portfólio" : (projects.find((p) => p.repo.toLowerCase().endsWith(`/${topRepo.toLowerCase()}`))?.title ?? topRepo)],
                ].map(([k, v]) => (
                  <div key={k as string} className="min-w-0 pr-4">
                    <dt className="text-xs text-dim">{k}</dt>
                    <dd className="mt-1 text-lg leading-snug tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="min-w-0">
              <p className="border-b border-line pb-3 text-sm text-muted">Commits recentes</p>
              {s.status === "loading" && (
                <ul>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <li key={i} className="flex gap-4 border-b border-line py-4">
                      <span className="h-3 w-24 animate-pulse bg-line" />
                      <span className="h-3 flex-1 animate-pulse bg-line" />
                    </li>
                  ))}
                </ul>
              )}
              {s.status === "error" && (
                <p className="py-6 text-sm leading-relaxed text-muted">
                  Não deu para consultar o GitHub agora (o limite é de 60 consultas por hora).{" "}
                  <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-fg underline decoration-line underline-offset-4">
                    Ver no GitHub
                  </a>
                </p>
              )}
              {s.status === "ok" && (
                <ul>
                  {s.commits.slice(0, SHOWN).map((c) => (
                    <li key={c.sha} className="border-b border-line">
                      <a
                        href={`https://github.com/${profile.handle}/${c.repo}/commit/${c.sha}`}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3.5"
                      >
                        <span className="truncate text-sm transition-colors group-hover:text-signal">{c.message}</span>
                        <span className="text-xs text-dim">{ago(c.date)}</span>
                        <span className="col-span-2 font-mono text-xs text-dim">
                          {c.repo} <span className="text-line">/</span> {c.sha.slice(0, 7)}
                        </span>
                      </a>
                    </li>
                  ))}
                  {s.commits.length === 0 && <li className="py-6 text-sm text-muted">Nenhum commit público recente.</li>}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
