// Saytdagi barcha matnlar shu yerda. Qisqa yozamiz.
// Qoida: soxta raqam, sharh yoki natija yozilmaydi. null — saytda ko‘rsatilmaydi.

export const hero = {
  // rasm orqasidagi katta yozuv: har doim bitta qator, tik cho‘zilgan
  wordmark: "Portfolio",
  lead: "Biznesingizga AI xodim: javob, buyurtma va hisobot o‘zi ishlaydi.",
  status: "Loyihalar qabul qilinmoqda",
  primaryCta: "Bog‘lanish",
  secondaryCta: "Ishlar",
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
];

export const contact = {
  title: "Gaplashamiz",
  text: "Vazifangizni yozing — bepul maslahat beraman.",
  perks: ["Bepul konsultatsiya", "Aniq narx", "Kod sizniki"],
  serviceOptions: ["AI agentlar", "AI menejer-bot", "Telegram bot / Mini App", "Landing page", "Bilmayman"],
};
