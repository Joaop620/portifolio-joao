"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { profile, projects } from "@/data/profile";
import { fmtLat, fmtLon, subsolar, sunElevation } from "@/lib";
import { useTelemetry } from "@/telemetry";
import Globe from "./Globe";
import LocalTime from "./LocalTime";
import { Corners, Scramble } from "./ui";

const ease = [0.2, 0, 0, 1] as const;
const COMMIT = (process.env.NEXT_PUBLIC_COMMIT ?? "local").slice(0, 7);
const BUILT = process.env.NEXT_PUBLIC_BUILD_TIME ?? "";

function useSun() {
  const [s, set] = useState<{ el: number; lat: number; lon: number } | null>(null);
  useEffect(() => {
    const up = () => {
      const p = subsolar();
      set({ el: sunElevation(profile.geo.lat, profile.geo.lon), lat: p.lat, lon: p.lon });
    };
    up();
    const id = setInterval(up, 15000);
    return () => clearInterval(id);
  }, []);
  return s;
}

function Cell({ k, children, className = "" }: { k: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-bg px-4 py-3 sm:px-5 ${className}`}>
      <dt className="font-mono text-[10px] tracking-wider text-dim uppercase">{k}</dt>
      <dd className="mt-1.5 truncate font-mono text-xs text-fg tabular-nums">{children}</dd>
    </div>
  );
}

export default function Hero() {
  const t = useTelemetry();
  const sun = useSun();
  const phase = !sun ? "--" : sun.el > 6 ? "dia" : sun.el > -6 ? "crepúsculo" : "noite";

  return (
    <section className="relative flex min-h-dvh flex-col overflow-hidden pt-14">
      {/* Globo */}
      <div className="absolute inset-x-0 top-14 h-[52vh] md:h-auto md:bottom-[5.5rem] md:left-[38%]">
        <Globe />
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end bg-gradient-to-t from-bg from-60% to-transparent px-4 pt-[40vh] pb-8 sm:px-8 md:justify-center md:bg-none md:pt-0 md:pb-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 font-mono text-[11px] text-muted"
        >
          <span className="text-signal">■</span> {profile.coords} · {String(projects.length).padStart(2, "0")} sistemas publicados
        </motion.p>
        <h1 className="text-[clamp(3.2rem,9.5vw,9rem)] leading-[0.85] font-medium tracking-[-0.06em]">
          {["João", "Crestani"].map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.15 + i * 0.08 }}>
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.5 }}
          className="mt-8 max-w-sm"
        >
          <p className="font-mono text-xs text-dim uppercase">
            <Scramble text={profile.role} delay={600} />
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Sites e sistemas web desenvolvidos a partir de Ji-Paraná, Rondônia, para clientes no Brasil e em Portugal.
          </p>
          <div className="pointer-events-auto mt-7 flex gap-2">
            <a href="#projetos" className="relative bg-fg px-4 py-2.5 font-mono text-xs text-bg uppercase transition-colors hover:bg-signal">
              Ver sistemas
            </a>
            <a href="#console" className="relative px-4 py-2.5 font-mono text-xs uppercase transition-colors hover:text-signal">
              <Corners />
              Abrir console
            </a>
          </div>
        </motion.div>
        <p className="mt-8 hidden font-mono text-[10px] text-dim md:block">Arraste o globo para girar</p>
      </div>

      {/* Telemetria */}
      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4 lg:grid-cols-8"
      >
        <Cell k="Hora · JPR">
          <LocalTime seconds /> <span className="text-dim">UTC−4</span>
        </Cell>
        <Cell k="Sol em JPR">
          {sun ? `${sun.el.toFixed(1)}° · ${phase}` : "--"}
        </Cell>
        <Cell k="Ponto subsolar">{sun ? `${fmtLat(sun.lat)} ${fmtLon(sun.lon)}` : "--"}</Cell>
        <Cell k="ISS · ao vivo" className="hidden sm:block">
          {t.iss ? (
            <>
              {fmtLat(t.iss.lat)} {fmtLon(t.iss.lon)}
            </>
          ) : (
            "conectando…"
          )}
        </Cell>
        <Cell k="Build" className="hidden sm:block">
          {COMMIT} <span className="text-dim">{BUILT.slice(8, 10)}/{BUILT.slice(5, 7)}</span>
        </Cell>
        <Cell k="GPU" className="hidden sm:block">
          <span title={t.gpu}>{t.gpu ?? "--"}</span>
        </Cell>
        <Cell k="Render" className="hidden sm:block">
          {t.fps ?? "--"} fps <span className="text-dim">{t.points ? `${(t.points / 1000).toFixed(1)}k pts` : ""}</span>
        </Cell>
        <Cell k="Status" className="hidden sm:block">
          <span className="text-signal">●</span> {profile.available ? "disponível" : "agenda fechada"}
        </Cell>
      </motion.dl>
    </section>
  );
}
