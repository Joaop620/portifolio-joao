"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { useTelemetry } from "@/telemetry";
import Globe from "./Globe";
import { Corners, Scramble } from "./ui";

const ease = [0.2, 0, 0, 1] as const;

function Legend() {
  const t = useTelemetry();
  const rows = [
    { mark: <span className="size-2 rounded-full bg-signal" />, label: "Ji-Paraná, base" },
    { mark: <span className="h-px w-3 bg-gradient-to-r from-signal to-sun" />, label: "Rota até Portugal" },
    { mark: <span className="size-1.5 bg-mint" />, label: t.iss ? "ISS, posição ao vivo" : "ISS, conectando…" },
    { mark: <span className="h-2 w-3 bg-gradient-to-r from-sky/70 via-sun to-[#f4e6cf]" />, label: "Noite · terminador · dia" },
  ];
  return (
    <div className="relative hidden border border-line bg-bg/70 px-4 py-3 backdrop-blur-sm md:block">
      <Corners className="-m-px" />
      <p className="mb-2 font-mono text-[9px] tracking-wider text-dim uppercase">Legenda · tempo real</p>
      <ul className="space-y-1.5">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center gap-2.5 font-mono text-[10px] text-muted">
            <span className="flex w-3 justify-center">{r.mark}</span>
            {r.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col overflow-hidden pt-14">
      {/* Globo */}
      <div className="absolute inset-x-0 top-14 h-[52vh] md:h-auto md:bottom-[3px] md:left-[36%]">
        <Globe />
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end bg-gradient-to-t from-bg from-60% to-transparent px-4 pt-[40vh] pb-10 sm:px-8 md:justify-center md:bg-none md:pt-0 md:pb-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-7 flex flex-wrap items-center gap-2 font-mono text-[11px]"
        >
          <span className="flex items-center gap-2 border border-line px-2.5 py-1 text-muted">
            <span className="size-1.5 bg-signal" /> {profile.coords}
          </span>
          {profile.available && (
            <span className="flex items-center gap-2 border border-lime/30 bg-lime/[0.07] px-2.5 py-1 text-lime">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
              </span>
              Aceitando projetos
            </span>
          )}
        </motion.div>

        <h1 className="text-[clamp(3.2rem,9.5vw,9rem)] leading-[0.85] font-medium tracking-[-0.06em]">
          {["João", "Crestani"].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.15 + i * 0.08 }}>
                {w}
                {i === 1 && <span className="text-signal">.</span>}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.5 }}
          className="mt-8 max-w-md"
        >
          <p className="font-mono text-xs text-mint uppercase">
            <span className="text-dim">&gt; </span>
            <Scramble text={profile.role} delay={600} />
          </p>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Sites e sistemas web feitos em <span className="text-fg">Ji-Paraná, Rondônia</span>, para clientes no{" "}
            <span className="text-fg">Brasil</span> e em <span className="text-fg">Portugal</span>.
          </p>
          <div className="pointer-events-auto mt-8 flex gap-2">
            <a href="#projetos" className="group relative flex items-center gap-2 bg-signal px-4 py-2.5 font-mono text-xs text-bg uppercase transition-colors hover:bg-fg">
              Ver projetos <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a href="#console" className="relative px-4 py-2.5 font-mono text-xs uppercase transition-colors hover:text-mint">
              <Corners />
              Abrir console
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="pointer-events-none absolute right-4 bottom-8 sm:right-8"
      >
        <Legend />
      </motion.div>

      <div className="color-bars relative" />
    </section>
  );
}
