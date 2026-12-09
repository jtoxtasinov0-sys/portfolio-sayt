import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import AvailableToast from "@/components/AvailableToast";
import RevealObserver from "@/components/RevealObserver";
import Reviews from "@/components/Reviews";
import SmoothScroll from "@/components/SmoothScroll";
import { Brain, Faq, Process, Projects, Services, Statement } from "@/components/Sections";
import { site, socials } from "@/lib/site";
import { BrandIcon } from "@/components/Socials";

export default function Home() {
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
          <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {socials().map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-paper"
              >
                <BrandIcon id={s.id} size={16} />
                {s.handle}
              </a>
            ))}
            <span>© {site.year}</span>
          </span>
        </div>
      </footer>
      <RevealObserver />
      <SmoothScroll />
      <AvailableToast />
    </>
  );
}
