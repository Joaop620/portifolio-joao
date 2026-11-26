"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export default function LocalTime({ seconds = false }: { seconds?: boolean }) {
  const [now, setNow] = useState<string>("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
      timeZone: profile.timezone,
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);

  return <time className="tabular-nums">{now}</time>;
}
