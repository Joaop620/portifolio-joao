"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/data/profile";
import Reveal, { Section } from "./Reveal";

export default function Projects() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <Section id="projetos" index="01" label="Projetos">
      <Reveal>
        <h2 className="max-w-2xl text-3xl leading-tight font-medium tracking-[-0.03em] sm:text-4xl">
          Trabalhos publicados no GitHub, de sites institucionais a aplicações.
        </h2>
      </Reveal>

      <div className="mt-14">
        <div className="hidden grid-cols-12 gap-4 border-b border-line pb-3 font-mono text-[11px] text-dim uppercase md:grid">
          <span className="col-span-1">Nº</span>
          <span className="col-span-4">Projeto</span>
          <span className="col-span-3">Tipo</span>
          <span className="col-span-3">Stack</span>
          <span className="col-span-1 text-right">Ano</span>
        </div>

        <ul onMouseLeave={() => setHover(null)}>
          {projects.map((p, i) => (
            <li key={p.repo} className="border-b border-line">
              <a
                href={p.live ?? p.repo}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                className={`group block py-5 transition-opacity duration-200 md:py-6 ${hover !== null && hover !== i ? "md:opacity-40" : ""}`}
              >
                <div className="grid grid-cols-12 items-baseline gap-x-4 gap-y-1">
                  <span className="col-span-2 font-mono text-xs text-dim md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-8 text-lg font-medium tracking-tight md:col-span-4 md:text-xl">
                    {p.title}
                    <span className="ml-2 inline-block text-signal opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100">
                      ↗
                    </span>
                  </span>
                  <span className="col-span-2 text-right font-mono text-xs text-muted md:hidden">{p.year}</span>
                  <span className="col-span-10 col-start-3 text-sm text-muted md:col-span-3 md:col-start-auto">{p.type}</span>
                  <span className="col-span-10 col-start-3 font-mono text-xs text-muted md:col-span-3 md:col-start-auto">
                    {p.stack.join(" · ")}
                  </span>
                  <span className="hidden text-right font-mono text-xs text-muted md:col-span-1 md:block">{p.year}</span>
                </div>

                {/* Descrição: sempre visível no mobile, expande no hover no desktop */}
                <p className="mt-3 grid grid-cols-12 gap-x-4 text-sm leading-relaxed text-muted md:hidden">
                  <span className="col-span-10 col-start-3">{p.description}</span>
                </p>
                <AnimatePresence initial={false}>
                  {hover === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
                      className="hidden overflow-hidden md:block"
                    >
                      <div className="grid grid-cols-12 gap-4 pt-3">
                        <p className="col-span-6 col-start-2 text-sm leading-relaxed text-muted">{p.description}</p>
                        <p className="col-span-5 col-start-8 font-mono text-xs text-dim">
                          {p.repo.replace("https://", "")}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
