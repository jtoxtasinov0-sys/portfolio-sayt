"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

// 3D ofis sayt ichida, faqat ko‘rish uchun: oyna `inert` — bosish, yozish, fokus ishlamaydi.
export default function OfficeViewer({
  src,
  title,
  className,
  ariaLabel,
  children,
}: {
  src: string;
  title: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-label={ariaLabel}>
        {children}
      </button>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex flex-col bg-navy/95 p-3 backdrop-blur md:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4 text-paper">
              <span className="label text-paper/70">Faqat ko‘rish uchun</span>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="btn bg-paper text-ink"
              >
                Yopish
                <X size={16} aria-hidden />
              </button>
            </div>
            <div inert className="relative flex-1 overflow-hidden rounded-[20px] bg-black">
              <iframe
                src={src}
                title={title}
                tabIndex={-1}
                sandbox="allow-scripts allow-same-origin"
                referrerPolicy="no-referrer"
                className="pointer-events-none h-full w-full border-0"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
