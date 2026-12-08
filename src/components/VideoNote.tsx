"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import { canAutoplay, claimAudio, fmtTime, onAudioClaim } from "@/lib/media";

// Telegram'dagi kabi dumaloq video-xabar.
// Ekranga kirganda ovozsiz aylanadi; bosilsa — boshidan, ovoz bilan, atrofida halqa to‘ladi.
type Mode = "preview" | "sound" | "paused";

const R = 48.5;
const C = 2 * Math.PI * R;

export default function VideoNote({
  id,
  src,
  poster,
  duration,
  label,
}: {
  id: string;
  src: string;
  poster: string;
  duration: number;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const modeRef = useRef<Mode>("preview");
  const visibleRef = useRef(false);
  const [mode, setMode] = useState<Mode>("preview");
  const [left, setLeft] = useState(duration);

  const go = useCallback((m: Mode) => {
    modeRef.current = m;
    setMode(m);
  }, []);

  // ko‘rinishda — ovozsiz aylanadi, chiqib ketsa — to‘xtaydi
  useEffect(() => {
    const v = videoRef.current;
    const el = wrapRef.current;
    if (!v || !el) return;
    v.muted = true;
    v.loop = true;
    const auto = canAutoplay();
    const io = new IntersectionObserver(
      ([e]) => {
        visibleRef.current = e.isIntersecting;
        if (e.isIntersecting) {
          if (modeRef.current === "preview" && auto) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
          if (modeRef.current === "sound") go("paused");
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const off = onAudioClaim(id, () => {
      if (modeRef.current === "sound") {
        v.pause();
        go("paused");
      }
    });
    return () => {
      io.disconnect();
      off();
    };
  }, [id, go]);

  // halqa: ovoz bilan o‘ynaganda silliq to‘ladi
  useEffect(() => {
    const v = videoRef.current;
    const c = ringRef.current;
    if (!v || !c) return;
    if (mode === "preview") {
      c.style.strokeDashoffset = String(C);
      return;
    }
    if (mode !== "sound") return;
    let raf = 0;
    const tick = () => {
      if (v.duration) c.style.strokeDashoffset = String(C * (1 - v.currentTime / v.duration));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    const m = modeRef.current;
    if (m === "sound") {
      v.pause();
      go("paused");
      return;
    }
    claimAudio(id);
    if (m === "preview") {
      v.currentTime = 0;
      v.loop = false;
      setLeft(duration);
    }
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
    go("sound");
  };

  // tugagach — yana ovozsiz aylanishga qaytadi
  const onEnded = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.loop = true;
    v.currentTime = 0;
    go("preview");
    if (visibleRef.current && canAutoplay()) v.play().catch(() => {});
  };

  const onTime = () => {
    const v = videoRef.current;
    if (v && modeRef.current !== "preview" && v.duration) setLeft(v.duration - v.currentTime);
  };

  const action = mode === "sound" ? "Pauza" : mode === "paused" ? "Davom ettirish" : "Ovoz bilan ko‘rish";

  return (
    <div ref={wrapRef} className="vnote" data-mode={mode}>
      <button type="button" onClick={toggle} className="vnote-btn" aria-label={`${label}: ${action}`}>
        <span className="vnote-halo" aria-hidden />
        <span className="vnote-disc">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            playsInline
            preload="none"
            disablePictureInPicture
            onEnded={onEnded}
            onTimeUpdate={onTime}
            className="vnote-video"
            aria-hidden
          />
        </span>
        <svg className="vnote-ring" viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r={R} className="vnote-track" />
          <circle
            ref={ringRef}
            cx="50"
            cy="50"
            r={R}
            className="vnote-bar"
            style={{ strokeDasharray: C, strokeDashoffset: C }}
          />
        </svg>
        <span className="vnote-cta" aria-hidden>
          {mode === "sound" ? (
            <Pause size={20} fill="currentColor" />
          ) : mode === "paused" ? (
            <Play size={22} fill="currentColor" className="translate-x-px" />
          ) : (
            <>
              <Volume2 size={17} />
              Ovoz bilan ko‘rish
            </>
          )}
        </span>
      </button>
      <div className="vnote-time" aria-hidden>
        <span className="vnote-eq">
          <i />
          <i />
          <i />
          <i />
        </span>
        {fmtTime(mode === "preview" ? duration : left)}
      </div>
    </div>
  );
}
