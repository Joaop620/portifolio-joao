"use client";

import { useEffect, useRef, useState } from "react";
import { profile, projects, stack } from "@/data/profile";
import { fmtLat, fmtLon, subsolar, sunElevation } from "@/lib";
import { useTelemetry } from "@/telemetry";
import { ago, fetchActivity } from "@/github";
import { Corners } from "./ui";

type Out = { kind: "in" | "out" | "err" | "link"; text: string; href?: string };

const COMMIT = process.env.NEXT_PUBLIC_COMMIT ?? "local";
const BUILT = process.env.NEXT_PUBLIC_BUILD_TIME ?? "";

const COMMANDS: Record<string, string> = {
  help: "lista os comandos",
  sobre: "quem sou eu",
  projetos: "lista os projetos",
  "abrir <n>": "abre o projeto número n",
  stack: "tecnologias",
  repos: "busca meus repositórios no GitHub agora (API pública)",
  log: "últimos commits públicos",
  iss: "posição da Estação Espacial agora",
  contato: "formas de contato",
  sol: "posição do Sol em Ji-Paraná agora",
  sistema: "dados da sua sessão",
  build: "versão deste site",
  clear: "limpa a tela",
};

const pad = (s: string, n: number) => s + " ".repeat(Math.max(1, n - s.length));

