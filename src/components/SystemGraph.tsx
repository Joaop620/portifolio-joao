"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/data/profile";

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
  // Acorda a animação de fora (quando o destaque muda pela lista)
  const wakeRef = useRef<() => void>(() => {});
  useEffect(() => wakeRef.current(), [active]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sans = getComputedStyle(document.body).fontFamily;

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
    const FG = "#ebe8e3", MUTED = "#9a958d", SIGNAL = "#f25c26";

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
        ctx.globalAlpha = on ? 0.9 : focus ? 0.05 : 0.14;
        ctx.strokeStyle = on ? SIGNAL : FG;
        ctx.lineWidth = on ? 1.3 : 1;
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
        const hot = !!focus && lit.has(n);
        ctx.globalAlpha = alpha;
        if (n.kind === "p") {
          const s = n === focus ? 9 : 7;
          ctx.fillStyle = n === focus ? SIGNAL : FG;
          ctx.fillRect(n.x - s / 2, n.y - s / 2, s, s);
          ctx.font = `500 13px ${sans}`;
          ctx.fillStyle = FG;
          ctx.fillText(n.label, n.x + 11, n.y);
        } else {
          ctx.strokeStyle = hot ? SIGNAL : MUTED;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 3.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.font = `12px ${sans}`;
          ctx.fillStyle = hot ? FG : MUTED;
          ctx.fillText(n.label, n.x + 9, n.y);
        }
        ctx.globalAlpha = 1;
      }
    };

    // Pré-aquecimento da simulação para não abrir "explodindo"
    for (let i = 0; i < 260; i++) step();

    // Só anima enquanto algo muda: depois de acomodado, o grafo fica parado até a próxima interação
    // budget: quadros restantes. Cada interação renova; sem interação, para em ~4 s no máximo
    let budget = 0;
    const loop = () => {
      raf = 0;
      if (!visible) return;
      step();
      draw();
      const energy = nodes.reduce((a, n) => a + Math.abs(n.vx) + Math.abs(n.vy), 0) / nodes.length;
      budget = drag ? 240 : energy < 0.01 ? Math.min(budget, 1) - 1 : budget - 1;
      if (budget > 0) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      budget = 240;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    wakeRef.current = wake;
    canvas.addEventListener("pointermove", wake);
    canvas.addEventListener("pointerdown", wake);
    canvas.addEventListener("pointerleave", wake);
    const io2 = new IntersectionObserver(([e]) => e.isIntersecting && wake());
    io2.observe(canvas);
    window.addEventListener("resize", wake);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      ro.disconnect();
      io.disconnect();
      io2.disconnect();
      window.removeEventListener("resize", wake);
      canvas.removeEventListener("pointermove", wake);
      canvas.removeEventListener("pointerdown", wake);
      canvas.removeEventListener("pointerleave", wake);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="h-full w-full touch-pan-y" aria-label="Grafo interativo ligando cada projeto às tecnologias usadas" />;
}
