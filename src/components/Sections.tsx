import { Fragment } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, MessageCircleHeart, Plus } from "lucide-react";
import { apps, brain, faq, process, services, sites, statement, type Project } from "@/lib/content";
import OfficeViewer from "./OfficeViewer";

export function SectionHead({ title, className = "mb-12 md:mb-20" }: { title: string; className?: string }) {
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
    <section className="sheet relative z-10 -mt-[45svh] bg-navy px-5 pb-28 pt-24 text-paper md:px-10 md:pb-40 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="lit text-xl font-medium text-accent-soft md:text-2xl">{statement.label}</h2>
        <div className="mt-10 space-y-3 md:mt-14">
          {statement.lines.map((l) => (
            <p key={l} className="lit display text-[clamp(30px,5vw,68px)]">
              {l}
            </p>
          ))}
        </div>
        <p className="lit display mt-14 text-[clamp(30px,5vw,68px)] text-accent-soft md:mt-20">{statement.answer}</p>
      </div>
    </section>
  );
}

/* ——— Ikkinchi miya: asosiy AI dalil ——— */
export function Brain() {
  return (
    <section id="ishlar" className="relative z-10 -mt-9 rounded-t-[36px] bg-sage-0 px-5 py-24 md:px-10 md:py-32">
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

/* ——— Xizmatlar ——— */
export function Services() {
  return (
    <section id="xizmatlar" className="bg-sage-0 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Nima qilib bera olaman" />
        <ol className="border-t border-ink/15">
          {services.map((s, i) => (
            <li
              key={s.title}
              className="svc-row reveal grid gap-5 border-b border-ink/15 py-9 md:grid-cols-[88px_minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:py-12"
            >
              <span className="svc-num headline text-[44px] leading-none text-accent md:text-[56px]">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-[clamp(28px,3.2vw,44px)]">{s.title}</h3>
                {(s.duration || s.price) && (
                  <p className="label mt-3 text-accent">{[s.duration, s.price].filter(Boolean).join(" · ")}</p>
                )}
              </div>
              <div>
                <p className="leading-relaxed text-ink-2">{s.text}</p>
                <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2.5 text-[15px]">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check size={16} strokeWidth={2.25} className="mt-[3px] shrink-0 text-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="reveal mt-8 text-ink-2">Narx vazifaga qarab — konsultatsiyada aytaman.</p>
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
      <span className="flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="label rounded-full border border-ink/15 px-2.5 py-1 text-[11px] text-ink-2">
            {t}
          </span>
        ))}
      </span>
    </div>
  );
}

function ProjectText({ p }: { p: Project }) {
  return (
    <>
      <p className="label mt-6 text-ink-2">{p.type}</p>
      <h3 className="display mt-2 text-[clamp(26px,2.6vw,36px)]">{p.name}</h3>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-ink-2">{p.text}</p>
      <ProjectLink p={p} />
    </>
  );
}

/* ——— Loyihalar: saytlar — brauzer oynasida, Mini App'lar — telefonda ——— */
export function Projects() {
  const shots = apps.filter((a) => a.image);
  const textOnly = apps.filter((a) => !a.image);
  return (
    <section className="bg-sage-0 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Ishlab turgan loyihalar" />

        <GroupLabel>Veb-saytlar</GroupLabel>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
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

        <GroupLabel className="mt-24 md:mt-32">Telegram Mini App’lar</GroupLabel>
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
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
                      <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 55vw" className="object-cover object-top" />
                    )}
                  </div>
                </div>
              </a>
              <ProjectText p={p} />
            </article>
          ))}
        </div>

        {textOnly.map((p) => (
          <article key={p.name} className="reveal group mt-16 grid gap-5 border-t border-ink/15 pt-8 md:grid-cols-[64px_1fr_auto] md:items-center md:gap-8">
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

/* ——— Jarayon ——— */
export function Process() {
  return (
    <section className="relative z-10 -mt-9 rounded-t-[36px] bg-sage-0 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Qanday ishlaymiz" />
        <ol className="grid gap-px overflow-hidden rounded-[28px] bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((s, i) => (
            <li key={s.title} className="reveal step bg-sage-0 p-6 md:p-7" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="label text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-10 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ——— Savollar ——— */
export function Faq() {
  return (
    <section id="savollar" className="bg-sage-0 px-5 pb-32 pt-24 md:px-10 md:pb-44 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead title="Ko‘p so‘raladi" />
        <div className="border-t border-ink/15">
          {faq.map((f) => (
            <details key={f.q} className="reveal group border-b border-ink/15">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-lg font-medium md:text-xl">
                {f.q}
                <Plus size={20} className="faq-icon shrink-0 transition-transform duration-300" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-7 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