export default function Console() {
  const t = useTelemetry();
  const [lines, setLines] = useState<Out[]>([
    { kind: "out", text: `joao.sh · build ${COMMIT.slice(0, 7)}` },
    { kind: "out", text: "Digite help para ver os comandos." },
  ]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const print = (...o: Out[]) => setLines((p) => [...p, ...o]);
  const out = (text: string): Out => ({ kind: "out", text });

  const run = async (raw: string) => {
    const cmd = raw.trim();
    print({ kind: "in", text: cmd });
    if (!cmd) return;
    setHist((h) => [cmd, ...h].slice(0, 50));
    const [name, ...args] = cmd.toLowerCase().split(/\s+/);

    switch (name) {
      case "help":
        return print(...Object.entries(COMMANDS).map(([k, v]) => out(`${pad(k, 12)}${v}`)));
      case "sobre":
      case "whoami":
        return print(out(profile.name), out(profile.role), out(profile.education), out(`${profile.city} · ${profile.coords}`));
      case "projetos":
      case "ls":
        return print(
          ...projects.map((p, i) => out(`${String(i + 1).padStart(2, "0")}  ${pad(p.title, 24)}${pad(p.type, 20)}${p.year}`)),
          out("use: abrir <n>"),
        );
      case "abrir":
      case "open": {
        const n = Number(args[0]);
        const p = projects[n - 1];
        if (!p) return print({ kind: "err", text: `projeto inválido. use 1 a ${projects.length}` });
        window.open(p.live ?? p.repo, "_blank");
        return print({ kind: "link", text: `abrindo ${p.title}`, href: p.live ?? p.repo });
      }
      case "stack":
        return print(...stack.map((g) => out(`${pad(g.group.toLowerCase(), 14)}${g.items.join(", ")}`)));
      case "contato": {
        const l = profile.links;
        const rows: Out[] = [{ kind: "link", text: `github     github.com/${profile.handle}`, href: l.github }];
        if (l.email) rows.unshift({ kind: "link", text: `email      ${l.email}`, href: `mailto:${l.email}` });
        if (l.linkedin) rows.push({ kind: "link", text: `linkedin   ${l.linkedin}`, href: l.linkedin });
        if (l.whatsapp) rows.push({ kind: "link", text: `whatsapp   +${l.whatsapp}`, href: `https://wa.me/${l.whatsapp}` });
        return print(...rows);
      }
      case "sol": {
        const s = subsolar();
        const el = sunElevation(profile.geo.lat, profile.geo.lon);
        return print(
          out(`elevação em JPR   ${el.toFixed(2)}°`),
          out(`ponto subsolar    ${fmtLat(s.lat)} ${fmtLon(s.lon)}`),
          out(`fase              ${el > 6 ? "dia" : el > -6 ? "crepúsculo" : "noite"}`),
        );
      }
      case "sistema":
        return print(
          out(`gpu        ${t.gpu ?? "indisponível"}`),
          out(`render     ${t.fps ?? "--"} fps`),
          out(`viewport   ${t.viewport ?? "--"}`),
          out(`fuso       ${t.visitorTz ?? "--"}`),
          out(`dom ready  ${t.loadMs ?? "--"} ms`),
        );
      case "build":
        return print(out(`commit  ${COMMIT}`), out(`data    ${BUILT}`), { kind: "link", text: "código-fonte ↗", href: profile.links.source });
      case "repos": {
        setBusy(true);
        print(out(`GET api.github.com/users/${profile.handle}/repos`));
        try {
          const r = await fetch(`https://api.github.com/users/${profile.handle}/repos?sort=pushed&per_page=20`);
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const data: { name: string; language: string | null; pushed_at: string; html_url: string; stargazers_count: number }[] = await r.json();
          print(
            out(`${data.length} repositórios`),
            ...data.map((d) => ({
              kind: "link" as const,
              text: `${pad(d.name, 26)}${pad(d.language ?? "-", 12)}${d.pushed_at.slice(0, 10)}${d.stargazers_count ? `  ★${d.stargazers_count}` : ""}`,
              href: d.html_url,
            })),
          );
        } catch (e) {
          print({ kind: "err", text: `falha ao consultar a API: ${(e as Error).message}` });
        } finally {
          setBusy(false);
        }
        return;
      }
      case "log": {
        setBusy(true);
        try {
          const { commits } = await fetchActivity();
          if (!commits.length) print(out("nenhum commit público recente"));
          else
            print(
              ...commits.slice(0, 12).map((c) => ({
                kind: "link" as const,
                text: `${c.sha.slice(0, 7)}  ${pad(c.repo, 22)}${c.message.slice(0, 48)}  (${ago(c.date)})`,
                href: `https://github.com/${profile.handle}/${c.repo}/commit/${c.sha}`,
              })),
            );
        } catch (e) {
          print({ kind: "err", text: `falha ao consultar a API: ${(e as Error).message}` });
        } finally {
          setBusy(false);
        }
        return;
      }
      case "iss":
        return print(
          ...(t.iss
            ? [
                out(`latitude    ${fmtLat(t.iss.lat)}`),
                out(`longitude   ${fmtLon(t.iss.lon)}`),
                out(`altitude    ${t.iss.alt.toFixed(1)} km`),
                out(`velocidade  ${Math.round(t.iss.vel).toLocaleString("pt-BR")} km/h`),
              ]
            : [{ kind: "err" as const, text: "sem dados da ISS no momento" }]),
        );
      case "clear":
        return setLines([]);
      case "sudo":
        return print({ kind: "err", text: "permissão negada." });
      default:
        return print({ kind: "err", text: `comando não encontrado: ${name}. digite help` });
    }
  };

  const complete = () => {
    const names = Object.keys(COMMANDS).map((k) => k.split(" ")[0]);
    const m = names.filter((n) => n.startsWith(value.trim()));
    if (m.length === 1) setValue(m[0] + " ");
    else if (m.length > 1) print({ kind: "in", text: value }, out(m.join("  ")));
  };

  return (
    <div className="relative border border-line bg-bg" onClick={() => input.current?.focus({ preventScroll: true })}>
      <Corners className="-m-px" />
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] text-dim">
        <span className="flex items-center gap-3">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-signal" />
            <span className="size-2 rounded-full bg-sun" />
            <span className="size-2 rounded-full bg-mint" />
          </span>
          TTY · joao.sh
        </span>
        <span className={busy ? "text-sun" : "text-mint"}>{busy ? "executando…" : "● pronto"}</span>
      </div>
      <div ref={screen} data-lenis-prevent className="h-[360px] overflow-y-auto px-4 py-3 font-mono text-[12.5px] leading-6 sm:h-[420px]">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.kind === "in" && (
              <>
                <span className="text-signal">joao</span>
                <span className="text-mint">@jpr</span>
                <span className="text-sky">:~</span>
                <span className="text-dim">$ </span>
                <span className="text-fg">{l.text}</span>
              </>
            )}
            {l.kind === "out" && <span className="text-muted">{l.text}</span>}
            {l.kind === "err" && <span className="text-signal">{l.text}</span>}
            {l.kind === "link" && (
              <a href={l.href} target="_blank" rel="noreferrer" className="text-sky underline decoration-sky/30 underline-offset-4 hover:decoration-sky">
                {l.text}
              </a>
            )}
          </div>
        ))}
        <form
          className="flex"
          onSubmit={(e) => {
            e.preventDefault();
            if (busy) return;
            run(value);
            setValue("");
            setHi(-1);
          }}
        >
          <label htmlFor="tty" className="shrink-0">
            <span className="text-signal">joao</span>
            <span className="text-mint">@jpr</span>
            <span className="text-sky">:~</span>
            <span className="text-dim">$&nbsp;</span>
          </label>
          <input
            id="tty"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                const n = Math.min(hi + 1, hist.length - 1);
                if (hist[n]) { setHi(n); setValue(hist[n]); }
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const n = hi - 1;
                setHi(Math.max(n, -1));
                setValue(n >= 0 ? hist[n] : "");
              } else if (e.key === "Tab") {
                e.preventDefault();
                complete();
              } else if (e.key === "l" && e.ctrlKey) {
                e.preventDefault();
                setLines([]);
              }
            }}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full bg-transparent text-fg caret-mint outline-none focus-visible:outline-none"
            aria-label="Comando"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-px border-t border-line bg-line">
        {["help", "projetos", "log", "iss", "contato"].map((c) => (
          <button
            key={c}
            onClick={(e) => {
              e.stopPropagation();
              if (!busy) run(c);
            }}
            className="flex-1 bg-bg px-3 py-2.5 font-mono text-[11px] text-muted transition-colors hover:bg-mint/[0.06] hover:text-mint"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
