"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const KEY = "toast-dismissed";

/**
 * Pastdagi kichik bildirishnoma (montajclub.com’dagi «… hozir buyurtma qabul qilmoqda» g‘oyasi):
 * hero tugab, «Ishlar» bo‘limiga yetganda chiqadi; aloqa formasi ko‘ringanda vaqtincha yashirinadi;
 * yopilsa — shu tashrif davomida qaytib chiqmaydi.
 */
export default function AvailableToast() {
  // null — hali chiqmagan, "in" — ko‘rinib turibdi, "out" — yashirinayapti
  const [state, setState] = useState<null | "in" | "out">(null);
  const [away, setAway] = useState(false); // aloqa bo‘limi ekranda

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {}
    const start = document.getElementById("ishlar");
    const contact = document.getElementById("aloqa");
    let timer: ReturnType<typeof setTimeout> | undefined;

    // «Ishlar» bo‘limi ekranning pastki qismiga kirganda (yoki menyu orqali undan o‘tib ketilganda) chiqadi
    const onScroll = () => {
      if (!start || start.getBoundingClientRect().top > window.innerHeight * 0.7) return;
      window.removeEventListener("scroll", onScroll);
      timer = setTimeout(() => setState("in"), 1200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const hide = new IntersectionObserver((entries) => setAway(entries[0]?.isIntersecting ?? false), {
      rootMargin: "0px 0px -20% 0px",
    });
    if (contact) hide.observe(contact);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      hide.disconnect();
    };
  }, []);

  if (!state) return null;

  const close = () => {
    // kamroq harakat rejimida chiqish animatsiyasi yo‘q — darhol yopiladi
    setState(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? null : "out");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <div
      className="toast"
      data-state={away ? "away" : state}
      role="status"
      onAnimationEnd={(e) => {
        if (state === "out" && e.target === e.currentTarget) setState(null);
      }}
    >
      <span className="toast-avatar">
        <Image src="/images/avatar-v2.webp" alt="" width={48} height={48} className="h-full w-full rounded-full object-cover" />
        <span className="toast-live live-dot" aria-hidden />
      </span>
      <p className="min-w-0 flex-1 text-[15px] leading-snug">
        <span className="font-semibold">{site.name}</span>{" "}
        <span className="text-ink-2">hozir loyihalar qabul qilmoqda</span>
      </p>
      <a href="#aloqa" onClick={close} className="toast-cta" tabIndex={away ? -1 : undefined}>
        Yozish
      </a>
      <button type="button" onClick={close} aria-label="Yopish" className="toast-close" tabIndex={away ? -1 : undefined}>
        <X size={16} aria-hidden />
      </button>
    </div>
  );
}
