import Image from "next/image";
import { site } from "@/lib/site";

const links = [
  { href: "#ishlar", label: "Ishlar" },
  { href: "#xizmatlar", label: "Xizmatlar" },
  { href: "#fikrlar", label: "Fikrlar" },
  { href: "#savollar", label: "Savollar" },
];

export default function Nav() {
  return (
    <header className="drop-in fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-4 pt-4 md:px-8 md:pt-6">
      {/* ism + kasb: har doim ko‘rinib turadi */}
      <a href="#top" className="glass flex items-center gap-3 rounded-full py-1 pl-1 pr-5" aria-label={`${site.name} — ${site.role}, bosh sahifa`}>
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-sage-2 ring-2 ring-white/80">
          <Image src="/images/avatar-v2.webp" alt="" fill sizes="40px" className="object-cover" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-semibold">{site.name}</span>
          <span className="text-xs text-ink-2">{site.role}</span>
        </span>
      </a>
      <nav className="glass flex items-center gap-1 rounded-full p-1.5" aria-label="Asosiy menyu">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden rounded-full px-4 py-2 text-sm text-ink-2 transition-colors duration-300 hover:bg-white/70 hover:text-ink md:block"
          >
            {l.label}
          </a>
        ))}
        <a href="#aloqa" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-accent">
          Bog‘lanish
        </a>
      </nav>
    </header>
  );
}
