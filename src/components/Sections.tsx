"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { profile, stack, timeline, projects } from "@/data/profile";
import Reveal, { SectionTitle } from "./Reveal";

export function Marquee() {
  const items = Object.values(stack).flat();
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm whitespace-nowrap text-muted">
            {s}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  const langs = new Set(projects.flatMap((p) => p.stack)).size;
  const stats = [
    { n: `${projects.length}+`, l: "projetos públicos" },
    { n: "2", l: "países atendidos" },
    { n: `${langs}`, l: "tecnologias em uso" },
    { n: "∞", l: "commits pela frente" },
  ];
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-6">
      <SectionTitle index="02" eyebrow="Sobre mim" title="Código com propósito, feito no coração da Amazônia." />
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-xl leading-relaxed text-muted sm:text-2xl">
            Sou <span className="text-fg">{profile.name}</span>, {profile.role.toLowerCase()} de{" "}
            <span className="text-fg">Ji-Paraná, Rondônia</span>. {profile.bio}
          </p>
          <p className="mt-6 leading-relaxed text-muted">
            Meu trabalho junta a visão analítica de sistemas — requisitos, dados, processos — com o cuidado de quem faz interface:
            tipografia, movimento, acessibilidade e performance. O resultado são sites que carregam rápido, aparecem no Google e
            contam a história de quem está por trás.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 self-start">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-surface/60 p-5">
                <p className="text-4xl font-semibold tracking-tight text-gradient">{s.n}</p>
                <p className="mt-1 text-sm text-muted">{s.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <ol className="relative space-y-10 border-l border-line pl-8">
          {timeline.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.06}>
              <li className="relative">
                <span className="absolute top-1.5 -left-[37px] size-2.5 rounded-full bg-accent ring-4 ring-bg" />
                <p className="font-mono text-xs tracking-wider text-accent">{t.year}</p>
                <h3 className="mt-1 text-lg font-medium">{t.title}</h3>
                <p className="mt-1 text-muted">{t.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Stack() {
  const groups = Object.entries(stack);
  const [tab, setTab] = useState(groups[0][0]);
  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-6">
      <SectionTitle index="03" eyebrow="Ferramentas" title="A stack que eu uso para entregar." />
      <Reveal>
        <div className="mb-8 flex flex-wrap gap-2" role="tablist">
          {groups.map(([g]) => (
            <button
              key={g}
              role="tab"
              aria-selected={tab === g}
              onClick={() => setTab(g)}
              className={`relative rounded-full px-4 py-2 text-sm transition ${tab === g ? "text-bg" : "text-muted hover:text-fg"}`}
            >
              {tab === g && (
                <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{g}</span>
            </button>
          ))}
        </div>
        <motion.ul key={tab} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {stack[tab as keyof typeof stack].map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="group flex items-center gap-3 rounded-2xl border border-line bg-surface/60 px-4 py-4 transition hover:border-accent/40"
            >
              <span className="grid size-8 place-items-center rounded-lg bg-white/5 font-mono text-xs text-accent transition group-hover:bg-accent group-hover:text-bg">
                {s.slice(0, 2)}
              </span>
              <span className="text-sm">{s}</span>
            </motion.li>
          ))}
        </motion.ul>
      </Reveal>
    </section>
  );
}

export function Contact() {
  const { links } = profile;
  const [copied, setCopied] = useState(false);
  const channels = [
    { label: "GitHub", href: links.github, value: `@${profile.handle}` },
    links.linkedin && { label: "LinkedIn", href: links.linkedin, value: "Conectar" },
    links.whatsapp && { label: "WhatsApp", href: `https://wa.me/${links.whatsapp}`, value: "Mandar mensagem" },
  ].filter(Boolean) as { label: string; href: string; value: string }[];

  return (
    <section id="contato" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface/60 p-8 sm:p-14">
          <div aria-hidden className="absolute -top-40 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-accent-2/25 blur-[120px]" />
          <div aria-hidden className="absolute -bottom-40 -left-20 size-[400px] rounded-full bg-accent/15 blur-[120px]" />
          <div className="relative">
            <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">04 — Contato</p>
            <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
              Tem uma ideia? <span className="text-gradient">Vamos tirar do papel.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Sites, sistemas e aplicações web sob medida. Respondo rápido — de Ji-Paraná para qualquer lugar do mundo.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {links.email && (
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(links.email);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  }}
                  className="rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition hover:bg-accent"
                >
                  {copied ? "E-mail copiado ✓" : links.email}
                </button>
              )}
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-line bg-white/5 px-6 py-3.5 text-sm transition hover:bg-white/10"
                >
                  <span className="text-muted">{c.label}</span>
                  <span>{c.value}</span>
                  <span className="transition group-hover:translate-x-0.5">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-4 py-10 text-sm text-muted sm:flex-row sm:px-6">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p className="font-mono text-xs">Next.js · React · Tailwind v4 · WebGL · Motion</p>
    </footer>
  );
}
