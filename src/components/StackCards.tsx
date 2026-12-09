"use client";

import { useEffect, useRef } from "react";

export type StackCardItem = { key: string; title: string; text: string };

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Karta tepasi ekranning shu qismidan yuqoriga chiqqanda ochiladi */
const ON_AT = 0.55;

/** Naqsh ranglari: tashqi (siyoh-ko‘k) → ichki (shalfey-yashil) — saytning o‘z ranglari */
const TONES = ["#1b2130", "#1f2a32", "#243536", "#29423c", "#2f5143", "#38614d", "#43735a"];

/**
 * Har karta o‘z geometrik naqshi bilan (montajclub.com savollar bo‘limidagidek):
 * 0 — tik ustunlar, 1 — piramida, 2 — doiralar, 3 — ichma-ich to‘rtburchaklar, 4 — uycha (olti burchak).
 * Ochilganda qatlamlar navbat bilan pastdan ko‘tariladi.
 */
function StackArt({ variant }: { variant: number }) {
  const v = variant % 5;
  const layers = [0, 1, 2, 3, 4];
  const lay = (k: number) => ({ "--k": k }) as React.CSSProperties;
  return (
    <svg className="stack-art" viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax slice" aria-hidden>
      <defs>
        <linearGradient id={`sa-bar-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fae8a" stopOpacity="0" />
          <stop offset="1" stopColor="#7fae8a" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id={`sa-glow-${variant}`} cx="0.7" cy="1" r="0.75">
          <stop offset="0" stopColor="#b5d3b0" stopOpacity="0.4" />
          <stop offset="1" stopColor="#b5d3b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {v === 0 &&
        [0, 1, 2, 3, 4, 5].map((k) => (
          <g key={k} className="sa-layer" style={lay(k)}>
            <rect x={216 + k * 44} y={0} width={44} height={240} fill={`url(#sa-bar-${variant})`} opacity={0.22 + k * 0.14} />
            <rect x={216 + k * 44} y={0} width={1} height={240} fill="#fff" opacity={0.07 + k * 0.02} />
          </g>
        ))}
      {v === 1 &&
        layers.map((k) => {
          const hw = 200 - k * 38;
          return (
            <polygon key={k} className="sa-layer" style={lay(k)} points={`${330 - hw},250 330,${10 + k * 40} ${330 + hw},250`} fill={TONES[k + 1]} />
          );
        })}
      {v === 2 &&
        layers.map((k) => <circle key={k} className="sa-layer" style={lay(k)} cx={340} cy={262} r={215 - k * 40} fill={TONES[k + 1]} />)}
      {v === 3 &&
        layers.map((k) => {
          const w = 320 - k * 54;
          const h = 210 - k * 38;
          return (
            <rect key={k} className="sa-layer" style={lay(k)} x={340 - w / 2} y={262 - h} width={w} height={h} rx={34 - k * 4} fill={TONES[k + 1]} />
          );
        })}
      {v === 4 &&
        layers.map((k) => {
          const w = 175 - k * 30;
          const top = 18 + k * 38;
          const sh = top + (250 - top) * 0.42;
          return (
            <polygon
              key={k}
              className="sa-layer"
              style={lay(k)}
              points={`${340 - w},252 ${340 - w},${sh} 340,${top} ${340 + w},${sh} ${340 + w},252`}
              fill={TONES[k + 1]}
            />
          );
        })}
      <rect width="480" height="240" fill={`url(#sa-glow-${variant})`} />
    </svg>
  );
}

/**
 * Taxlanadigan savol kartalari (montajclub.com’dagi animatsiya, saytning shalfey/siyoh ranglarida).
 * Har karta sticky:
 *  - pastda: och shalfey, biroz torroq, faqat savol va raqam;
 *  - tepasi ekranning ~55% balandligidan o‘tganda `is-on` oladi: och → to‘q siyoh-ko‘kka o‘tadi,
 *    javob ochiladi, o‘ng tomonda naqsh qatlamlari ko‘tariladi; yuqoriga qaytilganda yopiladi;
 *  - tepaga yetgach yopishadi, ustiga keyingisi chiqqanda biroz kichrayib qorayadi (--c, scroll bilan) —
 *    tepada oldingi kartalarning ingichka chetlari taxlanib turadi.
 * Kamroq harakat rejimida hammasi ochiq, animatsiyasiz.
 */
export default function StackCards({ items }: { items: StackCardItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cards = [...el.querySelectorAll<HTMLElement>("[data-stack]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((c) => {
        c.classList.add("is-on");
        c.style.setProperty("--bh", "none");
      });
      return;
    }
    let tops: number[] = [];
    let raf = 0;
    const measure = () => {
      tops = cards.map((c) => parseFloat(getComputedStyle(c.parentElement!).top) || 0);
      // ochiladigan qism balandligi (max-height o‘tishi uchun)
      cards.forEach((c) => {
        const inner = c.querySelector<HTMLElement>("[data-stack-body]")?.firstElementChild as HTMLElement | null;
        if (inner) c.style.setProperty("--bh", `${inner.offsetHeight}px`);
      });
    };
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const rects = cards.map((c) => c.parentElement!.getBoundingClientRect());
      cards.forEach((card, i) => {
        const r = rects[i];
        card.classList.toggle("is-on", r.top < vh * ON_AT);
        const next = rects[i + 1];
        const c = next ? clamp(1 - (next.top - tops[i + 1]) / Math.max(1, r.height)) : 0;
        card.parentElement!.style.setProperty("--c", c.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    // shrift yuklangach matn balandligi o‘zgarishi mumkin
    document.fonts?.ready.then(onResize).catch(() => {});
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // overflow-anchor: none — kartalar ochilganda brauzer scroll’ni «tuzatib» sakratmasin
    <div ref={root} className="stack-list">
      {items.map((it, i) => (
        <div key={it.key} className="stack-item" style={{ "--i": i } as React.CSSProperties}>
          <article data-stack className="stack-card">
            <StackArt variant={i} />
            <div className="flex items-start justify-between gap-6">
              <h3 className="stack-title">{it.title}</h3>
              <span className="stack-num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            {/* ochiladigan qism: yopiq kartada yashirin, ochilganda balandligi bilan birga chiqadi */}
            <div data-stack-body className="stack-body">
              <div>
                <p className="stack-text">{it.text}</p>
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
