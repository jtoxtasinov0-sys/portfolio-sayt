// Saytdagi barcha matnlar shu yerda. Qisqa yozamiz.
// Qoida: soxta raqam, sharh yoki natija yozilmaydi. null — saytda ko‘rsatilmaydi.

export const hero = {
  // rasm orqasidagi katta yozuv: har doim bitta qator, tik cho‘zilgan
  wordmark: "Portfolio",
  lead: "Biznesingizga AI xodim: javob, buyurtma va hisobot o‘zi ishlaydi.",
  status: "Loyihalar qabul qilinmoqda",
  primaryCta: "Bog‘lanish",
  secondaryCta: "Ishlar",
  proof: "Mijozlar fikri",
  proofShort: "Fikrlar",
  // haqiqiy faktlar
  facts: [
    { value: "13", label: "AI agent ishlaydi" },
    { value: "6", label: "faol loyiha" },
  ],
};

export const statement = {
  label: "Tanish holatmi?",
  lines: [
    "Mijoz javob kutib, ketib qoladi.",
    "Buyurtmalar chatda yo‘qoladi.",
    "Kontentga vaqt qolmaydi.",
  ],
  answer: "Bularni AI qiladi.",
};

export type Service = {
  title: string;
  text: string;
  points: string[];
  duration: string | null; // TODO: masalan "1–2 hafta"
  price: string | null; // TODO: masalan "$200 dan"
};

export const services: Service[] = [
  {
    title: "AI agentlar tizimi",
    text: "Telegram guruhida ishlaydigan AI jamoa.",
    points: ["Reja va hisobot", "Kontent g‘oyalari", "3D ofis paneli"],
    duration: null,
    price: null,
  },
  {
    title: "AI menejer-bot",
    text: "Direct va Telegram’ga AI javob yozadi, siz tasdiqlaysiz.",
    points: ["Direct va Telegram", "Lidlar ro‘yxati", "24/7"],
    duration: null,
    price: null,
  },
  {
    title: "Telegram bot va Mini App",
    text: "Do‘koningiz Telegram ichida.",
    points: ["Katalog va savat", "Buyurtma admin’ga", "PWA ilova"],
    duration: null,
    price: null,
  },
  {
    title: "Landing page",
    text: "Arizalar to‘g‘ri Telegram’ingizga keladi.",
    points: ["Ariza → Telegram", "Mobil uchun", "SEO"],
    duration: null,
    price: null,
  },
];

export const brain = {
  title: "Ikkinchi miya",
  text: "O‘zim ishlatadigan AI jamoa: 13 agent Telegram’da reja, hisobot va javob tayyorlaydi. Men faqat tasdiqlayman.",
  groups: [
    { name: "Boshqaruv", agents: ["Bosh agent", "Reja", "Hisobot", "Tahlil", "Nazorat"] },
    { name: "Kontent", agents: ["Ssenariy", "Kanal", "Karusel", "Storis", "Montaj"] },
    { name: "Biznes", agents: ["Loyihalar", "Sotuv", "Moliya"] },
  ],
  note: "Bilmasa — o‘ylab topmaydi, so‘raydi.",
  link: "https://montaj.179.197.255.13.sslip.io/ofis/",
  linkLabel: "3D ofisni ko‘rish",
  image: "/images/projects/ofis.jpg",
};

// Veb-saytlar — brauzer oynasida, Mini App'lar — telefonda. Rasm yo‘q bo‘lsa (null) — faqat matn.
export type Project = {
  name: string;
  type: string;
  text: string;
  tags: string[];
  link: string;
  linkLabel: string;
  image: string | null;
  tint: string; // karta fonidagi yumshoq rang (loyiha brendidan)
  review?: string; // shu loyiha bo‘yicha mijoz fikri bo‘lsa — uning id'si (reviews ichida)
};

