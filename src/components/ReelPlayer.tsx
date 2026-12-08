"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { canAutoplay, claimAudio, onAudioClaim } from "@/lib/media";

// Vertikal video telefon ichida: ko‘rinishda ovozsiz aylanadi, ekranga bosilsa — ovoz yoqiladi/o‘chadi.
// Tepada — Instagram storis kabi ingichka progress chizig‘i.
export default function ReelPlayer({ id, src, poster, label }: { id: string; src: string; poster: string; label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    const el = wrapRef.current;
    if (!v || !el) return;
    v.muted = true;
    v.loop = true;
    const auto = canAutoplay();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (auto) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
          if (!v.muted) {
            v.muted = true;
            setMuted(true);
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const off = onAudioClaim(id, () => {
      if (!v.muted) {
        v.muted = true;
        setMuted(true);
      }
    });
    return () => {
      io.disconnect();
      off();
    };
  }, [id]);

  // progress chizig‘i — faqat o‘ynayotganda
  useEffect(() => {
    if (!playing) return;
    const v = videoRef.current;
    const bar = barRef.current;
    if (!v || !bar) return;
    let raf = 0;
    const tick = () => {
      if (v.duration) bar.style.transform = `scaleX(${(v.currentTime / v.duration).toFixed(4)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      claimAudio(id);
      v.muted = false;
      setMuted(false);
      v.play().catch(() => {});
      return;
    }
    if (v.muted) {
      claimAudio(id);
      v.muted = false;
      setMuted(false);
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  return (
    <div ref={wrapRef} className="reel-stage">
      <div className="reel-phone" data-tilt>
        <div className="reel-screen">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            playsInline
            preload="none"
            disablePictureInPicture
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden
          />
          <span className="reel-bar" aria-hidden>
            <span ref={barRef} />
          </span>
          <button
            type="button"
            onClick={toggle}
            className="reel-hit"
            aria-label={playing ? `${label}: ovoz` : `${label}: videoni ko‘rish`}
            aria-pressed={playing ? !muted : undefined}
          >
            {!playing && (
              <span className="reel-play" aria-hidden>
                <Play size={24} fill="currentColor" className="translate-x-0.5" />
              </span>
            )}
            <span className="reel-sound" data-on={!muted} aria-hidden>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span className="reel-sound-text">{muted ? "Ovozni yoqish" : "Ovoz"}</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
