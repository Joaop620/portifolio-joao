"use client";

import { profile, stack, projects, palette } from "@/data/profile";
import Reveal from "./Reveal";
import Console from "./Console";
import { Scramble } from "./ui";

const COMMIT = (process.env.NEXT_PUBLIC_COMMIT ?? "local").slice(0, 7);

function Head({ index, label, title, color }: { index: string; label: string; title: string; color: string }) {
  return (
    <div className="mb-12">
      <p className="flex items-center gap-2 font-mono text-[11px] text-muted">
        <span className="px-1.5 py-0.5 text-bg" style={{ background: color }}>
          {index}
        </span>{" "}
        {label}
      </p>
      <h2 className="mt-4 text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
        <Scramble text={title} />
      </h2>
    </div>
  );
}

export function About() {
  const years = projects.map((p) => Number(p.year));
  const facts = [
    { k: "Formação", v: profile.education, c: palette.sky },
    { k: "Extensão universitária", v: "Sites do Coletivo Respirartes e da Chácara Divina Luz, feitos com a comunidade de Ji-Paraná", c: palette.mint },
    { k: "Clientes", v: "Projetos culturais, agências, turismo e negócios locais, no Brasil e em Portugal", c: palette.sun },
    { k: "Publicado", v: `${projects.filter((p) => p.live).length} sites no ar, ${projects.length} repositórios, de ${Math.min(...years)} a ${Math.max(...years)}`, c: palette.lime },
  ];
  const groupColor = [palette.sky, palette.mint, palette.sun, palette.lime];

  return (
    <section id="sobre" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <Head index="03" label="Sobre" title="Análise + código" color={palette.sky} />
        <div className="lg:pt-10">
          <Reveal>
            <p className="text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
              Sou {profile.name}, analista de sistemas e desenvolvedor web em <span className="text-signal">Ji-Paraná, Rondônia</span>.{" "}
              <span className="text-muted">
                Cuido da <span className="text-sky">análise</span> (requisitos, dados, processos) e da{" "}
                <span className="text-mint">implementação</span>, para que o sistema saia do jeito que foi pensado.
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <dl className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.k} className="relative bg-bg p-5">
                  <span className="absolute top-0 left-0 h-full w-0.5" style={{ background: f.c }} />
                  <dt className="font-mono text-[10px] uppercase" style={{ color: f.c }}>
                    {f.k}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-px grid gap-px border border-t-0 border-line bg-line sm:grid-cols-4" id="stack">
              {stack.map((g, gi) => (
                <div key={g.group} className="bg-bg p-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] text-dim uppercase">
                    <span className="size-2 rounded-full" style={{ background: groupColor[gi] }} />
                    {g.group}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {g.items.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <span className="h-px w-2" style={{ background: groupColor[gi] }} />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ConsoleSection() {
  return (
    <section id="console" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Head index="04" label="Contato" title="Fale comigo" color={palette.mint} />
          <p className="max-w-sm leading-relaxed text-muted">
            Use o console ao lado para navegar pelo portfólio, consultar meus repositórios em tempo real ou ver como falar comigo.
            Para orçamentos, digite <span className="font-mono text-mint">contato</span>.
          </p>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 border-b border-line pb-1 font-mono text-sm transition-colors hover:border-mint hover:text-mint"
          >
            github.com/{profile.handle} ↗
          </a>
          {profile.links.email && (
            <a
              href={`mailto:${profile.links.email}`}
              className="mt-4 flex w-fit items-center gap-3 border-b border-line pb-1 font-mono text-sm transition-colors hover:border-signal hover:text-signal"
            >
              {profile.links.email}
            </a>
          )}
        </div>
        <Reveal>
          <Console />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="color-bars" />
      <div className="mx-auto grid max-w-[1400px] gap-2 px-4 py-6 font-mono text-[10px] text-dim uppercase sm:grid-cols-4 sm:px-8">
        <p>© {new Date().getFullYear()} {profile.short}</p>
        <p className="hidden md:block">
          <kbd className="text-muted">1–4</kbd> seções · <kbd className="text-muted">/</kbd> console · <kbd className="text-muted">⌘K</kbd> busca
        </p>
        <p>build {COMMIT}</p>
        <a href={profile.links.source} target="_blank" rel="noreferrer" className="hover:text-fg sm:text-right">
          código-fonte ↗
        </a>
      </div>
    </footer>
  );
}
