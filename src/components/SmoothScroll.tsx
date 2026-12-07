"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/lib/use-reduced-motion";

// Butun sayt sichqoncha g‘ildiragida inersiya bilan silliq aylanadi.
// Sensorli ekranda telefonning o‘z scroll'i qoladi; "kamroq harakat" yoqilgan bo‘lsa — o‘chadi.
export default function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      lerp: 0.085,
      autoRaf: true,
      anchors: { duration: 1.6 },
    });
    return () => lenis.destroy();
  }, [reduced]);

  return null;
}
