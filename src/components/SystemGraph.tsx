"use client";

import { useEffect, useRef } from "react";
import { projects, stack, palette } from "@/data/profile";

type Node = { id: string; kind: "p" | "t"; label: string; x: number; y: number; vx: number; vy: number; pi?: number; fixed?: boolean };

/**
 * Grafo projetos ↔ tecnologias com simulação de forças própria (repulsão, molas, gravidade).
 * Nós podem ser arrastados. O destaque é sincronizado com a lista de projetos.
 */
export default function SystemGraph({ active, onActive }: { active: number | null; onActive: (i: number | null) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const cb = useRef(onActive);
  cb.current = onActive;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sans = getComputedStyle(document.body).fontFamily;
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono") || "monospace";

    const techs = Array.from(new Set(projects.flatMap((p) => p.stack)));
    const nodes: Node[] = [
      ...projects.map((p, i) => ({ id: `p${i}`, kind: "p" as const, label: p.title, x: 0, y: 0, vx: 0, vy: 0, pi: i })),
      ...techs.map((t) => ({ id: `t:${t}`, kind: "t" as const, label: t, x: 0, y: 0, vx: 0, vy: 0 })),
    ];
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const edges = projects.flatMap((p, i) => p.stack.map((t) => [byId.get(`p${i}`)!, byId.get(`t:${t}`)!] as const));

    const resize = () => {
      const first = w === 0;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) {
        nodes.forEach((n, i) => {
          const a = (i / nodes.length) * Math.PI * 2;
          const r = n.kind === "p" ? Math.min(w, h) * 0.38 : Math.min(w, h) * 0.15;
          n.x = w / 2 + Math.cos(a) * r;
          n.y = h / 2 + Math.sin(a) * r;
        });
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let hover: Node | null = null;
    let drag: Node | null = null;
    const mouse = { x: -1, y: -1 };

    const pick = (x: number, y: number) => {
      let best: Node | null = null, bd = 22 * 22;
      for (const n of nodes) {
        const d = (n.x - x) ** 2 + (n.y - y) ** 2;
        if (d < bd) { bd = d; best = n; }
      }
      return best;
    };
    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = pos(e);
      mouse.x = p.x;
      mouse.y = p.y;
      if (drag) {
        drag.x = p.x;
        drag.y = p.y;
        return;
      }
      const n = pick(p.x, p.y);
      if (n !== hover) {
        hover = n;
        canvas.style.cursor = n ? "pointer" : "default";
        cb.current(n?.kind === "p" ? n.pi! : null);
      }
    };
    const onDown = (e: PointerEvent) => {
      const p = pos(e);
      drag = pick(p.x, p.y);
      if (drag) {
        drag.fixed = true;
        canvas.setPointerCapture(e.pointerId);
      }
    };
    const onUp = () => {
      if (drag) drag.fixed = false;
      drag = null;
    };
    const onLeave = () => {
      hover = null;
      cb.current(null);
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    const neighbors = (n: Node | null) => {
      const s = new Set<Node>();
      if (!n) return s;
      s.add(n);
      for (const [a, b] of edges) {
        if (a === n) s.add(b);
        if (b === n) s.add(a);
      }
      return s;
    };

    let raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    // Cor de cada nó: projetos com a cor da própria marca, tecnologias pela categoria
    const groupColor = [palette.sky, palette.mint, palette.sun, palette.lime];
    const techColor = (label: string) => {
      const g = stack.findIndex((x) => x.items.some((i) => i.toLowerCase() === label.toLowerCase()));
      return g >= 0 ? groupColor[g] : "#8b91a3";
    };
    const colorOf = (n: Node) => (n.kind === "p" ? projects[n.pi!].color : techColor(n.label));

    const step = () => {
      // Repulsão
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let d2 = dx * dx + dy * dy || 0.01;
          const f = 2600 / d2;
          const d = Math.sqrt(d2);
          dx /= d; dy /= d;
          a.vx -= dx * f; a.vy -= dy * f;
          b.vx += dx * f; b.vy += dy * f;
        }
      }
      // Molas
      const rest = Math.min(w, h) * 0.2;
      for (const [a, b] of edges) {
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = (d - rest) * 0.004;
        a.vx += (dx / d) * f; a.vy += (dy / d) * f;
        b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      }
      // Gravidade ao centro + integração
      for (const n of nodes) {
        n.vx += (w / 2 - n.x) * 0.0012;
        n.vy += (h / 2 - n.y) * 0.0018;
        if (n.fixed) { n.vx = n.vy = 0; continue; }
        n.vx *= 0.86; n.vy *= 0.86;
        n.x = Math.max(30, Math.min(w - 120, n.x + n.vx));
        n.y = Math.max(20, Math.min(h - 20, n.y + n.vy));
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const focus = hover ?? (activeRef.current != null ? byId.get(`p${activeRef.current}`)! : null);
      const lit = neighbors(focus);

      for (const [a, b] of edges) {
        const on = focus && lit.has(a) && lit.has(b) && (a === focus || b === focus);
        ctx.globalAlpha = on ? 0.95 : focus ? 0.05 : 0.16;
        ctx.strokeStyle = colorOf(a);
        ctx.lineWidth = on ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const on = !focus || lit.has(n);
        const alpha = on ? 1 : 0.22;
        const c = colorOf(n);
        ctx.globalAlpha = alpha;
        if (n.kind === "p") {
          const s = n === focus ? 10 : 7;
          if (n === focus) {
            ctx.globalAlpha = 0.25;
            ctx.fillStyle = c;
            ctx.fillRect(n.x - 9, n.y - 9, 18, 18);
            ctx.globalAlpha = 1;
          }
          ctx.fillStyle = c;
          ctx.fillRect(n.x - s / 2, n.y - s / 2, s, s);
          ctx.font = `500 12px ${sans}`;
          ctx.fillStyle = "#eceef4";
          ctx.fillText(n.label, n.x + 11, n.y);
        } else {
          ctx.strokeStyle = c;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4, 0, Math.PI * 2);
          ctx.stroke();
          if (focus && lit.has(n)) {
            ctx.fillStyle = c;
            ctx.fill();
          }
          ctx.font = `10px ${mono}, monospace`;
          ctx.fillStyle = c;
          ctx.fillText(n.label.toUpperCase(), n.x + 9, n.y);
        }
        ctx.globalAlpha = 1;
      }
    };

    // Pré-aquecimento da simulação para não abrir "explodindo"
    for (let i = 0; i < 260; i++) step();

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      step();
      draw();
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="h-full w-full touch-none" aria-label="Grafo interativo ligando cada projeto às tecnologias usadas" />;
}
