"use client";

import { useEffect, useRef } from "react";

type Pt = [number, number];

/*
 * Scroll bilan chiziladigan yo‘g‘on lenta (montajclub.com’dagi lenta, saytning shalfey rangida).
 * Shakl, bo‘lim tepasidan piksellarda:
 *  1) ekranning bir chetidan (ekran tashqarisidan) yuqoridan kirib, uzun egri bilan pastga suzib tushadi;
 *  2) sarlavha ortida bitta katta dumaloq halqa yasaydi: x = C + k·t − Rx·sin t, y = Yb − Ry·(1 + cos t), t ∈ [−π, π]
 *     (cho‘zilgan sikloida — burchaksiz; Rx > k bo‘lgani uchun halqa hosil bo‘ladi);
 *  3) halqadan chiqib, pastga egilib narigi chetdan ekran tashqarisiga ketadi.
 * Kirish va chiqish — Hermite egri chiziqlari; ulanish joyida yo‘nalish bir xil, chiziq sinmaydi.
 */
const RX = 300;
const RY = 185;
const K = 80;

function hermite(p0: Pt, m0: Pt, p1: Pt, m1: Pt, n: number, out: Pt[]) {
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    out.push([
      h00 * p0[0] + h10 * m0[0] + h01 * p1[0] + h11 * m1[0],
      h00 * p0[1] + h10 * m0[1] + h01 * p1[1] + h11 * m1[1],
    ]);
  }
}

const dir = (x: number, y: number, len: number): Pt => {
  const l = Math.hypot(x, y);
  return [(x / l) * len, (y / l) * len];
};

function ribbonPoints(w: number, f: number, cx: number, yb: number, sw: number): Pt[] {
  const rx = RX * f;
  const ry = RY * f;
  const k = K * f;
  const xa = cx - k * Math.PI;
  const xb = cx + k * Math.PI;
  const pts: Pt[] = [];

  const p0: Pt = [-sw * 1.5, yb - 2 * ry * 0.9];
  const p1: Pt = [xa, yb];
  const dIn = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
  pts.push(p0);
  hermite(p0, dir(1, 0.3, dIn), p1, [dIn, 0], 48, pts);

  for (let i = 1; i < 96; i++) {
    const t = -Math.PI + (2 * Math.PI * i) / 96;
    pts.push([cx + k * t - rx * Math.sin(t), yb - ry * (1 + Math.cos(t))]);
  }

  const p2: Pt = [xb, yb];
  const room = w + sw * 1.5 - xb;
  const p3: Pt = [w + sw * 1.5, yb + Math.min(ry * 0.9, room * 0.75)];
  const dOut = Math.hypot(p3[0] - p2[0], p3[1] - p2[1]);
  pts.push(p2);
  hermite(p2, [dOut * 0.8, 0], p3, dir(1, 0.6, dOut * 0.8), 40, pts);
  return pts;
}

/** Centripetal Catmull-Rom → kubik Bezier: nuqtalar orqali uchsiz, silliq egri */
function smoothPath(pts: Pt[]) {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const d1 = Math.sqrt(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]));
    const d2 = Math.sqrt(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]));
    const d3 = Math.sqrt(Math.hypot(p3[0] - p2[0], p3[1] - p2[1]));
    const c1: Pt =
      d1 < 1e-6
        ? p1
        : ([0, 1].map((k) => (d1 * d1 * p2[k] - d2 * d2 * p0[k] + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * p1[k]) / (3 * d1 * (d1 + d2))) as Pt);
    const c2: Pt =
      d3 < 1e-6
        ? p2
        : ([0, 1].map((k) => (d3 * d3 * p1[k] - d2 * d2 * p3[k] + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * p2[k]) / (3 * d3 * (d3 + d2))) as Pt);
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

const unitFor = (w: number) => (w < 640 ? (w * 1.3) / 1000 : Math.min(1100, w) / 1000);
const strokeFor = (w: number) => (w < 640 ? 18 : w < 1024 ? 24 : 30);
/** Chizish scroll’ga bog‘langan: lenta tepasi ekranning 92% balandligida boshlanadi, pastki cheti 62% ga kelganda tugaydi */
const START = 0.92;
const END = 0.62;
/** Ergashish yumshoqligi (ms) va eng katta tezlik (px/ms) — 60/120 Hz’da bir xil */
const EASE_MS = 120;
const SPEED = 2.6;

