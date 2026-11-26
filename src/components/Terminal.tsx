"use client";

import { useEffect, useState } from "react";
import { profile, projects } from "@/data/profile";

type Line = { kind: "cmd" | "out"; text: string };

const script: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: `${profile.name}` },
  { kind: "cmd", text: "cat role.txt" },
  { kind: "out", text: profile.role },
  { kind: "cmd", text: "ls ./projetos | wc -l" },
  { kind: "out", text: `${projects.length} projetos públicos` },
  { kind: "cmd", text: "git log --oneline -1" },
  { kind: "out", text: "a1b2c3d feat: mais um commit, rumo ao mundo 🚀" },
];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLines(script);
      return;
    }
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await sleep(900);
      for (const l of script) {
        if (cancelled) return;
        if (l.kind === "cmd") {
          for (let i = 1; i <= l.text.length; i++) {
            if (cancelled) return;
            setTyping(l.text.slice(0, i));
            await sleep(38 + Math.random() * 40);
          }
          await sleep(220);
          setTyping("");
        }
        setLines((p) => [...p, l]);
        await sleep(l.kind === "out" ? 380 : 120);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const done = lines.length === script.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface/70 shadow-2xl shadow-black/50 backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">~/joao — zsh</span>
      </div>
      <div className="min-h-[300px] p-5 font-mono text-[13px] leading-7" aria-label="Terminal animado com informações sobre João">
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <div key={i}>
              <span className="text-accent">❯</span> <span className="text-fg">{l.text}</span>
            </div>
          ) : (
            <div key={i} className="text-muted">{l.text}</div>
          ),
        )}
        {!done && (
          <div>
            <span className="text-accent">❯</span> <span>{typing}</span>
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-fg" />
          </div>
        )}
        {done && (
          <div>
            <span className="text-accent">❯</span> <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-fg" />
          </div>
        )}
      </div>
    </div>
  );
}
