"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

/** Cliente mínimo da API pública do GitHub, com cache na sessão para respeitar o limite de 60 req/h. */

export type Repo = { name: string; language: string | null; pushed_at: string; html_url: string; stargazers_count: number; description: string | null };
export type Commit = { repo: string; message: string; sha: string; date: string };

const TTL = 10 * 60 * 1000;
const inflight = new Map<string, Promise<unknown>>();

async function get<T>(path: string): Promise<T> {
  const key = `gh:${path}`;
  try {
    const hit = sessionStorage.getItem(key);
    if (hit) {
      const { t, v } = JSON.parse(hit);
      if (Date.now() - t < TTL) return v as T;
    }
  } catch {}
  if (!inflight.has(key)) {
    inflight.set(
      key,
      fetch(`https://api.github.com${path}`, { headers: { Accept: "application/vnd.github+json" } }).then(async (r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const v = await r.json();
        try {
          sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v }));
        } catch {}
        return v;
      }).finally(() => setTimeout(() => inflight.delete(key), 0)),
    );
  }
  return inflight.get(key) as Promise<T>;
}

export const fetchRepos = () => get<Repo[]>(`/users/${profile.handle}/repos?sort=pushed&per_page=100`);

type Event = { type: string; created_at: string; repo: { name: string } };
type ApiCommit = { sha: string; commit: { message: string; author: { date: string } } };

export async function fetchActivity() {
  // Eventos públicos (até 300, limite da API) para o mapa de calor
  const events: Event[] = [];
  for (let page = 1; page <= 3; page++) {
    const batch = await get<Event[]>(`/users/${profile.handle}/events/public?per_page=100&page=${page}`).catch(() => [] as Event[]);
    events.push(...batch);
    if (batch.length < 100) break;
  }
  const perDay = new Map<string, number>();
  for (const e of events) {
    if (e.type === "WatchEvent") continue;
    const day = e.created_at.slice(0, 10);
    perDay.set(day, (perDay.get(day) ?? 0) + 1);
  }

  // O evento de push não traz mais as mensagens; buscamos os commits dos repositórios com push mais recente
  const recent = [...new Set(events.filter((e) => e.type === "PushEvent").map((e) => e.repo.name.split("/")[1]))].slice(0, 4);
  const lists = await Promise.all(
    recent.map((r) =>
      get<ApiCommit[]>(`/repos/${profile.handle}/${r}/commits?per_page=6`)
        .then((cs) => cs.map((c) => ({ repo: r, sha: c.sha, message: c.commit.message.split("\n")[0], date: c.commit.author.date })))
        .catch(() => [] as Commit[]),
    ),
  );
  const commits = lists.flat().sort((a, b) => b.date.localeCompare(a.date));
  if (!events.length) throw new Error("sem resposta");
  return { commits, perDay, total: events.length };
}

export function useRepos() {
  const [repos, set] = useState<Map<string, Repo> | null>(null);
  useEffect(() => {
    fetchRepos()
      .then((r) => set(new Map(r.map((x) => [x.html_url.toLowerCase(), x]))))
      .catch(() => {});
  }, []);
  return repos;
}

export function ago(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const rtf = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });
  if (s < 3600) return rtf.format(-Math.max(1, Math.round(s / 60)), "minute");
  if (s < 86400) return rtf.format(-Math.round(s / 3600), "hour");
  if (s < 86400 * 30) return rtf.format(-Math.round(s / 86400), "day");
  if (s < 86400 * 365) return rtf.format(-Math.round(s / (86400 * 30)), "month");
  return rtf.format(-Math.round(s / (86400 * 365)), "year");
}
