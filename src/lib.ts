/** Endereço público do site (usado em sitemap, canônicos e dados estruturados). */
export const SITE = "https://portifolio-joao-zeta.vercel.app";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Ponto subsolar (lat/lon em graus) para um instante. Precisão ~0.5°, suficiente para o terminador. */
export function subsolar(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86400000;
  const g = ((2 * Math.PI) / 365) * (day - 1);
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eot =
    229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const utcMin = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  let lon = -((utcMin + eot) / 4 - 180);
  lon = ((lon + 540) % 360) - 180;
  return { lat: (decl * 180) / Math.PI, lon };
}

export function fmtLat(v: number) {
  return `${Math.abs(v).toFixed(2)}°${v >= 0 ? "N" : "S"}`;
}
export function fmtLon(v: number) {
  return `${Math.abs(v).toFixed(2)}°${v >= 0 ? "E" : "W"}`;
}

/** Elevação do Sol (graus) num ponto, a partir do ponto subsolar. */
export function sunElevation(lat: number, lon: number, date = new Date()) {
  const s = subsolar(date);
  const r = Math.PI / 180;
  const cos =
    Math.sin(lat * r) * Math.sin(s.lat * r) + Math.cos(lat * r) * Math.cos(s.lat * r) * Math.cos((lon - s.lon) * r);
  return 90 - Math.acos(Math.max(-1, Math.min(1, cos))) / r;
}

export function distanceKm(a: [number, number], b: [number, number]) {
  const r = Math.PI / 180;
  const [lat1, lon1] = a, [lat2, lon2] = b;
  const h = Math.sin(((lat2 - lat1) * r) / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Link do WhatsApp montado só no navegador, para o número não aparecer no HTML da página.
 * Retorna null no servidor ou se não houver número configurado.
 */
export function whatsappUrl(encoded: string, message: string) {
  if (typeof window === "undefined" || !encoded) return null;
  try {
    return `https://wa.me/${window.atob(encoded)}?text=${encodeURIComponent(message)}`;
  } catch {
    return null;
  }
}
