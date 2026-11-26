"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import ShaderBackground from "./ShaderBackground";
import Terminal from "./Terminal";

const ease = [0.22, 1, 0.36, 1] as const;

function Words({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.06 }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-28 pb-16">
      <ShaderBackground />
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1 text-xs text-muted backdrop-blur"
          >
            {profile.available && (
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
            )}
            Disponível para novos projetos · {profile.location}
          </motion.div>

          <h1 className="text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
            <Words text="Olá, eu sou" />
            <br />
            <Words text="João Crestani." delay={0.15} className="text-gradient" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            <span className="text-fg">{profile.role}.</span> {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.65 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#projetos" className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition hover:bg-accent">
              Ver projetos
              <span className="transition group-hover:translate-x-0.5">→</span>
            </a>
            <a href="#contato" className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/10">
              Vamos conversar
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.35 }}
          style={{ perspective: 1000 }}
        >
          <Terminal />
        </motion.div>
      </div>

      <a href="#projetos" aria-label="Rolar para baixo" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted uppercase sm:flex">
        scroll
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span className="block h-1/2 w-full bg-accent" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </a>
    </section>
  );
}