/**
 * Bo‘lim ichiga qo‘yiladi (bo‘limda `relative isolate` bo‘lishi kerak): lenta bo‘lim foni ustida,
 * lekin matn va kartalar ortida chiziladi, sarlavha ortidan halqa yasab o‘tadi.
 * shape "a" — chapdan kirib o‘ngdan chiqadi, "b" — ko‘zgudagidek.
 */
export default function ScrollRibbon({ shape = "a" }: { shape?: "a" | "b" }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const section = layer?.parentElement;
    if (!layer || !section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flip = shape === "b";

    let svg: SVGSVGElement | null = null;
    let path: SVGPathElement | null = null;
    let key = "";
    let h = 0;
    let total = 1;
    let cur = 0;
    let target = 0;
    let raf = 0;
    let last = 0;

    const targetNow = () => {
      const vh = window.innerHeight;
      const y = layer.getBoundingClientRect().top; // lenta tepasining ekrandagi o‘rni
      return Math.min(1, Math.max(0, (vh * START - y) / (vh * (START - END) + h)));
    };

    const paint = () => {
      if (path) path.style.strokeDashoffset = String(1 - cur);
    };

    const tick = (now: number) => {
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      const diff = target - cur;
      let moving = false;
      if (Math.abs(diff) < 0.0005) cur = target;
      else {
        const max = (SPEED * dt) / total;
        cur += Math.max(-max, Math.min(max, diff * (1 - Math.exp(-dt / EASE_MS))));
        moving = true;
      }
      paint();
      raf = moving ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };

    const onScroll = () => {
      target = targetNow();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const build = () => {
      const w = layer.clientWidth;
      if (!w) return;
      const base = layer.getBoundingClientRect();
      const head = section.querySelector("h2")?.getBoundingClientRect();
      const headTop = head ? head.top - base.top : 200;
      const headH = head ? head.height : 80;
      const sw = strokeFor(w);
      // halqaning pastki nuqtasi — sarlavha o‘rtasidan sal pastda; halqa tepasi bo‘limdan chiqib ketmasin
      const yb = Math.round(headTop + headH * 0.62);
      const f = Math.max(0.3, Math.min(unitFor(w), (yb - sw) / (2 * RY)));
      const cx = w * (w < 640 ? 0.5 : 0.54);
      const next = `${w}|${yb}|${f.toFixed(3)}`;
      if (next === key) return;
      key = next;

      const pts = ribbonPoints(w, f, cx, yb, sw).map(([x, y]) => [flip ? w - x : x, y] as Pt);
      h = Math.ceil(Math.max(...pts.map((p) => p[1])) + sw);
      total = 0;
      for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);

      svg?.remove();
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.setAttribute("width", String(w));
      svg.setAttribute("height", String(h));
      svg.setAttribute("fill", "none");
      svg.style.cssText = "position:absolute;left:0;top:0;display:block;overflow:visible";
      path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", smoothPath(pts));
      path.setAttribute("pathLength", "1");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("stroke-width", String(sw));
      path.setAttribute("class", "ribbon-path");
      path.style.strokeDasharray = "1";
      svg.appendChild(path);
      layer.appendChild(svg);

      target = reduced ? 1 : targetNow();
      cur = reduced ? 1 : Math.min(cur, target);
      paint();
      if (!reduced) onScroll();
    };

    build();
    // eni yoki sarlavha o‘rni o‘zgarsa (shrift yuklandi, telefon burildi) — biroz kutib qayta quriladi
    let rebuild: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(rebuild);
      rebuild = setTimeout(build, 140);
    });
    ro.observe(layer);
    if (!reduced) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    return () => {
      clearTimeout(rebuild);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      svg?.remove();
    };
  }, [shape]);

  return <div ref={layerRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]" />;
}
