"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects, testimonials, type Project } from "@/data/profile";
import { BASE } from "@/lib";
import { ago, useRepos, type Repo } from "@/github";
import SystemGraph from "./SystemGraph";
import Reveal from "./Reveal";

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Em telas de toque não existe hover: a captura rola sozinha enquanto o card está visível. */
function useAutoPan() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, on };
}

function Card({ p, live, big }: { p: Project; live?: Repo; big?: boolean }) {
  const pan = useAutoPan();
  const frame = `relative block overflow-hidden border border-line bg-surface transition-colors group-hover:border-muted ${big ? "aspect-[16/10]" : "aspect-[4/3]"}`;
  const img = p.image && (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${BASE}${p.image}`}
      srcSet={`${BASE}${p.image.replace(".webp", "-640.webp")} 640w, ${BASE}${p.image} 960w`}
      sizes="(min-width: 1024px) 46vw, 100vw"
      width={960}
      height={600}
      alt={`Página inicial do site ${p.title}`}
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover [object-position:50%_0%] transition-[object-position] duration-[6000ms] ease-in-out group-hover:[object-position:50%_100%] ${pan.on ? "animate-pan" : ""}`}
    />
  );
  return (
    <article className="group flex h-full flex-col">
      {p.case ? (
        <Link ref={pan.ref} href={`/projetos/${p.slug}/`} aria-label={`Ver o projeto ${p.title}`} className={frame}>
          {img}
        </Link>
      ) : (
        <a ref={pan.ref} href={p.live ?? p.repo} target="_blank" rel="noreferrer" aria-label={`Abrir ${p.title}`} className={frame}>
          {img}
        </a>
      )}

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className={`font-medium tracking-tight ${big ? "text-2xl" : "text-xl"}`}>
            {p.case ? (
              <Link href={`/projetos/${p.slug}/`} className="transition-colors hover:text-signal">
                {p.title}
              </Link>
            ) : (
              p.title
            )}
          </h3>
          <span className="text-sm text-dim tabular-nums">{p.year}</span>
        </div>
        <p className="mt-1 text-sm text-muted">
          {p.type}
          {live && <>, atualizado {ago(live.pushed_at)}</>}
        </p>
        <p className={`mt-4 leading-relaxed text-muted ${big ? "max-w-xl" : "text-sm"}`}>{p.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5 text-sm">
          <span className="text-dim">{p.stack.join(", ")}</span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            {p.case && (
              <Link href={`/projetos/${p.slug}/`} className="text-fg underline decoration-signal underline-offset-4 transition-colors hover:text-signal">
                Ver o projeto
              </Link>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-signal">
                {host(p.live)}
              </a>
            )}
            <a href={p.repo} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-fg">
              Código
            </a>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const repos = useRepos();
  const withImage = projects.filter((p) => p.image);
  const others = projects.filter((p) => !p.image);
  const liveOf = (p: Project) => repos?.get(p.repo.toLowerCase());

  return (
    <section id="projetos" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-32">
        <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-[1fr_1fr] md:items-end md:gap-6">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">Projetos</h2>
          <p className="max-w-md text-muted md:justify-self-end">
            Sites que estão no ar hoje, feitos para clientes e para projetos de extensão da faculdade. Clique em um projeto para ver como ele foi feito.
            <span className="hidden [@media(hover:hover)]:inline"> Passe o mouse sobre uma imagem para ver a página inteira.</span>
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-12 sm:gap-y-16 lg:grid-cols-12">
          {withImage.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.05} className="lg:col-span-6">
              <Card p={p} live={liveOf(p)} big />
            </Reveal>
          ))}
          <Reveal delay={0.1} className="lg:col-span-12">
            <div>
              <h3 className="border-b border-line pb-4 text-xl font-medium tracking-tight">Outros projetos</h3>
              <ul>
                {others.map((p) => (
                  <li key={p.slug} className="border-b border-line">
                    <a href={p.live ?? p.repo} target="_blank" rel="noreferrer" className="group grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                      <span className="font-medium transition-colors group-hover:text-signal">{p.title}</span>
                      <span className="text-sm leading-relaxed text-muted">
                        {p.description} <span className="text-dim">{p.stack.join(", ")}.</span>
                        {p.note && <span className="mt-1 block text-dim">{p.note}</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Depoimentos */}
        {testimonials.map((t) => (
          <Reveal key={t.author}>
            <figure className="mt-24 grid gap-6 border-t border-line pt-12 lg:grid-cols-[1fr_2fr] lg:gap-12">
              <figcaption className="order-2 text-sm lg:order-1">
                <p className="text-fg">{t.author}</p>
                <p className="mt-1 text-muted">{t.role}</p>
                <Link href={`/projetos/${t.project}/`} className="mt-4 inline-block text-muted underline decoration-line underline-offset-4 transition-colors hover:text-fg">
                  Sobre o site que fiz para eles
                </Link>
              </figcaption>
              <blockquote className="order-1 text-2xl leading-snug tracking-[-0.015em] sm:text-3xl lg:order-2">
                <span className="text-signal">“</span>
                {t.quote}
                <span className="text-signal">”</span>
              </blockquote>
            </figure>
          </Reveal>
        ))}

        {/* Grafo: só em telas maiores, onde dá para explorar com o mouse */}
        <div className="hidden md:block">
        <div className="mt-28 mb-8 grid gap-4 md:grid-cols-2 md:items-end">
          <h3 className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">Tecnologias por projeto</h3>
          <p className="max-w-md text-sm text-muted md:justify-self-end">
            Cada quadrado é um projeto e cada círculo, uma tecnologia. Passe o mouse para ver as ligações ou arraste os pontos.
          </p>
        </div>
        <div className="grid border border-line lg:grid-cols-[1.5fr_1fr]">
          <div className="relative min-h-[420px] sm:min-h-[520px]">
            <SystemGraph active={active} onActive={setActive} />
          </div>
          <ul className="border-t border-line lg:border-t-0 lg:border-l" onMouseLeave={() => setActive(null)}>
            {projects.map((p, i) => {
              const on = active === i;
              return (
                <li key={p.slug} className="border-b border-line last:border-b-0">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => window.open(p.live ?? p.repo, "_blank")}
                    className="flex w-full items-baseline justify-between gap-4 px-5 py-3 text-left"
                  >
                    <span className={`text-sm transition-colors ${on ? "text-signal" : active !== null ? "text-dim" : "text-fg"}`}>{p.title}</span>
                    <span className={`text-xs transition-opacity ${on ? "text-muted opacity-100" : "opacity-0"}`}>{p.stack.join(", ")}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}
