// Gera pontos de terra distribuídos de forma uniforme na esfera (espiral de Fibonacci),
// mantendo só os que caem sobre continentes (Natural Earth 1:110m).
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const topo = JSON.parse(readFileSync("node_modules/world-atlas/land-110m.json", "utf8"));
const land = feature(topo, topo.objects.land);

const N = 42000;
const golden = Math.PI * (3 - Math.sqrt(5));
const out = [];
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const theta = golden * i;
  const lat = (Math.asin(y) * 180) / Math.PI;
  let lon = ((theta * 180) / Math.PI) % 360;
  if (lon > 180) lon -= 360;
  if (geoContains(land, [lon, lat])) out.push(+lon.toFixed(2), +lat.toFixed(2));
}
writeFileSync("public/land.json", JSON.stringify(out));
console.log(`${out.length / 2} pontos`);
