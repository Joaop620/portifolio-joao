"use client";

import Link from "next/link";
import { profile, stack, projects, services } from "@/data/profile";
import Reveal from "./Reveal";
import Portrait from "./Portrait";
import WhatsAppLink from "./WhatsAppLink";

export function About() {
  const years = projects.map((p) => Number(p.year));
  const facts = [
    ["Formação", profile.education],
    ["Extensão universitária", "Sites do Coletivo Respirartes e da Chácara Divina Luz, feitos junto com a comunidade de Ji-Paraná"],
    ["Para quem", "Projetos culturais, agências, turismo e negócios locais, no Brasil e em Portugal"],
    ["Publicado", `${projects.filter((p) => p.live).length} sites no ar e ${projects.length} repositórios, de ${Math.min(...years)} a ${Math.max(...years)}`],
  ];

  return (
    <section id="sobre" className="scroll-mt-14 overflow-x-clip border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-20 sm:px-8 md:py-32 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">Sobre</h2>
            <Portrait />
          </div>
        </div>
        <div>
          <Reveal>
            <p className="text-xl leading-snug tracking-[-0.015em] sm:text-2xl lg:text-[1.75rem]">
              Sou {profile.name}, analista de sistemas e desenvolvedor web em Ji-Paraná, Rondônia.{" "}
              <span className="text-muted">
                Gosto de participar do projeto inteiro: entender o que a pessoa precisa, organizar as informações e depois escrever o código,
                para que o resultado saia do jeito que foi combinado.
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <dl className="mt-14 border-t border-line">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="text-sm text-dim">{k}</dt>
                  <dd className="leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <div id="stack" className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
              {stack.map((g) => (
                <div key={g.group}>
                  <p className="text-sm text-dim">{g.group}</p>
                  <ul className="mt-3 space-y-1.5">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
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

export function ContactSection() {
  const title = (slug: string) => projects.find((p) => p.slug === slug);
  return (
    <section id="contato" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-4 py-20 sm:px-8 md:py-32 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">Contato</h2>
          <p className="mt-8 max-w-sm leading-relaxed text-muted">
            Para orçamentos ou dúvidas sobre algum projeto, me mande uma mensagem no WhatsApp. Conte um pouco do que você precisa e a gente
            conversa por lá.
          </p>
          <WhatsAppLink className="mt-8 inline-flex items-center gap-3 bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-signal">
            Mandar mensagem no WhatsApp
            <span aria-hidden>↗</span>
          </WhatsAppLink>
          <div className="mt-10 flex flex-col gap-3">
            {profile.links.email && (
              <a href={`mailto:${profile.links.email}`} className="w-fit border-b border-line pb-0.5 transition-colors hover:border-signal">
                {profile.links.email}
              </a>
            )}
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="w-fit border-b border-line pb-0.5 transition-colors hover:border-signal">
              github.com/{profile.handle}
            </a>
            {profile.links.linkedin && (
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="w-fit border-b border-line pb-0.5 transition-colors hover:border-signal">
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <Reveal>
          <div>
            <h3 className="text-2xl font-medium tracking-[-0.02em]">Posso te ajudar com</h3>
            <ul className="mt-6 border-t border-line">
              {services.map((sv) => (
                <li key={sv.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <h4 className="font-medium">{sv.title}</h4>
                  <div>
                    <p className="leading-relaxed text-muted">{sv.text}</p>
                    <p className="mt-3 text-sm text-dim">
                      Exemplo:{" "}
                      {sv.examples.map((slug, i) => {
                        const p = title(slug);
                        if (!p) return null;
                        return (
                          <span key={slug}>
                            {i > 0 && ", "}
                            {p.case ? (
                              <Link href={`/projetos/${p.slug}/`} className="underline decoration-line underline-offset-4 transition-colors hover:text-fg">
                                {p.title}
                              </Link>
                            ) : (
                              p.title
                            )}
                          </span>
                        );
                      })}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 py-8 text-sm text-dim sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href={profile.links.source} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
          Código-fonte deste site
        </a>
      </div>
    </footer>
  );
}
