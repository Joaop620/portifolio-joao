"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { projects, type Project } from "@/data/profile";
import Reveal, { SectionTitle } from "./Reveal";

function Card({ p, big }: { p: Project; big?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    mx.set(x);
    my.set(y);
    ref.current!.style.setProperty("--x", `${x * 100}%`);
    ref.current!.style.setProperty("--y", `${y * 100}%`);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.a
      ref={ref}
      href={p.repo}
      target="_blank"
      rel="noreferrer"
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, ["--glow" as string]: p.accent }}
      className={`spotlight group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface/60 p-6 sm:p-7 ${big ? "min-h-[340px]" : "min-h-[260px]"}`}
    >
      {/* orb decorativo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full opacity-25 blur-3xl transition duration-700 group-hover:opacity-50"
        style={{ background: p.accent }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-muted uppercase">
            {p.kind} · {p.year}
          </p>
          <h3 className={`mt-2 font-semibold tracking-tight ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white/5 transition duration-300 group-hover:rotate-[-45deg] group-hover:bg-fg group-hover:text-bg">
          →
        </span>
      </div>
      {big && (
        <div aria-hidden className="relative my-6 hidden overflow-hidden rounded-xl border border-line bg-bg/70 transition duration-700 group-hover:-translate-y-1 sm:block">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="ml-3 h-4 flex-1 rounded bg-white/5 px-2 font-mono text-[10px] leading-4 text-muted">
              {p.repo.replace("https://", "")}
            </span>
          </div>
          <div className="grid grid-cols-[1.4fr_1fr] gap-4 p-5">
            <div className="space-y-2.5">
              <div className="h-5 w-4/5 rounded" style={{ background: p.accent, opacity: 0.7 }} />
              <div className="h-5 w-3/5 rounded bg-white/15" />
              <div className="h-2 w-full rounded bg-white/8" />
              <div className="h-2 w-11/12 rounded bg-white/8" />
              <div className="h-2 w-2/3 rounded bg-white/8" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 w-20 rounded-full bg-white/80" />
                <div className="h-6 w-20 rounded-full border border-line" />
              </div>
            </div>
            <div className="rounded-lg" style={{ background: `linear-gradient(135deg, ${p.accent}, transparent)`, opacity: 0.5 }} />
          </div>
        </div>
      )}
      <div className="relative">
        <p className={`text-muted ${big ? "max-w-md text-base" : "text-sm"} leading-relaxed`}>{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projetos" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 py-28 sm:px-6">
      <SectionTitle index="01" eyebrow="Trabalho selecionado" title="Projetos que viraram realidade." />

      <div className="grid gap-4 md:grid-cols-6">
        {featured.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08} className={i === 0 ? "md:col-span-4 md:row-span-2" : "md:col-span-2"}>
            <Card p={p} big={i === 0} />
          </Reveal>
        ))}
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06} className="md:col-span-3 lg:col-span-2">
            <Card p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
