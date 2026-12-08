import Image from "next/image";
import { ArrowUpRight, CheckCheck, ChevronLeft, Phone, Quote, Video } from "lucide-react";
import { reviews, type ChatReview } from "@/lib/content";
import { SectionHead } from "./Sections";
import VideoNote from "./VideoNote";
import ReelPlayer from "./ReelPlayer";
import ShotViewer from "./ShotViewer";
import VoiceMessage from "./VoiceMessage";
import { BrandIcon } from "./Socials";

// Instagram’dagi ko‘k «tasdiqlangan» belgisi
function VerifiedBadge({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0" role="img" aria-label="Tasdiqlangan profil">
      <polygon
        points="12.00,1.40 13.79,2.98 16.06,2.21 17.11,4.35 19.50,4.50 19.65,6.89 21.79,7.94 21.02,10.21 22.60,12.00 21.02,13.79 21.79,16.06 19.65,17.11 19.50,19.50 17.11,19.65 16.06,21.79 13.79,21.02 12.00,22.60 10.21,21.02 7.94,21.79 6.89,19.65 4.50,19.50 4.35,17.11 2.21,16.06 2.98,13.79 1.40,12.00 2.98,10.21 2.21,7.94 4.35,6.89 4.50,4.50 6.89,4.35 7.94,2.21 10.21,2.98"
        fill="#3897f0"
        stroke="#3897f0"
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <path d="m7.6 12.3 3 2.9 5.8-6" fill="none" stroke="#fff" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Avatar({ c, size, ring = false }: { c: ChatReview; size: number; ring?: boolean }) {
  const inner = c.avatar ? (
    <Image src={c.avatar} alt="" width={size} height={size} className="h-full w-full rounded-full object-cover" />
  ) : (
    <span
      className="avatar-initials grid h-full w-full place-items-center rounded-full font-semibold"
      style={c.tint ? { background: c.tint } : undefined}
    >
      {c.initials}
    </span>
  );
  return (
    <span
      className={`relative block shrink-0 rounded-full ${ring ? "ig-ring p-[2px]" : ""}`}
      style={{ width: size + (ring ? 4 : 0), height: size + (ring ? 4 : 0), fontSize: size * 0.36 }}
    >
      {ring ? <span className="block h-full w-full rounded-full bg-white p-[1.5px]">{inner}</span> : inner}
    </span>
  );
}

function Ticks({ time }: { time: string }) {
  return (
    <span className="bubble-time text-[#3d9b3c]">
      {time}
      <CheckCheck size={14} aria-hidden />
    </span>
  );
}

// Chat oynasi: avval mening xabarim, keyin «yozmoqda…», so‘ng mijozning javobi chiqadi (.in — ekranga kirganda)
function ChatWindow({ c }: { c: ChatReview }) {
  const ig = c.app === "instagram";
  const voice = c.reply.voice;
  return (
    <div className={`chat reveal flex flex-1 flex-col ${ig ? "chat-ig" : "chat-tg"}`}>
      <div className="chat-head" aria-hidden>
        <ChevronLeft size={22} className="-ml-1 shrink-0 opacity-70" />
        <Avatar c={c} size={36} ring={ig} />
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[15px] font-semibold">{c.client}</span>
          <span className="block text-xs opacity-55">{ig ? "Instagram" : "Telegram"}</span>
        </span>
        {ig && (
          <span className="ml-auto flex shrink-0 gap-4 opacity-75">
            <Phone size={19} />
            <Video size={21} />
          </span>
        )}
      </div>

      <div className="chat-body">
        {c.lead && (
          <div className="chat-lead">
            <div className="bubble bubble-in">{c.lead.text}</div>
          </div>
        )}

        {ig ? (
          <div className="chat-me">
            <div className="bubble bubble-me">{c.me.text}</div>
            {c.preview && (
              <div className="ig-preview">
                {c.preview.image && (
                  <Image src={c.preview.image} alt="" width={600} height={310} sizes="(min-width: 768px) 360px, 70vw" className="h-auto w-full" />
                )}
                <div className="px-3.5 py-2.5">
                  <div className="text-[15px] font-semibold">{c.preview.title}</div>
                  <div className="text-[13px] opacity-50">{c.preview.domain}</div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="chat-me">
            <div className="bubble bubble-me">
              {c.me.quote && (
                <span className="tg-quote">
                  <span className="tg-site">{c.me.quote.name}</span>
                  <span className="block">{c.me.quote.text}</span>
                </span>
              )}
              {c.preview ? (
                <>
                  <span className="tg-link">{c.me.text}</span>
                  <span className="tg-preview">
                    <span className="tg-site">{c.preview.site}</span>
                    <span className="block font-semibold">{c.preview.title}</span>
                    {c.preview.text && <span className="mt-0.5 block">{c.preview.text}</span>}
                  </span>
                </>
              ) : (
                c.me.text
              )}
              <Ticks time={c.me.time} />
            </div>
          </div>
        )}

        {c.day && <div className="chat-day">{c.day}</div>}

        <div className="msg-slot">
          <div className="bubble bubble-typing" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          {voice ? (
            <div className="bubble bubble-reply bubble-voice">
              <VoiceMessage
                id={`voice-${c.id}`}
                src={voice.src}
                duration={voice.duration}
                peaks={voice.peaks}
                time={c.reply.time}
                label={`${c.client} — ovozli xabar`}
              />
            </div>
          ) : (
            <div className="bubble bubble-reply">
              {c.reply.text}
              {!ig && <span className="bubble-time">{c.reply.time}</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ChatReviewCard({ c, i }: { c: ChatReview; i: number }) {
  return (
    <article id={`fikr-${c.id}`} className="flex flex-col">
      <figure className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
        <Quote size={32} className="text-accent-soft" fill="currentColor" strokeWidth={0} aria-hidden />
        <blockquote className="display mt-5 text-[clamp(28px,2.7vw,40px)]">{c.quote}</blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <Avatar c={c} size={44} />
          <span className="leading-tight">
            <span className="block font-semibold">{c.client}</span>
            <span className="mt-1 block text-sm text-paper/55">{c.project}</span>
          </span>
        </figcaption>
      </figure>
      <div className="mt-9 flex flex-1 flex-col">
        <ChatWindow c={c} />
      </div>
      <div className="reveal mt-5">
        <ShotViewer src={c.shot.src} width={c.shot.width} height={c.shot.height} alt={`${c.client} — asl skrinshot`}>
          Asl skrinshot
        </ShotViewer>
      </div>
    </article>
  );
}

/* ——— Mijozlar fikri ——— */
export default function Reviews() {
  const { videoNote: vn, reel, chats } = reviews;
  return (
    <section id="fikrlar" className="reviews sheet relative z-10 -mt-9 overflow-hidden px-5 py-24 text-paper md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between md:gap-10">
          <SectionHead title={reviews.title} className="" />
          <p className="reveal max-w-[30ch] text-lg leading-relaxed text-paper/60 md:pb-3">{reviews.note}</p>
        </div>

        {/* videolar */}
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-8">
          <article id={`fikr-${vn.id}`} className="rv-stage rv-green reveal">
            <div className="rv-stage-top">
              <span className="label inline-flex items-center gap-2 text-accent-soft">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-live" />
                {vn.label}
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center py-8 md:py-10">
              <VideoNote id={vn.id} src={vn.src} poster={vn.poster} duration={vn.duration} label={`${vn.label} — ${vn.who}`} />
            </div>
            {/* fikr egasi: bloger kartasi */}
            <div className="creator">
              <div className="flex items-center gap-4">
                <span className="ig-ring block shrink-0 rounded-full p-[2.5px]">
                  <span className="block rounded-full bg-navy p-[2.5px]">
                    <Image
                      src={vn.avatar}
                      alt={vn.who}
                      width={64}
                      height={64}
                      className="h-14 w-14 rounded-full object-cover md:h-16 md:w-16"
                    />
                  </span>
                </span>
                <div className="min-w-0">
                  <h3 className="display flex items-center gap-2 text-[clamp(24px,2.4vw,32px)]">
                    {vn.who}
                    {vn.verified && <VerifiedBadge size={22} />}
                  </h3>
                  <p className="mt-1 text-paper/60">{vn.role}</p>
                </div>
              </div>
              <div className="creator-bar">
                <span className="flex items-baseline gap-2.5">
                  <b className="creator-num">{vn.audience.value}</b>
                  <span className="text-sm leading-tight text-paper/60">{vn.audience.label}</span>
                </span>
                <a href={vn.link} target="_blank" rel="noopener noreferrer" className="creator-link">
                  <BrandIcon id="instagram" size={15} />
                  <span>@{vn.handle}</span>
                  <ArrowUpRight size={15} aria-hidden />
                </a>
              </div>
            </div>
          </article>

          <article id={`fikr-${reel.id}`} className="rv-stage rv-orange reveal" style={{ transitionDelay: "120ms" }}>
            <div className="rv-stage-top">
              <span className="label text-[#ffb98a]">{reel.label}</span>
            </div>
            <div className="flex flex-1 items-center justify-center py-8 md:py-10">
              <ReelPlayer id={reel.id} src={reel.src} poster={reel.poster} label={reel.project} />
            </div>
            <div>
              <h3 className="display text-[clamp(24px,2.4vw,32px)]">{reel.project}</h3>
              <p className="mt-2 text-paper/60">{reel.text}</p>
              <a
                href={reel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-medium underline decoration-paper/25 underline-offset-4 transition-colors hover:decoration-paper"
              >
                {reel.linkLabel}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* yugurik yozuv — mijozlarning o‘z so‘zlari */}
      <div className="marquee -mx-5 my-20 md:-mx-10 md:my-28" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="marquee-group">
              {reviews.marquee.map((w, j) => (
                <span key={w} className={`marquee-item ${j % 2 ? "is-solid" : ""}`}>
                  {w}
                  <span className="marquee-star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* yozishmalar */}
      <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-3 xl:gap-x-10">
        {chats.map((c, i) => (
          <ChatReviewCard key={c.id} c={c} i={i} />
        ))}
      </div>
    </section>
  );
}
