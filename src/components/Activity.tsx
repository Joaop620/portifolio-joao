"use client";

import { useEffect, useState } from "react";
import { profile, projects } from "@/data/profile";
import { ago, fetchActivity, type Commit } from "@/github";
import Reveal from "./Reveal";

const WEEKS = 12;
const SHOWN = 6;
type State = { status: "loading" } | { status: "error" } | { status: "ok"; commits: Commit[] };

/** Nome amigável do repositório: título do projeto quando existe. */
function repoName(repo: string) {
  if (repo === "portifolio-joao") return "Este portfólio";
  return projects.find((p) => p.repo.toLowerCase().endsWith(`/${repo.toLowerCase()}`))?.title ?? repo;
}

export default function Activity() {
  const [s, set] = useState<State>({ status: "loading" });

  useEffect(() => {
    fetchActivity(WEEKS)
      .then((r) => set(r.total ? { status: "ok", commits: r.commits } : { status: "error" }))
      .catch(() => set({ status: "error" }));
  }, []);

  // Resumo em uma frase, a partir dos commits
  const summary = (() => {
    if (s.status !== "ok") return null;
    const byRepo = new Map<string, number>();
    s.commits.forEach((c) => byRepo.set(c.repo, (byRepo.get(c.repo) ?? 0) + 1));
    const top = [...byRepo.entries()].sort((a, b) => b[1] - a[1])[0];
    return { total: s.commits.length, repos: byRepo.size, top: top ? repoName(top[0]) : "", last: s.commits[0] };
  })();

  return (
    <section id="atividade" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-32">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">Atividade</h2>
              <p className="mt-8 max-w-md text-xl leading-snug sm:text-2xl">
                {s.status === "ok" && summary ? (
                  <>
                    {summary.total} commits nas últimas {WEEKS} semanas, em {summary.repos} {summary.repos === 1 ? "projeto" : "projetos"}.{" "}
                    <span className="text-muted">
                      O mais recente foi {ago(summary.last.date)},{" "}
                      {summary.last.repo === "portifolio-joao" ? "neste portfólio" : `em ${repoName(summary.last.repo)}`}.
                    </span>
                  </>
                ) : s.status === "error" ? (
                  <span className="text-muted">O que publiquei recentemente no GitHub.</span>
                ) : (
                  <span className="inline-block h-6 w-64 animate-pulse bg-line align-middle" />
                )}
              </p>
              <p className="mt-6 max-w-sm text-sm text-dim">Lido direto do GitHub quando você abre a página.</p>
            </div>

            <div className="min-w-0 lg:pt-3">
              {s.status === "loading" && (
                <ul className="border-t border-line">
                  {Array.from({ length: SHOWN }).map((_, i) => (
                    <li key={i} className="flex gap-4 border-b border-line py-4">
                      <span className="h-3 flex-1 animate-pulse bg-line" />
                      <span className="h-3 w-16 animate-pulse bg-line" />
                    </li>
                  ))}
                </ul>
              )}
              {s.status === "error" && (
                <p className="border-t border-line py-6 text-sm leading-relaxed text-muted">
                  Não deu para consultar o GitHub agora (o limite é de 60 consultas por hora).{" "}
                  <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-fg underline decoration-line underline-offset-4">
                    Ver no GitHub
                  </a>
                </p>
              )}
              {s.status === "ok" && (
                <ul className="border-t border-line">
                  {s.commits.slice(0, SHOWN).map((c) => (
                    <li key={c.sha} className="border-b border-line">
                      <a
                        href={`https://github.com/${profile.handle}/${c.repo}/commit/${c.sha}`}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-4"
                      >
                        <span className="truncate transition-colors group-hover:text-signal">{c.message}</span>
                        <span className="text-sm text-dim">{ago(c.date)}</span>
                        <span className="col-span-2 text-sm text-dim">{repoName(c.repo)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
