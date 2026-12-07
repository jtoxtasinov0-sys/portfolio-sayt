// Saytdagi ariza → Telegram bot. .env.local: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID

type Lead = { name?: unknown; phone?: unknown; service?: unknown; note?: unknown; website?: unknown };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Lead;
  try {
    body = (await request.json()) as Lead;
  } catch {
    return Response.json({ error: "Noto‘g‘ri so‘rov" }, { status: 400 });
  }

  // honeypot: bot to‘ldirgan bo‘lsa — jim qabul qilamiz
  if (str(body.website, 200)) return Response.json({ ok: true });

  const name = str(body.name, 80);
  const phone = str(body.phone, 40);
  const service = str(body.service, 60);
  const note = str(body.note, 1000);

  if (name.length < 2 || phone.replace(/\D/g, "").length < 7) {
    return Response.json({ error: "Ism va telefonni to‘liq yozing" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return Response.json({ error: "Ariza qabul qilish hali ulanmagan" }, { status: 503 });
  }

  const text = [
    "🆕 Saytdan yangi ariza",
    `👤 ${name}`,
    `📞 ${phone}`,
    `🧩 ${service || "—"}`,
    note ? `📝 ${note}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
  });

  if (!res.ok) {
    return Response.json({ error: "Yuborib bo‘lmadi" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
