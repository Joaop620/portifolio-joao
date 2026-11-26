"use client";

import { useState } from "react";
import { profile, stack, projects } from "@/data/profile";
import Reveal, { Section } from "./Reveal";

export function About() {
  const years = projects.map((p) => Number(p.year));
  const facts = [
    { k: "Formação", v: profile.education },
    { k: "Atuação", v: "Sites institucionais, reservas online, portfólios e aplicações web" },
    { k: "Clientes", v: "Brasil e Portugal" },
    { k: "Projetos públicos", v: `${projects.length}, de ${Math.min(...years)} a ${Math.max(...years)}` },
  ];

  return (
    <Section id="sobre" index="02" label="Sobre">
      <Reveal>
        <p className="max-w-3xl text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
          Sou {profile.name}, analista de sistemas e desenvolvedor web em Ji-Paraná, Rondônia.{" "}
          <span className="text-muted">
            Trabalho com a parte de análise (requisitos, dados, processos) e com a implementação em código, para que o
            projeto saia do jeito que foi pensado.
          </span>
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <dl className="mt-14 grid border-t border-line sm:grid-cols-2">
          {facts.map((f, i) => (
            <div key={f.k} className={`border-b border-line py-5 ${i % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6"}`}>
              <dt className="font-mono text-[11px] text-dim uppercase">{f.k}</dt>
              <dd className="mt-2 text-sm leading-relaxed">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

export function Stack() {
  return (
    <Section id="stack" index="03" label="Stack">
      <Reveal>
        <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-[-0.03em] sm:text-4xl">
          Ferramentas do dia a dia.
        </h2>
      </Reveal>
      <div className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.04} className="border-r border-b border-line p-5">
            <p className="font-mono text-[11px] text-dim uppercase">
              {String(gi + 1).padStart(2, "0")} {g.group}
            </p>
            <ul className="mt-5 space-y-2">
              {g.items.map((s) => (
                <li key={s} className="text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const { links } = profile;
  const [copied, setCopied] = useState(false);

  const rows = [
    links.email && { k: "E-mail", v: links.email, href: `mailto:${links.email}`, copy: true },
    links.whatsapp && { k: "WhatsApp", v: `+${links.whatsapp}`, href: `https://wa.me/${links.whatsapp}` },
    links.linkedin && { k: "LinkedIn", v: links.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: links.linkedin },
    { k: "GitHub", v: `github.com/${profile.handle}`, href: links.github },
  ].filter(Boolean) as { k: string; v: string; href: string; copy?: boolean }[];

  return (
    <Section id="contato" index="04" label="Contato">
      <Reveal>
        <h2 className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] font-medium tracking-[-0.05em]">
          Vamos conversar<span className="text-signal">.</span>
        </h2>
        <p className="mt-6 max-w-md text-muted">
          Para orçamentos, parcerias ou dúvidas sobre algum projeto. Atendo remotamente.
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <ul className="mt-14 border-t border-line">
          {rows.map((r) => (
            <li key={r.k} className="border-b border-line">
              <div className="group flex items-center justify-between gap-4 py-5">
                <span className="w-24 shrink-0 font-mono text-[11px] text-dim uppercase">{r.k}</span>
                <a
                  href={r.href}
                  target={r.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex-1 truncate text-lg tracking-tight transition-colors hover:text-signal sm:text-xl"
                >
                  {r.v}
                </a>
                {r.copy ? (
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(r.v);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }}
                    className="font-mono text-xs text-muted hover:text-fg"
                  >
                    {copied ? "Copiado" : "Copiar"}
                  </button>
                ) : (
                  <span className="font-mono text-xs text-dim transition-colors group-hover:text-signal">↗</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-8 font-mono text-xs text-dim sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.coords}</p>
        <a href={profile.links.source} target="_blank" rel="noreferrer" className="hover:text-fg">
          Código-fonte ↗
        </a>
      </div>
    </footer>
  );
}