export const sites: Project[] = [
  {
    name: "Montaj Club",
    type: "Veb-platforma + bot",
    text: "Montajorlar uchun portfolio, reyting va buyurtmalar.",
    tags: ["Next.js", "Telegram bot", "PWA"],
    link: "https://montajclub.com/",
    linkLabel: "montajclub.com",
    image: "/images/projects/sites/montaj.webp",
    tint: "#cfd6d8",
  },
  {
    name: "Motion Mastery Club",
    type: "Landing page",
    text: "Motion-montaj kursi: interaktiv demo va tariflar.",
    tags: ["Landing page", "Interaktiv demo"],
    link: "https://adhamov-motion.vercel.app/",
    linkLabel: "adhamov-motion.vercel.app",
    image: "/images/projects/sites/motion.webp",
    tint: "#f0c9a8",
    review: "motion",
  },
];

export const apps: Project[] = [
  {
    name: "Tayyor & Sweet",
    type: "Mini App",
    text: "Shirinliklar do‘koni: savat va yetkazish.",
    tags: ["Next.js", "Mini App", "PWA"],
    link: "https://t.me/tayyorsweet_bot",
    linkLabel: "@tayyorsweet_bot",
    image: "/images/projects/screens/tayyor.webp",
    tint: "#efc8da",
    review: "tayyor",
  },
  {
    name: "Lusso Brand",
    type: "Mini App",
    text: "Oyoq kiyim, ko‘zoynak va atirlar.",
    tags: ["Mini App", "Telegram bot"],
    link: "https://t.me/lusso_brand_bot",
    linkLabel: "@lusso_brand_bot",
    image: "/images/projects/screens/lusso.webp",
    tint: "#e2d3ae",
    review: "lusso",
  },
  {
    name: "IPPO by Fotimazuhra",
    type: "Mini App",
    text: "Koreya kosmetikasi va vitaminlar.",
    tags: ["Mini App", "Telegram bot"],
    link: "https://t.me/IPPO_by_fotimazuhrabot",
    linkLabel: "@IPPO_by_fotimazuhrabot",
    image: "/images/projects/screens/ippo.webp",
    tint: "#e8dcc4",
    review: "ippo",
  },
  {
    name: "Moliyachi Pro",
    type: "Bot + Mini App",
    text: "Kirim, chiqim, qarz va hisobotlar.",
    tags: ["Mini App", "Hisobotlar"],
    link: "https://t.me/moliyachi_pro_bot",
    linkLabel: "@moliyachi_pro_bot",
    image: null, // TODO: Mini App skrinshoti kelsa — /images/projects/screens/moliyachi.webp
    tint: "#c9d5ec",
  },
];

// Fikr egalarining Instagram profillari (profil skrinshotlaridan, 2026-yil dekabr holati).
export type Profile = {
  name: string;
  role: string;
  avatar: string;
  verified?: boolean;
  followers: string; // Instagram obunachilari, masalan "79.3K"
  link: { app: "instagram" | "telegram"; handle: string; href: string };
};

const ig = (handle: string) => ({ app: "instagram" as const, handle, href: `https://www.instagram.com/${handle}/` });

export const profiles = {
  noir: {
    name: "Noir Nabiev",
    role: "Bloger · YouTuber",
    avatar: "/images/reviews/noir-avatar.webp",
    verified: true,
    followers: "554K",
    link: ig("noir_nabiev"),
  },
  adhamov: {
    name: "Asilbek Adhamov",
    role: "Motion Mastery Club · motion dizayn kursi",
    avatar: "/images/reviews/adhamov-avatar.webp",
    verified: true,
    followers: "7.9K",
    link: ig("adhamov.motion"),
  },
  ippo: {
    name: "IPPO Korea",
    role: "Jenshen va kosmetika",
    avatar: "/images/reviews/ippo-avatar.webp",
    followers: "79.3K",
    link: ig("ippo_by_fotimazuhra"),
  },
  tayyor: {
    name: "Tayyor & Sweet",
    role: "Koreyada yarimtayyor mahsulotlar",
    avatar: "/images/reviews/tayyor-avatar.webp",
    followers: "20K",
    // TODO: Instagram username to‘liq kelsa — ig("...") ga almashtirish
    link: { app: "telegram", handle: "tayyorsweet_bot", href: "https://t.me/tayyorsweet_bot" },
  },
  lusso: {
    name: "Lusso Brand",
    role: "Krossovka · parfyum · ko‘zoynak",
    avatar: "/images/reviews/lusso-avatar.webp",
    followers: "12.3K",
    link: ig("lusso_brand.kr"),
  },
} satisfies Record<string, Profile>;

