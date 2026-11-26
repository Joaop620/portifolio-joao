"use client";

import { useEffect, useMemo, useState } from "react";
import { profile, projects } from "@/data/profile";
import { ago, fetchActivity, type Commit } from "@/github";
import Reveal from "./Reveal";
import { Scramble } from "./ui";

const WEEKS = 18;
type State = { status: "loading" } | { status: "error"; msg: string } | { status: "ok"; commits: Commit[]; perDay: Map<string, number> };

const repoColor = (repo: string) =>
  projects.find((p) => p.repo.toLowerCase().endsWith(`/${repo.toLowerCase()}`))?.color ?? "#8b91a3";

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

export default function Activity() {
  const [s, set] = useState<State>({ status: "loading" });
  const [hover, setHover] = useState<{ day: string; n: number } | null>(null);

  useEffect(() => {
    fetchActivity()
      .then((r) => set(r.total ? { status: "ok", commits: r.commits, perDay: r.perDay } : { status: "error", msg: "sem eventos públicos recentes" }))
      .catch((e) => set({ status: "error", msg: (e as Error).message }));
  }, []);

  // Grade: colunas = semanas (domingo a sábado), última coluna = semana atual
  const grid = useMemo(() => {
    const today = new Date();
    const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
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

  const cell = (n: number, future: boolean) => {
    if (future) return "transparent";
    if (!n) return "#141824";
    const k = n / max;
    return k > 0.66 ? "#b6f04a" : k > 0.33 ? "#2fe0b5" : "rgba(47,224,181,0.38)";
  };

  return (
    <section id="atividade" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 font-mono text-[11px] text-muted">
              <span className="bg-lime px-1.5 py-0.5 text-bg">02</span> Atividade
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
              <Scramble text="Commits ao vivo" />
            </h2>
          </div>
          <p className="font-mono text-[11px] text-muted">
            <span className={s.status === "ok" ? "text-lime" : s.status === "error" ? "text-dim" : "animate-pulse text-muted"}>●</span>{" "}
            {s.status === "loading" && `GET api.github.com/users/${profile.handle}/events`}
            {s.status === "ok" && "fonte: API pública do GitHub · atualizado agora"}
            {s.status === "error" && `API indisponível (${s.msg})`}
          </p>
        </div>

        <Reveal>
          <div className="grid gap-px border border-line bg-line lg:grid-cols-[1fr_1.15fr]">
            {/* Mapa de calor */}
            <div className="bg-bg p-5 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[10px] text-dim uppercase">
                <span>Últimas {WEEKS} semanas</span>
                <span className="text-muted normal-case">{hover ? `${hover.day} · ${hover.n} ${hover.n === 1 ? "evento" : "eventos"}` : ""}</span>
              </div>
              <div className="mt-4">
                <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }} onMouseLeave={() => setHover(null)}>
                  {grid.map((col, i) => (
                    <div key={i} className="grid gap-[3px]">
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
              <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[9px] text-dim uppercase">
                menos
                {["#141824", "rgba(47,224,181,0.38)", "#2fe0b5", "#b6f04a"].map((c) => (
                  <span key={c} className="size-2.5" style={{ background: c }} />
                ))}
                mais
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                {[
                  ["Eventos", s.status === "ok" ? total : "--"],
                  ["Dias ativos", s.status === "ok" ? active : "--"],
                  ["Maior sequência", s.status === "ok" ? `${best}d` : "--"],
                  ["Mais ativo", topRepo],
                ].map(([k, v]) => (
                  <div key={k as string} className="bg-bg px-3 py-2.5">
                    <dt className="font-mono text-[9px] text-dim uppercase">{k}</dt>
                    <dd className="mt-1 truncate font-mono text-xs tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Feed */}
            <div className="min-w-0 bg-bg">
              <p className="border-b border-line px-5 py-3 font-mono text-[10px] text-dim uppercase">git log --all --oneline</p>
              {s.status === "loading" && (
                <ul>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <li key={i} className="flex gap-4 border-b border-line px-5 py-3.5 last:border-b-0">
                      <span className="h-3 w-14 animate-pulse bg-line" />
                      <span className="h-3 flex-1 animate-pulse bg-line" />
                    </li>
                  ))}
                </ul>
              )}
              {s.status === "error" && (
                <p className="px-5 py-6 text-sm leading-relaxed text-muted">
                  Não foi possível consultar o GitHub agora (limite de 60 requisições por hora por IP).{" "}
                  <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-fg underline decoration-line underline-offset-4 hover:decoration-signal">
                    Ver atividade no GitHub ↗
                  </a>
                </p>
              )}
              {s.status === "ok" && (
                <ul className="font-mono text-xs">
                  {s.commits.slice(0, 8).map((c) => (
                    <li key={c.sha} className="border-b border-line last:border-b-0">
                      <a
                        href={`https://github.com/${profile.handle}/${c.repo}/commit/${c.sha}`}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-1 px-5 py-3 transition-colors hover:bg-white/[0.02] sm:grid-cols-[4.5rem_9rem_1fr_6rem]"
                      >
                        <span style={{ color: repoColor(c.repo) }}>{c.sha.slice(0, 7)}</span>
                        <span className="flex items-center gap-2 truncate text-muted">
                          <span className="size-1.5 shrink-0" style={{ background: repoColor(c.repo) }} />
                          {c.repo}
                        </span>
                        <span className="col-span-2 truncate text-fg sm:col-span-1">{c.message}</span>
                        <span className="col-span-2 text-dim sm:col-span-1 sm:text-right">{ago(c.date)}</span>
                      </a>
                    </li>
                  ))}
                  {s.commits.length === 0 && <li className="px-5 py-6 text-muted">Nenhum commit público recente.</li>}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
