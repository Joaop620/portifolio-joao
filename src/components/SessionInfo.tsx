"use client";

import { useEffect } from "react";
import { telemetry } from "@/telemetry";

/** Coleta dados da sessão usados pelo comando `sistema` do terminal. Não renderiza nada. */
export default function SessionInfo() {
  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    telemetry.set({
      loadMs: Math.round(nav?.domContentLoadedEventEnd || performance.now()),
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      visitorTz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  }, []);
  return null;
}
