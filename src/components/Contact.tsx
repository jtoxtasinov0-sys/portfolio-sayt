"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { contact } from "@/lib/content";
import { site, telegramLink } from "@/lib/site";
import { SocialCards } from "@/components/Socials";

type Status = "idle" | "sending" | "done" | "error";
type Errors = { name?: string; phone?: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [service, setService] = useState<string>(contact.serviceOptions[0]);
  const tg = telegramLink("Assalomu alaykum! Saytingizdan yozyapman.");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Ismingizni yozing";
    if (phone.replace(/\D/g, "").length < 7) next.phone = "Telefon raqamini to‘liq yozing";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          service,
          note: String(fd.get("note") || ""),
          website: String(fd.get("website") || ""),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Yuborib bo‘lmadi");
      setStatus("done");
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : "Yuborib bo‘lmadi");
      setStatus("error");
    }
  }

  return (
    <section id="aloqa" className="sheet relative z-10 -mt-9 bg-navy px-5 py-24 text-paper md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1fr] md:gap-20">
        <div className="reveal">
          <h2 className="reveal-mask headline text-[clamp(48px,7vw,112px)]">
            <span>{contact.title}</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/70">{contact.text}</p>
          <ul className="mt-10 space-y-3">
            {contact.perks.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-soft text-navy">
                  <Check size={14} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <SocialCards className="mt-10" />
        </div>

        <div className="reveal">
          {status === "done" ? (
            <div className="flex h-full flex-col justify-center rounded-[28px] bg-white/5 p-8 md:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-navy">
                <Check size={22} aria-hidden />
              </span>
              <h3 className="display mt-6 text-4xl">Rahmat!</h3>
              <p className="mt-3 text-paper/70">Rahmat! Tez orada javob beraman.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="rounded-[28px] bg-white/5 p-6 md:p-10">
              <Field label="Ismingiz" error={errors.name}>
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Aziz"
                  onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
                  className="input"
                />
              </Field>
              <Field label="Telefon" error={errors.phone}>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+998 90 123 45 67"
                  onChange={() => errors.phone && setErrors((e) => ({ ...e, phone: undefined }))}
                  className="input"
                />
              </Field>
              <fieldset className="mb-6">
                <legend className="label mb-3 text-paper/60">Nima kerak?</legend>
                <div className="flex flex-wrap gap-2">
                  {contact.serviceOptions.map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setService(o)}
                      aria-pressed={service === o}
                      className={`min-h-[40px] rounded-full px-4 text-sm transition-colors ${
                        service === o ? "bg-accent-soft text-navy" : "bg-white/8 text-paper/80 hover:bg-white/15"
                      }`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </fieldset>
              <Field label="Izoh (ixtiyoriy)">
                <textarea name="note" rows={3} placeholder="Qisqacha vazifangiz" className="input resize-none" />
              </Field>
              {/* spam tuzog‘i — odamlar ko‘rmaydi */}
              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <button type="submit" disabled={status === "sending"} className="btn btn-light w-full">
                {status === "sending" ? "Yuborilmoqda…" : "Arizani yuborish"}
              </button>
              {status === "error" && (
                <p role="alert" className="mt-4 text-sm text-[#ffb4a8]">
                  {errorText}.{" "}
                  {tg ? (
                    <a href={tg} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      Telegram orqali yozing.
                    </a>
                  ) : (
                    "Birozdan keyin qayta urinib ko‘ring."
                  )}
                </p>
              )}
              <p className="mt-4 text-center text-xs text-paper/50">Ma’lumotlaringiz faqat {site.name} ga boradi.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="mb-6 block">
      <span className="label mb-2 block text-paper/60">{label}</span>
      {children}
      {error && <span className="mt-2 block text-sm text-[#ffb4a8]">{error}</span>}
    </label>
  );
}
