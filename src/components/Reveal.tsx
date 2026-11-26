"use client";

import { motion } from "motion/react";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.2, 0, 0, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

// Seção em grid de 12 colunas: rótulo à esquerda, conteúdo à direita.
export function Section({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-[1280px] gap-y-8 px-4 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-3">
          <p className="sticky top-20 font-mono text-xs text-muted">
            <span className="text-dim">{index}</span> {label}
          </p>
        </div>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
