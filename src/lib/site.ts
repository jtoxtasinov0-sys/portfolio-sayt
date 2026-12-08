// Brend va kontaktlar. Bo‘sh qolgan maydonlar saytda ko‘rinmaydi.
type Contacts = { telegram: string; instagram: string; phone: string };

export const site = {
  name: "Abdurahmon",
  role: "AI mutaxassis",
  // Havola ulashilganda rasm va sarlavha shu manzil bilan chiqadi (og:image, og:url)
  url: "https://portfolio.179.197.255.13.sslip.io",
  description:
    "AI agentlar, Telegram bot, Mini App va landing page.",
  contacts: {
    telegram: "abdurahm0n_1", // @ belgisiz
    instagram: "abdurahmon.tu",
    phone: "", // TODO: "+998 90 000 00 00"
  } as Contacts,
  year: 2026,
} as const;

export function telegramLink(text?: string) {
  const u = site.contacts.telegram;
  if (!u) return null;
  return `https://t.me/${u}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export type Social = {
  id: "telegram" | "instagram";
  label: string;
  handle: string;
  href: string;
  cta: string;
};

// Faqat profil havolasi — obunachilar soni hech qayerda ko‘rsatilmaydi.
export function socials(): Social[] {
  const { telegram: tg, instagram: ig } = site.contacts;
  const list: Social[] = [];
  if (tg)
    list.push({
      id: "telegram",
      label: "Telegram",
      handle: `@${tg}`,
      href: telegramLink("Assalomu alaykum! Saytingizdan yozyapman.")!,
      cta: "Yozish",
    });
  if (ig)
    list.push({
      id: "instagram",
      label: "Instagram",
      handle: `@${ig}`,
      href: `https://www.instagram.com/${ig}/`,
      cta: "Kuzatish",
    });
  return list;
}
