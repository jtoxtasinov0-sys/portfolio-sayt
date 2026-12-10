import { Fragment } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, MessageCircleHeart } from "lucide-react";
import { apps, brain, faq, services, sites, statement, type Project } from "@/lib/content";
import OfficeViewer from "./OfficeViewer";
import ScrollRibbon from "./ScrollRibbon";
import StackCards from "./StackCards";

export function SectionHead({ title, className = "mb-10 md:mb-16" }: { title: string; className?: string }) {
  return (
    <h2 className={`reveal-words headline max-w-[16ch] text-[clamp(44px,7.4vw,118px)] ${className}`}>
      <span className="sr-only">{title}</span>
      {title.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="rw" aria-hidden>
            <span style={{ "--d": i } as React.CSSProperties}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </h2>
  );
}

/* ——— Muammo: qatorlar scroll'da yonadi ——— */
export function Statement() {
  return (
    <section className="sheet hero-after relative z-10 bg-navy px-5 pb-24 pt-20 text-paper md:px-10 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="lit text-xl font-medium text-accent-soft md:text-2xl">{statement.label}</h2>
        <div className="mt-8 space-y-3 md:mt-12">
          {statement.lines.map((l) => (
            <p key={l} className="lit display text-[clamp(30px,5vw,68px)]">
              {l}
            </p>
          ))}
        </div>
        <p className="lit display mt-14 text-[clamp(30px,5vw,68px)] text-accent-soft md:mt-14">{statement.answer}</p>
      </div>
    </section>
  );
}

/* ——— Ikkinchi miya: asosiy AI dalil ——— */
export function Brain() {
  return (
    <section id="ishlar" className="relative z-10 -mt-9 rounded-t-[36px] bg-sage-0 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead title={brain.title} />
        <div className="grid items-start gap-10 md:grid-cols-[1fr_1.25fr] md:gap-14">
          <div className="reveal">
            <p className="text-lg leading-relaxed text-ink-2">{brain.text}</p>
            <div className="mt-8 space-y-5">
              {brain.groups.map((g) => (
                <div key={g.name}>
                  <div className="label text-ink-2">
                    {g.name} · {g.agents.length}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {g.agents.map((a) => (
                      <span key={a} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 border-l border-accent pl-4 text-ink-2">{brain.note}</p>
            <OfficeViewer src={brain.link} title="3D ofis" className="btn btn-primary mt-8">
              {brain.linkLabel}
              <ArrowUpRight size={16} aria-hidden />
            </OfficeViewer>
          </div>
          <OfficeViewer
            src={brain.link}
            title="3D ofis"
            ariaLabel={brain.linkLabel}
            className="reveal-media group relative block w-full overflow-hidden rounded-[28px] bg-navy shadow-[0_30px_80px_-40px_rgb(29_34_48/0.6)] [--r:28px]"
          >
            <Image
              src={brain.image}
              alt="Ikkinchi miya — 3D ofis paneli"
              width={1440}
              height={900}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="h-auto w-full"
            />
          </OfficeViewer>
        </div>
      </div>
    </section>
  );
}

/* ——— Xizmatlar: 2 ustunli ixcham ro‘yxat ——— */
export function Services() {
  return (
    <section id="xizmatlar" className="relative isolate bg-sage-0 px-5 py-20 md:px-10 md:py-28">
      <ScrollRibbon shape="a" />
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Nima qilib bera olaman" />
        <ol className="grid border-b border-ink/15 md:grid-cols-2 md:gap-x-14">
          {services.map((s, i) => (
            <li key={s.title} className="svc-row reveal border-t border-ink/15 py-7 md:py-9" style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
              <div className="flex items-baseline gap-4 md:gap-5">
                <span className="svc-num headline text-[34px] leading-none text-accent md:text-[44px]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-[clamp(26px,2.6vw,36px)]">{s.title}</h3>
              </div>
              {(s.duration || s.price) && (
                <p className="label mt-3 text-accent">{[s.duration, s.price].filter(Boolean).join(" · ")}</p>
              )}
              <p className="mt-3 leading-relaxed text-ink-2">{s.text}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-1.5">
                    <Check size={16} strokeWidth={2.25} className="shrink-0 text-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GroupLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`reveal mb-8 flex items-center gap-4 ${className}`}>
      <span className="label text-ink-2">{children}</span>
      <span className="h-px flex-1 bg-ink/15" />
    </div>
  );
}

function ProjectLink({ p }: { p: Project }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
      <a
        href={p.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-medium underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
      >
        {p.linkLabel}
        <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </a>
      {p.review && (
        <a href={`#fikr-${p.review}`} className="review-chip">
          <MessageCircleHeart size={15} aria-hidden />
          Mijoz fikri
        </a>
      )}
    </div>
  );
}

function ProjectText({ p }: { p: Project }) {
  return (
    <>
      <p className="label mt-5 text-ink-2">{p.type}</p>
      <h3 className="display mt-2 text-[clamp(26px,2.6vw,36px)]">{p.name}</h3>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-ink-2">{p.text}</p>
      <ProjectLink p={p} />
    </>
  );
}

/* ——— Loyihalar: saytlar — brauzer oynasida, Mini App'lar — telefonda.
   Telefonda har guruh yonga suriladigan qator (.rail) — sahifa qisqaroq ——— */
export function Projects() {
  const shots = apps.filter((a) => a.image);
  const textOnly = apps.filter((a) => !a.image);
  return (
    <section className="bg-sage-0 px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Ishlab turgan loyihalar" />

        <GroupLabel>Veb-saytlar</GroupLabel>
        <div className="rail md:grid md:grid-cols-2 md:gap-x-8">
          {sites.map((p) => (
            <article key={p.name} className="reveal group">
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="site-stage block"
                data-tilt
                style={{ "--tint": p.tint } as React.CSSProperties}
                tabIndex={-1}
                aria-hidden
              >
                <div className="browser">
                  <div className="browser-bar">
                    <span className="browser-dot bg-[#ff5f57]" />
                    <span className="browser-dot bg-[#febc2e]" />
                    <span className="browser-dot bg-[#28c840]" />
                    <span className="browser-url">{p.linkLabel}</span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {p.image && (
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 540px, 92vw"
                        className="object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                </div>
              </a>
              <ProjectText p={p} />
            </article>
          ))}
        </div>

        <GroupLabel className="mt-16 md:mt-24">Telegram Mini App’lar</GroupLabel>
        <div className="rail md:grid md:grid-cols-3 md:gap-x-8">
          {shots.map((p) => (
            <article key={p.name} className="reveal group">
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="app-stage"
                data-tilt
                style={{ "--tint": p.tint } as React.CSSProperties}
                tabIndex={-1}
                aria-hidden
              >
                <div className="phone">
                  <div className="phone-screen">
                    <span className="phone-island" />
                    {p.image && (
                      <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 200px, (min-width: 768px) 30vw, 46vw" className="object-cover object-top" />
                    )}
                  </div>
                </div>
              </a>
              <ProjectText p={p} />
            </article>
          ))}
        </div>

        {textOnly.map((p) => (
          <article key={p.name} className="reveal group mt-12 grid gap-5 border-t border-ink/15 pt-8 md:mt-16 md:grid-cols-[64px_1fr_auto] md:items-center md:gap-8">
            <Image src="/images/projects/avatars/moliyachi.webp" alt="" width={64} height={64} className="h-14 w-14 rounded-2xl md:h-16 md:w-16" />
            <div>
              <p className="label text-ink-2">{p.type}</p>
              <h3 className="display mt-1.5 text-[clamp(24px,2.4vw,32px)]">{p.name}</h3>
              <p className="mt-2 max-w-[60ch] leading-relaxed text-ink-2">{p.text}</p>
            </div>
            <div className="md:-mt-5">
              <ProjectLink p={p} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ——— Savollar: taxlanadigan kartalar (montajclub.com’dagi animatsiya) ——— */
export function Faq() {
  return (
    <section id="savollar" className="relative isolate z-10 -mt-9 rounded-t-[36px] bg-sage-0 px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
      <ScrollRibbon shape="b" />
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Ko‘p so‘raladi" />
        <StackCards items={faq.map((f, i) => ({ key: String(i), title: f.q, text: f.a }))} />
      </div>
    </section>
  );
}
