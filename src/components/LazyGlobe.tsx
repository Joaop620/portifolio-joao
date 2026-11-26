"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// O Three.js é o maior pacote do site. Ele só é baixado depois que o resto da página carregou,
// para o texto e os botões aparecerem primeiro em conexões lentas.
const Globe = dynamic(() => import("./Globe"), { ssr: false });

export default function LazyGlobe() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const start = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) idle = ric(() => setReady(true), { timeout: 1500 });
      else timer = window.setTimeout(() => setReady(true), 200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idle && cic) cic(idle);
      clearTimeout(timer);
    };
  }, []);

  return ready ? <Globe /> : null;
}
