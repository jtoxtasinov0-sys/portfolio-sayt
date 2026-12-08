"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { claimAudio, fmtTime, onAudioClaim } from "@/lib/media";

// Telegram'dagi kabi ovozli xabar: to‘lqin chiziqlari o‘ynagan sari bo‘yaladi, to‘lqinga bosilsa — o‘sha joydan.
// Audio faqat bosilganda yuklanadi.
export default function VoiceMessage({
  id,
  src,
  duration,
  peaks,
  time,
  label,
}: {
  id: string;
  src: string;
  duration: number;
  peaks: number[];
  time: string;
  label: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [left, setLeft] = useState(duration);
  const [heard, setHeard] = useState(false);

  // boshqa video/ovoz yoqilsa — to‘xtaydi
  useEffect(() => onAudioClaim(id, () => audioRef.current?.pause()), [id]);

  // progress — silliq, har kadrda
  useEffect(() => {
    if (!playing) return;
    const a = audioRef.current;
    const w = waveRef.current;
    if (!a || !w) return;
    let raf = 0;
    const tick = () => {
      const d = a.duration || duration;
      w.style.setProperty("--prog", Math.min(1, a.currentTime / d).toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration]);

  const play = () => {
    const a = audioRef.current;
    if (!a) return;
    claimAudio(id);
    setHeard(true);
    a.play().catch(() => {});
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) play();
    else a.pause();
  };

  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    const w = waveRef.current;
    if (!a || !w) return;
    const r = w.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    a.currentTime = k * (a.duration || duration);
    w.style.setProperty("--prog", k.toFixed(4));
    setLeft((a.duration || duration) * (1 - k));
    if (a.paused) play();
  };

  const bars = peaks.map((h, i) => <i key={i} style={{ height: `${Math.round(h * 100)}%` }} />);

  return (
    <div className="voice" data-playing={playing}>
      <button type="button" onClick={toggle} className="voice-play" aria-label={playing ? `${label}: pauza` : `${label}: tinglash`}>
        {playing ? <Pause size={20} fill="currentColor" strokeWidth={0} /> : <Play size={20} fill="currentColor" strokeWidth={0} className="translate-x-px" />}
      </button>
      <div className="min-w-0 flex-1">
        <div ref={waveRef} className="voice-wave" onPointerDown={seek} aria-hidden>
          <span className="voice-bars">{bars}</span>
          <span className="voice-bars voice-bars-on">{bars}</span>
        </div>
        <div className="voice-meta">
          <span className="tabular-nums">{fmtTime(Math.min(left, duration))}</span>
          {!heard && <span className="voice-unread" aria-hidden />}
          <span className="ml-auto">{time}</span>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={() => {
          const a = audioRef.current;
          if (a) setLeft((a.duration || duration) - a.currentTime);
        }}
        onEnded={() => {
          const a = audioRef.current;
          if (a) a.currentTime = 0;
          waveRef.current?.style.setProperty("--prog", "0");
          setLeft(duration);
        }}
      />
    </div>
  );
}
