"use client";

import { useSyncExternalStore } from "react";

export type Telemetry = {
  gpu?: string;
  fps?: number;
  points?: number;
  loadMs?: number;
  viewport?: string;
  visitorTz?: string;
  iss?: { lat: number; lon: number; alt: number; vel: number };
};

let state: Telemetry = {};
const subs = new Set<() => void>();

export const telemetry = {
  set(p: Partial<Telemetry>) {
    state = { ...state, ...p };
    subs.forEach((f) => f());
  },
  get: () => state,
  subscribe(f: () => void) {
    subs.add(f);
    return () => subs.delete(f);
  },
};

const empty: Telemetry = {};
export function useTelemetry() {
  return useSyncExternalStore(telemetry.subscribe, telemetry.get, () => empty);
}
