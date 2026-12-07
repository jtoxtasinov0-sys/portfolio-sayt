"use client";

import { useEffect } from "react";

// .reveal / .reveal-mask / .reveal-media — ekranga kirganda ochiladi; .lit — ekran o‘rtasidan o‘tganda yonadi
export default function RevealObserver() {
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
    document.querySelectorAll(".reveal, .reveal-mask, .reveal-media").forEach((el) => reveal.observe(el));
    document.querySelectorAll(".lit").forEach((el) => lit.observe(el));
    return () => {
      reveal.disconnect();
      lit.disconnect();
    };
  }, []);
  return null;
}
