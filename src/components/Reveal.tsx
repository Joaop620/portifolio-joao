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
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ index, eyebrow, title }: { index: string; eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-12 flex flex-col gap-3">
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-accent uppercase">
        <span>{index}</span>
        <span className="h-px w-8 bg-accent/50" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]">{title}</h2>
    </Reveal>
  );
}
