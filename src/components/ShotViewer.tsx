"use client";

import { useRef } from "react";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";

// Asl skrinshot: tabiiy <dialog> — Esc yopadi, fokus ichida qoladi, chetiga bosilsa yopiladi.
export default function ShotViewer({
  src,
  width,
  height,
  alt,
  children,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="shot-btn">
        <ImageIcon size={15} aria-hidden />
        {children}
      </button>
      <dialog
        ref={ref}
        aria-label={alt}
        data-lenis-prevent
        className="shot-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="shot-inner">
          <Image src={src} width={width} height={height} alt={alt} sizes="(min-width: 768px) 460px, 88vw" className="shot-img" />
          <form method="dialog">
            <button className="btn btn-light" autoFocus>
              Yopish
              <X size={16} aria-hidden />
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
