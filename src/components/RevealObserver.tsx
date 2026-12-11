"use client";

import { useEffect, useRef } from "react";

// .reveal / .reveal-mask / .reveal-media / .reveal-words / .reveal-letters — ekranga kirganda ochiladi;
// .lit — ekran o‘rtasidan o‘tganda yonadi. Qo‘shimcha: scroll chizig‘i, 3D egilish ([data-tilt]), magnit tugmalar.
export default function RevealObserver() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            reveal.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    const lit = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            lit.unobserve(e.target);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" },
    );
    document
      .querySelectorAll(".reveal, .reveal-mask, .reveal-media, .reveal-words, .reveal-letters")
      .forEach((el) => reveal.observe(el));
    document.querySelectorAll(".lit").forEach((el) => lit.observe(el));

    const off: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn as EventListener, { passive: true });
      off.push(() => el.removeEventListener(type, fn as EventListener));
    };

    // scroll chizig‘i
    const bar = barRef.current;
    let sraf = 0;
    const paint = () => {
      sraf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    on(window, "scroll", () => {
      if (!sraf) sraf = requestAnimationFrame(paint);
    });
    paint();

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (fine && !calm) {
      // 3D egilish
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        on(el, "pointerenter", () => el.classList.add("tilting"));
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        });
        on(el, "pointerleave", () => {
          el.classList.remove("tilting");
          el.style.setProperty("--ry", "0deg");
          el.style.setProperty("--rx", "0deg");
        });
      });
      // magnit tugmalar
      document.querySelectorAll<HTMLElement>(".btn-primary, .btn-peach, [data-magnetic]").forEach((el) => {
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px`);
          el.style.setProperty("--my", `${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px`);
        });
        on(el, "pointerleave", () => {
          el.style.setProperty("--mx", "0px");
          el.style.setProperty("--my", "0px");
        });
      });
    }

    return () => {
      reveal.disconnect();
      lit.disconnect();
      cancelAnimationFrame(sraf);
      off.forEach((f) => f());
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden />;
}
