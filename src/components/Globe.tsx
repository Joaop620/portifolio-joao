"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { profile } from "@/data/profile";
import { BASE, distanceKm, subsolar } from "@/lib";
import { telemetry } from "@/telemetry";

const R = 1;

function toVec(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

const pointsVert = /* glsl */ `
  uniform float uSize;
  uniform vec3 uSun;
  varying float vLight;
  varying float vFacing;
  void main() {
    vec3 n = normalize(position);
    vLight = dot(n, uSun);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 nv = normalize(normalMatrix * n);
    vFacing = dot(nv, normalize(-mv.xyz));
    gl_PointSize = uSize * (0.55 + 0.45 * max(vFacing, 0.0));
    gl_Position = projectionMatrix * mv;
  }
`;

const pointsFrag = /* glsl */ `
  uniform vec3 uSignal;
  varying float vLight;
  varying float vFacing;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    float day = smoothstep(-0.06, 0.16, vLight);
    vec3 night = vec3(0.27, 0.26, 0.25);
    vec3 noon = vec3(0.93, 0.91, 0.88);
    vec3 col = mix(night, noon, day);
    // faixa do terminador (nascer e pôr do sol)
    float band = exp(-pow(vLight / 0.045, 2.0));
    col = mix(col, uSignal, band * 0.9);
    float a = smoothstep(-0.05, 0.35, vFacing);
    gl_FragColor = vec4(col, a);
  }
`;

const sphereFrag = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float f = 1.0 - max(dot(normalize(vN), normalize(vV)), 0.0);
    vec3 col = vec3(0.045, 0.044, 0.042) + vec3(0.13) * pow(f, 3.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;
const sphereVert = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalMatrix * normal;
    vV = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const arcVert = /* glsl */ `
  attribute float t;
  varying float vT;
  void main() {
    vT = t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const arcFrag = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSignal;
  varying float vT;
  void main() {
    float head = fract(uTime * 0.25);
    float d = head - vT;
    float trail = d >= 0.0 ? exp(-d * 9.0) : 0.0;
    float dash = step(0.5, fract(vT * 60.0));
    float a = 0.22 * dash + trail;
    gl_FragColor = vec4(mix(vec3(0.75), uSignal, 0.35 + 0.65 * trail), a);
  }
`;

export default function Globe() {
  const wrap = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    // 1,5× já fica nítido num globo de pontos e custa bem menos que 2× ou 3× em celulares
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    let lowered = false;
    const labelWidths: number[] = [];
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y";

    // GPU do visitante para a telemetria
    const gl = renderer.getContext();
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const gpu = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER));
    telemetry.set({ gpu: gpu.replace(/^ANGLE \((.*)\)$/, "$1").replace(/, or similar/i, "").slice(0, 64) });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 4.2);

    const globe = new THREE.Group();
    scene.add(globe);

    const signal = new THREE.Color("#ff5a1f");
    const sunU = { value: new THREE.Vector3(1, 0, 0) };

    // Esfera base com borda (fresnel)
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.995, 96, 96),
      new THREE.ShaderMaterial({ vertexShader: sphereVert, fragmentShader: sphereFrag }),
    );
    globe.add(sphere);

    // Graticule de 15 em 15 graus
    const grat: number[] = [];
    const rg = R * 1.001;
    for (let lat = -75; lat <= 75; lat += 15) {
      for (let lon = -180; lon < 180; lon += 3) {
        const a = toVec(lat, lon, rg), b = toVec(lat, lon + 3, rg);
        grat.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    for (let lon = -180; lon < 180; lon += 15) {
      for (let lat = -90; lat < 90; lat += 3) {
        const a = toVec(lat, lon, rg), b = toVec(lat + 3, lon, rg);
        grat.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    const gratGeo = new THREE.BufferGeometry();
    gratGeo.setAttribute("position", new THREE.Float32BufferAttribute(grat, 3));
    globe.add(new THREE.LineSegments(gratGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.04 })));

    // Pontos dos continentes
    const pointsMat = new THREE.ShaderMaterial({
      vertexShader: pointsVert,
      fragmentShader: pointsFrag,
      transparent: true,
      depthWrite: false,
      uniforms: { uSize: { value: 2.3 * dpr }, uSun: sunU, uSignal: { value: signal } },
    });
    fetch(`${BASE}/land.json`)
      .then((r) => r.json())
      .then((arr: number[]) => {
        const pos = new Float32Array((arr.length / 2) * 3);
        for (let i = 0; i < arr.length; i += 2) {
          const v = toVec(arr[i + 1], arr[i], R * 1.002);
          pos.set([v.x, v.y, v.z], (i / 2) * 3);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        globe.add(new THREE.Points(g, pointsMat));
        telemetry.set({ points: arr.length / 2 });
      })
      .catch(() => {});

    // Marcadores
    const places = [
      { lat: profile.geo.lat, lon: profile.geo.lon, home: true },
      ...profile.connections.map((c) => ({ lat: c.lat, lon: c.lon, home: false })),
    ];
    const rings: THREE.Mesh[] = [];
    const anchors: THREE.Vector3[] = [];
    for (const p of places) {
      const v = toVec(p.lat, p.lon, R * 1.004);
      anchors.push(v);
      const dot = new THREE.Mesh(
        new THREE.CircleGeometry(p.home ? 0.014 : 0.01, 24),
        new THREE.MeshBasicMaterial({ color: p.home ? signal : 0xebe8e3 }),
      );
      dot.position.copy(v);
      dot.lookAt(v.clone().multiplyScalar(2));
      globe.add(dot);
      if (p.home) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.02, 0.024, 48),
          new THREE.MeshBasicMaterial({ color: signal, transparent: true, side: THREE.DoubleSide }),
        );
        ring.position.copy(v);
        ring.lookAt(v.clone().multiplyScalar(2));
        globe.add(ring);
        rings.push(ring);
      }
    }

    // Arcos (grande círculo elevado)
    const arcMat = new THREE.ShaderMaterial({
      vertexShader: arcVert,
      fragmentShader: arcFrag,
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uSignal: { value: signal } },
    });
    for (const c of profile.connections) {
      const a = toVec(profile.geo.lat, profile.geo.lon).normalize();
      const b = toVec(c.lat, c.lon).normalize();
      const steps = 160;
      const pos: number[] = [], ts: number[] = [];
      const omega = a.angleTo(b);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const v = a.clone().multiplyScalar(Math.sin((1 - t) * omega)).add(b.clone().multiplyScalar(Math.sin(t * omega))).divideScalar(Math.sin(omega));
        v.multiplyScalar(R * (1.004 + Math.sin(Math.PI * t) * 0.22));
        pos.push(v.x, v.y, v.z);
        ts.push(t);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("t", new THREE.Float32BufferAttribute(ts, 1));
      globe.add(new THREE.Line(g, arcMat));
    }

    // ISS ao vivo (api.wheretheiss.at): posição a cada 5 s e trajetória de ±45 min
    const ISS_R = R * 1.066; // 420 km de altitude em escala
    const issPos = new THREE.Vector3();
    const issTarget = new THREE.Vector3();
    let issReady = false;
    const issMesh = new THREE.Points(
      new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0], 3)),
      new THREE.PointsMaterial({ color: 0xebe8e3, size: 4.5 * dpr, sizeAttenuation: false }),
    );
    issMesh.visible = false;
    globe.add(issMesh);
    const trackMat = new THREE.ShaderMaterial({
      vertexShader: arcVert,
      fragmentShader: /* glsl */ `
        varying float vT;
        void main() {
          float a = vT < 0.5 ? vT * 2.0 : (1.0 - vT) * 2.0;
          float dash = step(0.4, fract(vT * 90.0));
          gl_FragColor = vec4(vec3(0.92), (0.05 + 0.3 * a) * dash);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    const track = new THREE.Line(new THREE.BufferGeometry(), trackMat);
    globe.add(track);
    anchors.push(issPos);

    const slerpLatLon = (a: THREE.Vector3, b: THREE.Vector3, t: number) => {
      const om = a.angleTo(b) || 1e-6;
      return a.clone().multiplyScalar(Math.sin((1 - t) * om)).add(b.clone().multiplyScalar(Math.sin(t * om))).divideScalar(Math.sin(om));
    };
    let issTimer = 0, trackTimer = 0;
    const pollIss = async () => {
      try {
        const r = await fetch("https://api.wheretheiss.at/v1/satellites/25544");
        if (!r.ok) throw 0;
        const d = await r.json();
        issTarget.copy(toVec(d.latitude, d.longitude, ISS_R));
        if (!issReady) issPos.copy(issTarget);
        issReady = true;
        issMesh.visible = true;
        telemetry.set({ iss: { lat: d.latitude, lon: d.longitude, alt: d.altitude, vel: d.velocity } });
      } catch {}
    };
    const pollTrack = async () => {
      try {
        const now = Math.floor(Date.now() / 1000);
        const ts = Array.from({ length: 10 }, (_, i) => now - 2700 + i * 600);
        const r = await fetch(`https://api.wheretheiss.at/v1/satellites/25544/positions?timestamps=${ts.join(",")}`);
        if (!r.ok) throw 0;
        const arr: { latitude: number; longitude: number }[] = await r.json();
        const ctrl = arr.map((p) => toVec(p.latitude, p.longitude, 1).normalize());
        const pos: number[] = [], tt: number[] = [];
        const seg = 24;
        for (let i = 0; i < ctrl.length - 1; i++) {
          for (let j = 0; j < seg; j++) {
            const v = slerpLatLon(ctrl[i], ctrl[i + 1], j / seg).multiplyScalar(ISS_R);
            pos.push(v.x, v.y, v.z);
            tt.push((i + j / seg) / (ctrl.length - 1));
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("t", new THREE.Float32BufferAttribute(tt, 1));
        track.geometry.dispose();
        track.geometry = g;
      } catch {}
    };
    pollIss();
    pollTrack();
    issTimer = window.setInterval(pollIss, 5000);
    trackTimer = window.setInterval(pollTrack, 300000);

    // Orientação inicial: Atlântico Sul / América do Sul de frente
    const rot = { yaw: THREE.MathUtils.degToRad(-90 - -40), pitch: THREE.MathUtils.degToRad(8), vYaw: 0, vPitch: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Arrastar para girar
    let dragging = false, lx = 0, ly = 0, idle = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      rot.vYaw = (e.clientX - lx) * 0.005;
      rot.vPitch = (e.clientY - ly) * 0.005;
      lx = e.clientX;
      ly = e.clientY;
      idle = 0;
    };
    const up = () => {
      dragging = false;
      el.style.cursor = "";
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    const resize = () => {
      labelWidths.length = 0;
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const updateSun = () => {
      const s = subsolar();
      sunU.value.copy(toVec(s.lat, s.lon).normalize());
    };
    updateSun();
    const sunTimer = setInterval(updateSun, 30000);

    const clock = new THREE.Clock();
    let frames = 0, acc = 0, raf = 0, slow = 0, since = 0;
    // Aparelhos modestos ou em economia de dados: 30 quadros por segundo bastam para a rotação lenta
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const modest = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || !!nav.connection?.saveData;
    let minFrame = modest ? 1 / 30 : 0;
    const tmp = new THREE.Vector3();
    const camDir = new THREE.Vector3();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const raw = clock.getDelta();
      if (!visible) return;
      since += raw;
      if (since < minFrame) return;
      const dt = Math.min(since, 0.05);
      since = 0;

      idle += dt;
      if (!dragging) {
        rot.vYaw *= 0.94;
        rot.vPitch *= 0.94;
        if (!reduced && idle > 1.5) rot.yaw += dt * 0.05;
      }
      rot.yaw += rot.vYaw;
      rot.pitch = THREE.MathUtils.clamp(rot.pitch + rot.vPitch, -0.9, 0.9);
      globe.rotation.set(rot.pitch, rot.yaw, 0, "XYZ");

      const t = clock.elapsedTime;
      arcMat.uniforms.uTime.value = t;
      if (issReady) {
        issPos.lerp(issTarget, 0.04);
        issPos.setLength(ISS_R);
        (issMesh.geometry.attributes.position as THREE.BufferAttribute).setXYZ(0, issPos.x, issPos.y, issPos.z);
        issMesh.geometry.attributes.position.needsUpdate = true;
      }
      // Aproximação inicial da câmera
      const intro = reduced ? 1 : Math.min(t / 2.2, 1);
      camera.position.z = 4.2 + (1 - (1 - Math.pow(1 - intro, 4))) * 5;
      for (const r of rings) {
        const k = (t * 0.6) % 1;
        r.scale.setScalar(1 + k * 3);
        (r.material as THREE.MeshBasicMaterial).opacity = 1 - k;
      }

      renderer.render(scene, camera);

      // Rótulos HTML presos aos marcadores
      const w = el.clientWidth, h = el.clientHeight;
      camera.getWorldDirection(camDir);
      anchors.forEach((a, i) => {
        const node = labels.current[i];
        if (!node) return;
        tmp.copy(a).applyMatrix4(globe.matrixWorld);
        const facing = tmp.clone().normalize().dot(camera.position.clone().normalize());
        tmp.project(camera);
        const px = ((tmp.x + 1) / 2) * w;
        node.style.transform = `translate(${px}px, ${((1 - tmp.y) / 2) * h}px)`;
        // Troca o rótulo de lado só se ele não couber à direita do ponto.
        // A largura é medida uma vez (ler offsetWidth a cada quadro força o navegador a recalcular o layout).
        const lw = (labelWidths[i] ||= (node.firstElementChild as HTMLElement | null)?.offsetWidth || 120);
        const side = px + lw + 24 > w ? "left" : "right";
        if (node.dataset.side !== side) node.dataset.side = side;
        const op = facing > 0.15 && (i < anchors.length - 1 || issReady) ? "1" : "0";
        if (node.style.opacity !== op) node.style.opacity = op;
      });

      frames++;
      acc += dt;
      if (acc >= 0.5) {
        const fps = frames / acc;
        telemetry.set({ fps: Math.round(fps) });
        // Aparelho com dificuldade: baixa a resolução do globo uma vez
        slow = fps < (minFrame ? 24 : 40) ? slow + 1 : 0;
        if (slow >= 4 && !lowered) {
          lowered = true;
          minFrame = 1 / 30;
          if (dpr > 1) {
            renderer.setPixelRatio(1);
            resize();
          }
        }
        frames = 0;
        acc = 0;
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(sunTimer);
      clearInterval(issTimer);
      clearInterval(trackTimer);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const tags = [
    { code: "Ji-Paraná", label: "Rondônia, Brasil", color: "border-signal text-signal" },
    ...profile.connections.map((c) => ({
      code: "Viana do Castelo",
      label: `${c.project}, ${Math.round(distanceKm([profile.geo.lat, profile.geo.lon], [c.lat, c.lon])).toLocaleString("pt-BR")} km`,
      color: "border-line text-fg",
    })),
    { code: "ISS", label: "Estação Espacial, posição atual", color: "border-line text-fg" },
  ];

  return (
    <div ref={wrap} className="absolute inset-0 cursor-grab" aria-label="Globo interativo mostrando Ji-Paraná e a linha dia/noite atual">
      {tags.map((t, i) => (
        <div
          key={t.code}
          ref={(n) => {
            labels.current[i] = n;
          }}
          className="group pointer-events-none absolute top-0 left-0 z-10 opacity-0 transition-opacity duration-300"
        >
          <div className={`translate-x-4 -translate-y-1/2 border-l bg-bg/75 py-0.5 pr-2 pl-2 text-[11px] leading-tight whitespace-nowrap group-data-[side=left]:-translate-x-[calc(100%+1rem)] group-data-[side=left]:border-r group-data-[side=left]:border-l-0 group-data-[side=left]:text-right ${t.color.split(" ")[0]}`}>
            <span className={t.color.split(" ")[1]}>{t.code}</span>
            <span className="hidden text-muted sm:block">{t.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
