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

type ApiCommit = { sha: string; commit: { message: string; author: { date: string } } };

/** Data (AAAA-MM-DD) no fuso de Ji-Paraná, para os dias baterem com o horário local. */
export function localDay(d: Date | string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: profile.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(
    typeof d === "string" ? new Date(d) : d,
  );
}

/**
 * Commits das últimas semanas, lidos direto dos repositórios.
 * O feed de eventos do GitHub pode atrasar horas; a data de push dos repositórios e a API de commits são imediatas.
 */
export async function fetchActivity(weeks = 12) {
  const sinceDay = localDay(new Date(Date.now() - weeks * 7 * 86400000));
  const since = `${sinceDay}T00:00:00Z`;
  const repos = await get<(Repo & { fork?: boolean; size?: number })[]>(`/users/${profile.handle}/repos?sort=pushed&per_page=100`);
  const recent = repos.filter((r) => !r.fork && r.pushed_at >= since).slice(0, 8);
  const lists = await Promise.all(
    recent.map((r) =>
      get<ApiCommit[]>(`/repos/${profile.handle}/${r.name}/commits?since=${since}&per_page=100`)
        .then((cs) => cs.map((c) => ({ repo: r.name, sha: c.sha, message: c.commit.message.split("\n")[0], date: c.commit.author.date })))
        .catch(() => [] as Commit[]),
    ),
  );
  const commits = lists.flat().sort((a, b) => b.date.localeCompare(a.date));
  const perDay = new Map<string, number>();
  for (const c of commits) {
    const day = localDay(c.date);
    perDay.set(day, (perDay.get(day) ?? 0) + 1);
  }
  return { commits, perDay, total: commits.length };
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
