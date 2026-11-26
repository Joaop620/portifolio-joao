"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { telemetry } from "@/telemetry";

const COMMIT = (process.env.NEXT_PUBLIC_COMMIT ?? "local").slice(0, 7);

/** Inicialização com dados reais do navegador. Aparece uma vez por sessão; qualquer tecla ou clique pula. */
export default function Boot() {
  const [lines, setLines] = useState<string[]>([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const loadMs = nav ? Math.round(nav.domContentLoadedEventEnd || performance.now()) : Math.round(performance.now());
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    telemetry.set({ loadMs, viewport: `${window.innerWidth}×${window.innerHeight}`, visitorTz: tz });

    let seen = false;
    try {
      seen = sessionStorage.getItem("boot") === "1";
      sessionStorage.setItem("boot", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setShow(true);
    const gl = document.createElement("canvas").getContext("webgl2") ? "webgl2" : "webgl";
    const seq = [
      `build ${COMMIT}`,
      `render ${gl} · dpr ${window.devicePixelRatio}`,
      `viewport ${window.innerWidth}×${window.innerHeight}`,
      `tz ${tz}`,
      `dom ready ${loadMs}ms`,
    ];
    const timers = seq.map((l, i) => setTimeout(() => setLines((p) => [...p, l]), 120 + i * 140));
    const end = setTimeout(() => setShow(false), 120 + seq.length * 140 + 380);
    const skip = () => setShow(false);
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end bg-bg p-6 sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="w-full font-mono text-xs text-muted">
            {lines.map((l, i) => (
              <div key={i} className="flex justify-between border-b border-line py-1.5">
                <span>{l}</span>
                <span className="text-mint">ok</span>
              </div>
            ))}
            <div className="mt-4 h-[3px] w-full bg-line">
              <motion.div className="color-bars" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.0, ease: "linear" }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
