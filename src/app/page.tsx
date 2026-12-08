import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import RevealObserver from "@/components/RevealObserver";
import Reviews from "@/components/Reviews";
import SmoothScroll from "@/components/SmoothScroll";
import { Brain, Faq, Process, Projects, Services, Statement } from "@/components/Sections";
import { site } from "@/lib/site";

export default function Home() {
  const tg: string = site.contacts.telegram;
  const ig: string = site.contacts.instagram;
  const socials = [
    { label: "Telegram", href: `https://t.me/${tg}`, show: Boolean(tg) },
    { label: "Instagram", href: `https://instagram.com/${ig}`, show: Boolean(ig) },
  ].filter((s) => s.show);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Brain />
        <Services />
        <Projects />
        <Reviews />
        <Process />
        <Faq />
        <Contact />
      </main>
      <footer className="bg-navy px-5 pb-10 text-paper/60 md:px-10">
        <div aria-hidden className="reveal-letters footer-mark pb-10 pt-20 md:pt-28">
          {[...site.name].map((ch, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-white/10 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <span>
            <span className="text-paper">{site.name}</span> — {site.role}
          </span>
          <span className="flex gap-5">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                {s.label}
              </a>
            ))}
            <span>© {site.year}</span>
          </span>
        </div>
      </footer>
      <RevealObserver />
      <SmoothScroll />
    </>
  );
}
