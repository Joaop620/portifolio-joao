"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import Globe from "./Globe";

const ease = [0.2, 0, 0, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col overflow-hidden pt-14">
      <div className="absolute inset-x-0 top-14 h-[52vh] md:h-auto md:bottom-0 md:left-[36%]">
        <Globe />
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end bg-gradient-to-t from-bg from-60% to-transparent px-4 pt-[40vh] pb-12 sm:px-8 md:justify-center md:bg-none md:pt-0 md:pb-0">
        {profile.available && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 flex items-center gap-2 text-sm text-muted"
          >
            <span className="size-1.5 rounded-full bg-signal" />
            Disponível para novos projetos
          </motion.p>
        )}

        <h1 className="text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.88] font-medium tracking-[-0.045em]">
          {["João", "Crestani"].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.05em]">
              <motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.08 }}>
                {w}
                {i === 1 && <span className="text-signal">.</span>}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.4 }}
          className="mt-8 max-w-md"
        >
          <p className="text-lg leading-relaxed text-muted">
            <span className="text-fg">Analista de sistemas e desenvolvedor web</span> em Ji-Paraná, Rondônia. Faço sites e sistemas para
            projetos culturais, agências e negócios no Brasil e em Portugal.
          </p>
          <div className="pointer-events-auto mt-8 flex items-center gap-6">
            <a href="#projetos" className="bg-fg px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-signal">
              Ver projetos
            </a>
            <a href="#contato" className="border-b border-line pb-0.5 text-sm transition-colors hover:border-fg">
              Entrar em contato
            </a>
          </div>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="pointer-events-none absolute right-4 bottom-6 hidden max-w-[17rem] text-right text-xs leading-relaxed text-dim sm:right-8 md:block"
      >
        A luz do globo é calculada para este momento. Em laranja, Ji-Paraná e a ligação com Viana do Castelo. Arraste para girar.
      </motion.p>
    </section>
  );
}
