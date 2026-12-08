"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Bitta kadr (burilishsiz). Bir nechta nom berilsa — scroll bilan piksel o‘tishi ishlaydi. "-sm" — telefon uchun
const FRAMES = ["front"];
const TOP_FROM = [228, 235, 224]; // #e4ebe0
const TOP_TO = [184, 201, 179]; // #b8c9b3 — fotodagi shalfey
const MAX_PIXEL = 26; // o‘tish paytidagi eng katta piksel (CSS px)
const FRONT_AT = 0.62; // shu nuqtadan keyin faktlar chiqadi

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// barqaror ekran balandligi (layout'dagi skript qo‘yadi): manzil paneli yig‘ilganda o‘zgarmaydi
const stableVH = () => {
  const v = parseFloat(document.documentElement.style.getPropertyValue("--vh"));
  return v > 0 ? v * 100 : window.innerHeight;
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

// Harflar o‘z qatori (niqob) ortidan navbat bilan ko‘tariladi; --n — gradient so‘z bo‘ylab yoyilishi uchun
function Wordmark({ text }: { text: string }) {
  const chars = [...text];
  return (
    <span aria-hidden className="wm-stretch">
      <span className="wm-line">
        {chars.map((ch, idx) => (
          <span key={idx} className="wm-char" style={{ "--i": idx, "--n": chars.length } as React.CSSProperties}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}

// mijozlar fikri: uchta kichik avatar (haqiqiy fikr egalari)
function ProofStack() {
  return (
    <span className="proof-stack flex -space-x-2" aria-hidden>
      <Image src="/images/reviews/tayyor-logo.webp" alt="" width={28} height={28} className="h-7 w-7 rounded-full" />
      <Image src="/images/reviews/fikr-video-poster.webp" alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
      <span className="avatar-initials grid h-7 w-7 place-items-center rounded-full text-[10px] font-semibold">FZ</span>
      <span
        className="avatar-initials grid h-7 w-7 place-items-center rounded-full text-[10px] font-semibold"
        style={{ background: "linear-gradient(160deg, #e9cf8f, #a5803b)" }}
      >
        NA
      </span>
    </span>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [front, setFront] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;
    const ctx = canvas.getContext("2d");
    const off = document.createElement("canvas");
    const octx = off.getContext("2d");
    if (!ctx || !octx) return;

    // kerakli piksel soniga qarab: kompyuter — 1800px, telefon — 1200px
    const needPx = Math.max(canvas.clientWidth, canvas.clientHeight) * Math.min(window.devicePixelRatio || 1, 3);
    const suffix = needPx > 1300 ? "" : "-sm";
    const imgs = FRAMES.map((name) => {
      const im = new window.Image();
      im.decoding = "async";
      im.src = `/images/hero/${name}${suffix}.webp`;
      return im;
    });

    let alive = true;
    let raf = 0;
    let dpr = 1;
    let W = 1;
    let H = 1;
    let loaded = false;
    let lastFront = false;

    let drawn = ""; // oxirgi chizilgan holat: o‘zgarmagan bo‘lsa canvas qayta chizilmaydi

    // o‘lcham haqiqatan o‘zgarganda gina: canvas.width berilsa, u tozalanadi
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      // clientWidth — transform (orqaga ketish effekti) ta’sir qilmaydigan asl o‘lcham
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (w === W && h === H) return false;
      W = w;
      H = h;
      canvas.width = W;
      canvas.height = H;
      drawn = "";
      return true;
    };

    const progress = () => {
      const r = section.getBoundingClientRect();
      const total = r.height - stableVH();
      return total > 0 ? clamp(-r.top / total) : 0;
    };

    // keyingi qora varaq ko‘tarilganda hero karta kabi orqaga ketadi
    const exitProgress = () => {
      const next = section.nextElementSibling;
      if (!next) return 0;
      const vh = stableVH();
      return clamp((vh - next.getBoundingClientRect().top) / (0.45 * vh));
    };

    const draw = () => {
      raf = 0;
      if (!alive) return;
      const p = progress();

      const k = smooth(0, 0.8, p);
      const top = TOP_FROM.map((c, i) => Math.round(lerp(c, TOP_TO[i], k))).join(" ");
      stage.style.setProperty("--hero-top", `rgb(${top})`);
      stage.style.setProperty("--p", p.toFixed(4));
      stage.style.setProperty("--exit", smooth(0, 1, exitProgress()).toFixed(4));

      const isFront = p > FRONT_AT;
      if (isFront !== lastFront) {
        lastFront = isFront;
        setFront(isFront);
      }
      if (!loaded) return;

      // qaysi ikki kadr orasidamiz
      const last = FRAMES.length - 1;
      const turn = smooth(0.03, 0.6, p) * last;
      const i = Math.min(Math.floor(turn), Math.max(0, last - 1));
      const te = last ? smooth(0.18, 0.82, turn - i) : 0;
      const burst = Math.sin(Math.PI * te);

      const pxCss = Math.max(1, 1 + MAX_PIXEL * burst);

      // kadr o‘zgarmagan — qayta chizish shart emas (scroll paytida telefonni yuklamaydi)
      const key = `${W}x${H}|${i}|${te.toFixed(3)}|${pxCss.toFixed(2)}`;
      if (key === drawn) return;
      drawn = key;

      const A = imgs[i];
      const B = imgs[Math.min(i + 1, last)];
      ctx.clearRect(0, 0, W, H);

      if (pxCss < 1.05) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        if (te < 1) {
          ctx.globalAlpha = 1 - te;
          ctx.drawImage(A, 0, 0, W, H);
        }
        if (te > 0) {
          ctx.globalAlpha = te;
          ctx.drawImage(B, 0, 0, W, H);
        }
        ctx.globalAlpha = 1;
      } else {
        // piksel effekti: kichik o‘lchamda chizib, keskin kattalashtiramiz
        const px = pxCss * dpr;
        const sw = Math.max(1, Math.round(W / px));
        const sh = Math.max(1, Math.round(H / px));
        if (off.width !== sw || off.height !== sh) {
          off.width = sw;
          off.height = sh;
        }
        octx.clearRect(0, 0, sw, sh);
        octx.imageSmoothingEnabled = true;
        octx.globalAlpha = 1 - te;
        octx.drawImage(A, 0, 0, sw, sh);
        octx.globalAlpha = te;
        octx.drawImage(B, 0, 0, sw, sh);
        octx.globalAlpha = 1;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(off, 0, 0, sw, sh, 0, 0, W, H);
      }

    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    Promise.all(imgs.map((im) => im.decode().catch(() => undefined))).then(() => {
      if (!alive) return;
      loaded = true;
      setReady(true);
      schedule();
    });

    resize();
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    // o‘lcham o‘zgarsa — shu zahoti qayta chizamiz: tozalangan (bo‘sh) canvas ekranga chiqmasin
    const ro = new ResizeObserver(() => {
      if (!resize()) return;
      cancelAnimationFrame(raf);
      draw();
    });
    ro.observe(canvas);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      ro.disconnect();
    };
  }, [reduced]);

  const showFacts = reduced || front;

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Bosh qism"
      className={reduced ? "relative" : "hero-scroll relative"}
    >
      <div ref={stageRef} className="hero-stage sticky top-0 overflow-hidden">
        <div className="hero-card absolute inset-0">
          {/* katta sarlavha — gavdaning orqasida, bitta qator */}
          <h1 className="hero-wordmark wordmark absolute inset-x-0 z-0 text-center text-ink">
            <span className="sr-only">
              {site.name} — {site.role}
            </span>
            <Wordmark text={hero.wordmark} />
          </h1>

          {/* portret */}
          <div className="hero-portrait absolute left-1/2 z-10 -translate-x-1/2">
            {reduced ? (
              <Image
                src="/images/hero/front.webp"
                alt={`${site.name} — ${site.role}`}
                fill
                priority
                sizes="(min-width: 1024px) 96vh, 150vw"
                className="object-contain object-bottom"
              />
            ) : (
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`${site.name} — ${site.role}`}
                className={`portrait-in h-full w-full ${ready ? "on" : ""}`}
              />
            )}
          </div>

          {/* telefonda matn ostidagi parda */}
          <div className="hero-scrim pointer-events-none absolute inset-x-0 bottom-0 z-20 lg:hidden" aria-hidden />

          {/* matn va tugmalar */}
          <div className="absolute inset-x-5 bottom-6 z-30 mx-auto max-w-[520px] text-center lg:inset-x-auto lg:bottom-10 lg:left-10 lg:mx-0 lg:max-w-[360px] lg:text-left xl:max-w-[430px]">
            <div className="fade-up hidden flex-wrap items-center gap-2 lg:flex" style={{ animationDelay: "1.1s" }}>
              <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-[13px]">
                <span className="live-dot h-2 w-2 rounded-full bg-live" />
                {hero.status}
              </span>
              <a
                href="#fikrlar"
                className="group inline-flex items-center gap-2 rounded-full glass py-1 pl-1 pr-3 text-[13px] transition-colors hover:bg-white/80"
              >
                <ProofStack />
                {hero.proof}
                <ArrowRight size={13} className="transition-transform duration-500 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
            <p className="fade-up text-[17px] leading-snug text-ink-2 lg:mt-4 lg:text-base" style={{ animationDelay: "1.25s" }}>
              {hero.lead}
            </p>
            <div className="fade-up mt-5 flex flex-wrap justify-center gap-2 lg:justify-start" style={{ animationDelay: "1.4s" }}>
              <a href="#aloqa" className="btn btn-primary">
                {hero.primaryCta}
                <ArrowRight size={16} aria-hidden />
              </a>
              <a href="#ishlar" className="btn btn-ghost hidden lg:inline-flex">
                {hero.secondaryCta}
              </a>
              <a href="#fikrlar" className="btn btn-ghost gap-2.5 pl-1.5 lg:hidden">
                <ProofStack />
                {hero.proofShort}
              </a>
            </div>
          </div>

          {/* o‘ng past: yuz kameraga burilganda faktlar chiqadi, ostida «Pastga» */}
          <div className="absolute bottom-10 right-10 z-30 hidden flex-col items-end gap-8 lg:flex">
            <div className="flex gap-10" aria-hidden={!showFacts}>
              {hero.facts.map((f, idx) => (
                <div
                  key={f.label}
                  className={`fact text-right ${showFacts ? "on" : ""}`}
                  style={{ transitionDelay: `${idx * 120}ms` }}
                >
                  <div className="headline text-6xl tabular-nums">{f.value}</div>
                  <span className={`fact-line ml-auto mt-3 block h-px w-full origin-right bg-ink/25`} />
                  <div className="label mt-3 max-w-[150px] text-ink-2">{f.label}</div>
                </div>
              ))}
            </div>
            <div className="fade-up flex items-center gap-3" style={{ animationDelay: "1.6s" }} aria-hidden>
              <span className="label text-ink-2">Pastga</span>
              <span className="scroll-line h-10 w-px bg-ink/20" />
              <ArrowDown size={14} className="text-ink-2" />
            </div>
          </div>

          {/* orqaga ketayotganda qorong‘ilashadi */}
          <div className="hero-veil pointer-events-none absolute inset-0 z-40 bg-navy" aria-hidden />
        </div>
      </div>
    </section>
  );
}
