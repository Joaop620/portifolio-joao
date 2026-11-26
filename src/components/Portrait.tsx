"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { BASE } from "@/lib";

/**
 * Retrato recortado (fundo transparente) sobre a página.
 * Atrás dele: uma luz suave que acompanha o cursor e uma trama de pontos que ecoa o globo do topo.
 * Na rolagem, a foto e a luz se movem em velocidades diferentes (parallax).
 */
export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const dotsY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  // Posição da luz (0–100%), suavizada
  const lx = useMotionValue(50);
  const ly = useMotionValue(38);
  const sx = useSpring(lx, { stiffness: 60, damping: 20 });
  const sy = useSpring(ly, { stiffness: 60, damping: 20 });
  const glow = useTransform(
    [sx, sy],
    ([x, y]) => `radial-gradient(42% 38% at ${x}% ${y}%, rgba(235,232,227,0.11), rgba(235,232,227,0.03) 55%, transparent 75%)`,
  );

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    // A luz se desloca só um pouco na direção do cursor
    lx.set(50 + (((e.clientX - r.left) / r.width) * 100 - 50) * 0.35);
    ly.set(38 + (((e.clientY - r.top) / r.height) * 100 - 38) * 0.25);
  };
  const onLeave = () => {
    lx.set(50);
    ly.set(38);
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="relative mx-auto mt-8 w-full max-w-[320px] sm:max-w-[400px] md:mx-0 md:mt-10 lg:max-w-[440px]">
      <motion.div aria-hidden className="absolute -inset-[12%]" style={{ background: glow }} />
      <motion.div
        aria-hidden
        className="absolute -inset-[8%] opacity-50 [mask-image:radial-gradient(closest-side_at_50%_40%,#000,transparent)]"
        style={{
          y: dotsY,
          backgroundImage: "radial-gradient(rgba(235,232,227,0.22) 1px, transparent 1.2px)",
          backgroundSize: "14px 14px",
        }}
      />
      <motion.img
        src={`${BASE}/joao.webp`}
        alt="Retrato de João Crestani"
        width={800}
        height={884}
        loading="lazy"
        decoding="async"
        style={{ y: photoY }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: [0.2, 0, 0, 1] }}
        className="relative block h-auto w-full select-none [mask-image:radial-gradient(ellipse_68%_72%_at_50%_34%,#000_58%,transparent_100%)]"
        draggable={false}
      />
    </div>
  );
}