// Mijozlar fikri — faqat haqiqiy yozishma va videolar. Chatdagi matnlar o‘zgartirilmagan (asl skrinshot ham bor).
export type ChatReview = {
  id: string;
  app: "instagram" | "telegram";
  quote: string; // katta yozuv: mijoz so‘zlari lotinchada
  client: string;
  project: string;
  avatar: string | null; // null — bosh harflar
  initials: string;
  tint?: string; // bosh harflar fonining rangi
  lead?: { text: string; time: string }; // mijozning oldingi xabari (mening javobimdan oldin)
  day: string | null;
  me: { text: string; time: string; quote?: { name: string; text: string } };
  preview: { image: string | null; site: string; title: string; text: string | null; domain: string } | null;
  // javob: matn yoki ovozli xabar (peaks — to‘lqin shakli, audiodan hisoblangan)
  reply: { text: string; time: string; voice?: { src: string; duration: number; peaks: number[] } };
  shot: { src: string; width: number; height: number };
  profile?: Profile; // mijozning Instagram sahifasi
};

export const reviews = {
  title: "Mijozlar nima deydi",
  note: "Yozishma, video va ovozli xabarlar — tahrirsiz, qanday bo‘lsa shunday.",
  // yugurik yozuv: mijozlarning o‘z so‘zlari
  // fikr qoldirganlarning jami auditoriyasi: 554K + 79.3K + 20K + 12.3K + 7.9K ≈ 673K
  reach: { value: "670K+", label: "fikr qoldirganlarning Instagram’dagi jami obunachisi" },
  marquee: ["Buncha chiroyli", "Rahmat", "Mashaallah", "Yaxshi chiqibdi", "Alloh rozi bo‘lsin", "Katta sog‘ bo‘ling"],
  videoNote: {
    id: "video",
    src: "/videos/fikr-video.mp4",
    poster: "/images/reviews/fikr-video-poster.webp",
    duration: 17,
    label: "Video-fikr",
    profile: profiles.noir,
  },
  reel: {
    id: "motion",
    src: "/videos/motion-reel.mp4",
    poster: "/images/reviews/motion-reel-poster.webp",
    label: "Sayt videoda",
    project: "Motion Mastery Club",
    link: "https://adhamov-motion.vercel.app/",
    linkLabel: "Saytni ochish",
    profile: profiles.adhamov,
  },
  chats: [
    {
      id: "tayyor",
      app: "instagram",
      quote: "Buncha chiroyli chiqipti, rahmat!",
      client: "Tayyor & Sweet",
      project: "Mini App · shirinliklar do‘koni",
      avatar: "/images/reviews/tayyor-logo.webp",
      initials: "TS",
      day: "9-oktabr, 14:24",
      me: {
        text: "Assalamu alaykum yaxshimisiz? Siz uchun mini app yasagan edim ko‘rib berasizmi agar maqul kelsa o‘rnatib beraman",
        time: "",
      },
      preview: {
        image: "/images/reviews/tayyor-preview.webp",
        site: "",
        title: "Tayyor & Sweet 🍰",
        text: null,
        domain: "vercel.app",
      },
      reply: {
        text: "Ва алейкум ассалом яхшимисиз бунча чиройли чикипти рахмат катта сог булинг",
        time: "14:24",
      },
      shot: { src: "/images/reviews/tayyor-chat.webp", width: 860, height: 1037 },
      profile: profiles.tayyor,
    },
    {
      id: "ippo",
      app: "telegram",
      quote: "Mashaallah, yaxshi chiqibdi",
      client: "Fotima Zuhra",
      project: "IPPO · Koreya kosmetikasi",
      avatar: null,
      initials: "FZ",
      day: null,
      me: { text: "https://ippo-miniapp.vercel.app", time: "15:22" },
      preview: {
        image: null,
        site: "IPPO by Fotima Zuhra",
        title: "IPPO by Fotima Zuhra — Koreya kosmetikasi",
        text: "Koreyadan original kosmetika, jenshen, kollagen va vitaminlar — O‘zbekiston va Koreya bo‘ylab yetkazib berish",
        domain: "ippo-miniapp.vercel.app",
      },
      reply: { text: "Assalomu aleykum Mashaallah yaxshi chiqibdi", time: "15:43" },
      shot: { src: "/images/reviews/ippo-chat.webp", width: 860, height: 1314 },
      profile: profiles.ippo,
    },
    {
      id: "lusso",
      app: "telegram",
      quote: "Raxmat, Alloh rozi bo‘lsin",
      client: "Nurulloh aka",
      project: "Lusso Brand · oyoq kiyim, ko‘zoynak, atirlar",
      avatar: null,
      initials: "NA",
      tint: "linear-gradient(160deg, #e9cf8f, #a5803b)",
      lead: { text: "Raxmat 🤝 Alloh rozi bolsin", time: "" },
      day: "8-dekabr",
      me: {
        text: "Amiin aytganiz kelsin",
        time: "20:49",
        quote: { name: "Nurulloh aka", text: "Raxmat 🤝 Alloh rozi bolsin" },
      },
      preview: null,
      reply: {
        text: "",
        time: "12:25",
        voice: {
          src: "/videos/lusso-ovoz.m4a",
          duration: 44,
          peaks: [
            0.66, 0.83, 0.86, 0.63, 0.65, 0.72, 0.7, 0.51, 0.7, 0.73, 0.73, 0.65, 1.0, 0.71, 0.74, 0.72, 0.86, 0.4,
            0.86, 0.75, 0.62, 0.54, 0.53, 0.59, 0.63, 0.69, 0.75, 0.57, 0.75, 0.58, 0.72, 0.64, 0.54, 0.48, 0.93, 0.87,
            0.71, 0.78, 0.64, 0.52, 0.12, 0.62, 0.72, 0.6, 0.54, 0.56, 0.2, 0.78, 0.68, 0.59, 0.62, 0.4,
          ],
        },
      },
      shot: { src: "/images/reviews/lusso-chat.webp", width: 860, height: 1545 },
      profile: profiles.lusso,
    },
  ] satisfies ChatReview[],
};

