// Bir vaqtda faqat bitta video ovoz bilan o‘ynaydi: yangisi ovoz olsa, qolganlari jim bo‘ladi.
const EVENT = "media:solo";

export function claimAudio(id: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: id }));
}

export function onAudioClaim(id: string, fn: () => void) {
  const handler = (e: Event) => {
    if ((e as CustomEvent<string>).detail !== id) fn();
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

// Avtomatik ijro mumkinmi: "kamroq harakat" yoki trafik tejash yoqilgan bo‘lsa — yo‘q
export function canAutoplay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !conn?.saveData;
}

export function fmtTime(s: number) {
  const t = Math.max(0, Math.ceil(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
