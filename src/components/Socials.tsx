import { ArrowUpRight } from "lucide-react";
import { socials, type Social } from "@/lib/site";

// Lucide’da brend ikonlari yo‘q — oddiy, o‘zimizning chizmalar.
export function BrandIcon({ id, size = 22 }: { id: Social["id"]; size?: number }) {
  if (id === "telegram")
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="currentColor">
        <path d="M20.6 4.2 2.9 11.1c-1 .4-1 1.8.05 2.1l4.4 1.4 1.7 5.3c.2.7 1.1.9 1.6.4l2.5-2.4 4.6 3.4c.6.5 1.5.1 1.7-.7l3-14.9c.2-.9-.7-1.7-1.6-1.4Z" />
        <path d="m8.4 14.4 9.4-6.6-7.3 7.6-.4 3.6-1.7-4.6Z" fill="rgb(0 0 0 / 0.16)" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SocialCards({ className = "" }: { className?: string }) {
  const list = socials();
  if (!list.length) return null;
  return (
    <ul className={`grid max-w-md gap-3 ${className}`}>
      {list.map((s) => (
        <li key={s.id}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" className="social-card" data-brand={s.id}>
            <span className="social-icon">
              <BrandIcon id={s.id} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-paper/55">{s.label}</span>
              <span className="block truncate font-semibold">{s.handle}</span>
            </span>
            <span className="social-cta">
              {s.cta}
              <ArrowUpRight size={15} aria-hidden />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
