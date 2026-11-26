"use client";

import { motion } from "motion/react";
import { profile, projects } from "@/data/profile";
import DotField from "./DotField";
import LocalTime from "./LocalTime";

const ease = [0.2, 0, 0, 1] as const;

export default function Hero() {
  const meta = [
    { k: "Função", v: profile.role },
    { k: "Base", v: <>{profile.city}<br /><span className="text-dim">{profile.coords}</span></> },
    { k: "Hora local", v: <><LocalTime seconds /> <span className="text-dim">UTC−4</span></> },
    {
      k: "Status",
      v: profile.available ? (
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 bg-signal" /> Aceitando projetos
        </span>
      ) : (
        "Agenda fechada"
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden pt-14">
      <DotField />
      <div className="relative mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-[1280px] flex-col justify-between px-4 pt-16 pb-0 sm:px-8 md:pt-24">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 font-mono text-xs text-muted"
          >
            Portfólio / {new Date().getFullYear()} / {String(projects.length).padStart(2, "0")} projetos
          </motion.p>
          <h1 className="text-[clamp(3rem,11vw,10.5rem)] leading-[0.86] font-medium tracking-[-0.055em]">
            {["João", "Crestani"].map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.08 }}
                >
                  {w}
                  {i === 1 && <span className="text-signal">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.4 }}
            className="mt-10 max-w-lg text-lg leading-relaxed text-muted"
          >
            Desenvolvo sites e sistemas web para empresas, projetos culturais e negócios locais, do levantamento de requisitos à
            publicação.
          </motion.p>
        </div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.55 }}
          className="mt-16 grid grid-cols-2 border-t border-line md:grid-cols-4"
        >
          {meta.map((m, i) => (
            <div
              key={m.k}
              className={`py-5 pr-4 ${i % 2 === 1 ? "pl-4 md:pl-6" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-6" : ""} ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""}`}
            >
              <dt className="font-mono text-[11px] text-dim uppercase">{m.k}</dt>
              <dd className="mt-2 text-sm leading-snug">{m.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
