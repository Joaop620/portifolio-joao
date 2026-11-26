"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]_-=+*#";

/** Texto que "decodifica" caractere por caractere quando entra na tela. */
export function Scramble({ text, className = "", delay = 0, speed = 28 }: { text: string; className?: string; delay?: number; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [out, setOut] = useState(text);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOut(text);
    let frame = 0;
    let id = 0;
    const total = text.length;
    const start = setTimeout(() => {
      id = window.setInterval(() => {
        frame++;
        const revealed = Math.floor(frame / 2);
        setOut(
          text
            .split("")
            .map((ch, i) => (ch === " " || i < revealed ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join(""),
        );
        if (revealed >= total) clearInterval(id);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [inView, text, delay, speed]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden style={{ visibility: ready ? "visible" : "hidden" }}>{out}</span>
    </span>
  );
}

/** Marcas de canto, estilo desenho técnico. */
export function Corners({ className = "" }: { className?: string }) {
  const c = "absolute size-2.5 border-fg/50";
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${c} top-0 left-0 border-t border-l`} />
      <span className={`${c} top-0 right-0 border-t border-r`} />
      <span className={`${c} bottom-0 left-0 border-b border-l`} />
      <span className={`${c} right-0 bottom-0 border-r border-b`} />
    </span>
  );
}

/** Mira que segue o cursor com leitura de coordenadas (apenas desktop). */
export function Crosshair() {
  const h = useRef<HTMLDivElement>(null);
  const v = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = -100, y = -100, raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const draw = () => {
      raf = 0;
      if (h.current) h.current.style.transform = `translateY(${y}px)`;
      if (v.current) v.current.style.transform = `translateX(${x}px)`;
      if (label.current) {
        label.current.style.transform = `translate(${x + 14}px, ${y + 14}px)`;
        label.current.textContent = `${String(Math.round(x)).padStart(4, "0")} · ${String(Math.round(y + window.scrollY)).padStart(5, "0")}`;
      }
    };
    window.addEventListener("pointermove", onMove);
    document.documentElement.dataset.crosshair = "on";
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[55] hidden [html[data-crosshair=on]_&]:block">
      <div ref={h} className="absolute top-0 left-0 h-px w-full bg-fg/[0.07]" />
      <div ref={v} className="absolute top-0 left-0 h-full w-px bg-fg/[0.07]" />
      <div ref={label} className="absolute top-0 left-0 font-mono text-[10px] text-muted" />
    </div>
  );
}