export const process = [
  { title: "Tanishuv", text: "Vazifani tushunaman" },
  { title: "Taklif", text: "Muddat va narx" },
  { title: "Prototip", text: "Oldindan ko‘rasiz" },
  { title: "Ishlab chiqish", text: "Siz bilan birga" },
  { title: "Ishga tushirish", text: "Topshiraman" },
];

export const faq = [
  {
    q: "AI xato javob bermaydimi?",
    a: "Yuborishdan oldin siz tasdiqlaysiz. Bilmasa — so‘raydi.",
  },
  {
    q: "Texnik bilim kerakmi?",
    a: "Yo‘q. Hammasi Telegram’da, tugma bosasiz xolos.",
  },
  {
    q: "Narxi va muddati qancha?",
    a: "Vazifaga bog‘liq. Konsultatsiyada aniq aytaman.",
  },
  {
    q: "Natijani oldindan ko‘ramanmi?",
    a: "Ha. Ishlab chiqishdan oldin prototip ko‘rsataman, keyin siz bilan birga qilamiz.",
  },
  {
    q: "Kod kimniki bo‘ladi?",
    a: "Sizniki. Ishga tushirgach hammasini topshiraman.",
  },
];

export const contact = {
  title: "Gaplashamiz",
  text: "Vazifangizni yozing — bepul maslahat beraman.",
  perks: ["Bepul konsultatsiya", "Aniq narx", "Kod sizniki"],
  serviceOptions: ["AI agentlar", "AI menejer-bot", "Telegram bot / Mini App", "Landing page", "Bilmayman"],
};
