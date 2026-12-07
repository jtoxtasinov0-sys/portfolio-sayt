// Brend va kontaktlar. Bo‘sh qolgan maydonlar saytda ko‘rinmaydi.
export const site = {
  // TODO: ismingizni yozing
  name: "[Ismingiz]",
  role: "AI mutaxassis",
  url: "https://example.uz", // TODO: domen
  description:
    "AI agentlar, Telegram botlar, Mini App va landing page. Biznesdagi takroriy ishlarni AI’ga topshiraman.",
  contacts: {
    telegram: "", // TODO: masalan "username" (@ belgisiz)
    instagram: "", // TODO
    phone: "", // TODO: "+998 90 000 00 00"
  },
  year: 2026,
} as const;

export function telegramLink(text?: string) {
  const u = site.contacts.telegram;
  if (!u) return null;
  return `https://t.me/${u}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
