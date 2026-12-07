// Saytdagi barcha matnlar shu yerda.
// Qoida: soxta raqam, sharh yoki natija yozilmaydi. null — saytda ko‘rsatilmaydi.

export const hero = {
  // rasm orqasidagi katta yozuv: har doim bitta qator, tik cho‘zilgan. "AI mutaxassis" menyuda ism ostida
  wordmark: "Portfolio",
  lead: "Biznesingizga AI xodim qo‘shaman: savollarga javob, buyurtma va hisobot o‘zi ishlaydi — siz faqat tasdiqlaysiz.",
  status: "Yangi loyihalar qabul qilinmoqda",
  primaryCta: "Loyihani muhokama qilish",
  secondaryCta: "Ishlarni ko‘rish",
  // Yuz kameraga burilganda chiqadigan 2 ta fakt (haqiqiy)
  facts: [
    { value: "13", label: "AI agent har kuni ishlaydi" },
    { value: "6", label: "loyiha ishlab turibdi" },
  ],
};

export const statement = {
  label: "Tanish holatmi?",
  lines: [
    "Mijoz Direct’da javob kutib, boshqa do‘konga ketadi.",
    "Buyurtmalar chat va daftar orasida yo‘qoladi.",
    "Storis va ssenariy uchun vaqt qolmaydi.",
    "Oy oxirida nima qolgani noma’lum.",
  ],
  answer: "Bu ishlarni AI qiladi. Siz faqat tasdiqlaysiz.",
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
    text: "Biznesingizga mos AI jamoa: reja, hisobot, tahlil, kontent, sotuv va moliya agentlari Telegram guruhida ishlaydi.",
    points: ["Kunlik reja va hisobot", "Kontent g‘oyalari", "Tasdiqlash tugmalari", "3D ofis paneli"],
    duration: null,
    price: null,
  },
  {
    title: "AI menejer-bot",
    text: "Instagram va Telegram savollariga AI javob qoralamasini yozadi, lidni ro‘yxatga qo‘shadi. Siz «Yuborish»ni bosasiz.",
    points: ["Direct va Telegram", "Lidlar ro‘yxati", "Bilmasa — sizdan so‘raydi", "24/7"],
    duration: null,
    price: null,
  },
  {
    title: "Telegram bot va Mini App",
    text: "Do‘koningiz Telegram ichida: katalog, savat, buyurtma va yetkazish. Telefonga ilova sifatida o‘rnatiladi.",
    points: ["Katalog va savat", "Buyurtma admin’ga", "Yetkazish / olib ketish", "PWA ilova"],
    duration: null,
    price: null,
  },
  {
    title: "Landing page",
    text: "Bir sahifali sotuvchi sayt: arizalar to‘g‘ridan-to‘g‘ri Telegram’ingizga keladi.",
    points: ["Ariza → Telegram", "Mobil uchun", "SEO", "Tez yuklanadi"],
    duration: null,
    price: null,
  },
];

export const brain = {
  title: "Ikkinchi miya",
  text: "O‘zim har kuni ishlatadigan AI jamoa. 13 agent Telegram guruhida o‘z bo‘limida ishlaydi: ertalab reja so‘raydi, kechqurun hisobot beradi, Instagram Direct’ga javob qoralamasini yozadi. Men faqat «Yuborish» yoki «Kerak emas»ni bosaman.",
  groups: [
    { name: "Boshqaruv", agents: ["Bosh agent", "Reja", "Hisobot", "Tahlil", "Nazorat"] },
    { name: "Kontent", agents: ["Ssenariy", "Kanal", "Karusel", "Storis", "Montaj"] },
    { name: "Biznes", agents: ["Loyihalar", "Sotuv", "Moliya"] },
  ],
  note: "Bilmagan narsasini o‘ylab topmaydi — «aniqlab aytaman» deb yozadi va mendan so‘raydi.",
  link: "https://montaj.179.197.255.13.sslip.io/ofis/",
  linkLabel: "3D ofisni ochish",
  image: "/images/projects/ofis.jpg",
};

// Loyihalar ikki xil ko‘rsatiladi: veb-saytlar — kompyuter skrinshoti (brauzer oynasida),
// Telegram Mini App'lar — telefondagi haqiqiy skrinshot. Rasm yo‘q bo‘lsa (null) — faqat matn.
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
    type: "Veb-platforma + Telegram bot",
    text: "Montajorlar va videograflar maydoni: portfolio, reyting, buyurtmalar. 3 til, Gmail orqali kirish, loyiha xonasi, 2 GB gacha fayllar bot orqali, TOP to‘lovi avtomatik tasdiqlanadi.",
    tags: ["Next.js", "Telegram bot", "PWA"],
    link: "https://montajclub.com/",
    linkLabel: "montajclub.com",
    image: "/images/projects/sites/montaj.webp",
    tint: "#cfd6d8",
  },
  {
    name: "Motion Mastery Club",
    type: "Landing page — onlayn kurs",
    text: "Motion-montaj kursi uchun minimalist landing: interaktiv Graph Editor demo, 30+ animatsiya vitrinasi, ikki tarif, savol-javob va Telegram orqali yozilish.",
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
    type: "Telegram Mini App",
    text: "Tort, shirinlik va yarim tayyor mahsulotlar do‘koni: kategoriyalar, savat, olib ketish yoki yetkazish, oldindan buyurtma. Telefonga ilova bo‘lib o‘rnatiladi.",
    tags: ["Next.js", "Mini App", "PWA"],
    link: "https://t.me/tayyorsweet_bot",
    linkLabel: "@tayyorsweet_bot",
    image: "/images/projects/screens/tayyor.webp",
    tint: "#efc8da",
  },
  {
    name: "Lusso Brand",
    type: "Telegram Mini App",
    text: "Premium oyoq kiyim, ko‘zoynak va atirlar do‘koni: kategoriyalar, qidiruv, sevimlilar va savat. Koreya bo‘ylab yetkazish.",
    tags: ["Mini App", "Telegram bot"],
    link: "https://t.me/lusso_brand_bot",
    linkLabel: "@lusso_brand_bot",
    image: "/images/projects/screens/lusso.webp",
    tint: "#e2d3ae",
  },
  {
    name: "IPPO by Fotimazuhra",
    type: "Telegram Mini App",
    text: "Koreyadan original kosmetika, jenshen, kollagen va vitaminlar: katalog, qidiruv, aksiyalar va savat. O‘zbekiston va Koreya bo‘ylab yetkazish.",
    tags: ["Mini App", "Telegram bot"],
    link: "https://t.me/IPPO_by_fotimazuhrabot",
    linkLabel: "@IPPO_by_fotimazuhrabot",
    image: "/images/projects/screens/ippo.webp",
    tint: "#e8dcc4",
  },
  {
    name: "Moliyachi Pro",
    type: "Telegram bot + Mini App",
    text: "Shaxsiy moliya yordamchisi: kirim, chiqim, qarzlar va hisobotlar. Kun, hafta, oy va yil kesimida dinamika.",
    tags: ["Mini App", "Hisobotlar"],
    link: "https://t.me/moliyachi_pro_bot",
    linkLabel: "@moliyachi_pro_bot",
    image: null, // TODO: Mini App ichidan skrinshot kelsa — /images/projects/screens/moliyachi.webp
    tint: "#c9d5ec",
  },
];

export const process = [
  { title: "Tanishuv", text: "Biznesingiz va vazifani tushunaman" },
  { title: "Taklif", text: "Nima qilinadi, muddat va narx" },
  { title: "Prototip", text: "Ishlashini oldindan ko‘rasiz" },
  { title: "Ishlab chiqish", text: "Bosqichma-bosqich, siz bilan" },
  { title: "Ishga tushirish", text: "Topshiraman va o‘rgataman" },
];

export const faq = [
  {
    q: "AI mijozga xato javob berib qo‘ymaydimi?",
    a: "AI faqat javob qoralamasini yozadi, yuborishdan oldin siz tasdiqlaysiz. Bilmagan narsasini o‘ylab topmaydi — «aniqlab aytaman» deydi va sizdan so‘raydi.",
  },
  {
    q: "Texnik bilim kerakmi?",
    a: "Yo‘q. Hammasi Telegram ichida ishlaydi: tugmalarni bosasiz, xolos. Topshirganda qanday ishlatishni ko‘rsatib beraman.",
  },
  {
    q: "Qancha vaqt ketadi va narxi qancha?",
    a: "Vazifaga bog‘liq. Bepul konsultatsiyada nima kerakligini aniqlaymiz, keyin aniq muddat va narxni aytaman.",
  },
  {
    q: "Qaysi ishlarni AI’ga topshirsa bo‘ladi?",
    a: "Takrorlanadigan hamma narsani: savollarga javob, buyurtma qabul qilish, kunlik hisobot, kontent g‘oyalari, kirim-chiqim hisobi.",
  },
];

export const contact = {
  title: "Keling, gaplashamiz",
  text: "Vazifangizni yozing — bepul konsultatsiyada nimani AI’ga topshirish mumkinligini aytaman.",
  perks: ["Bepul konsultatsiya", "Aniq muddat va narx", "Kod va akkauntlar sizniki"],
  serviceOptions: ["AI agentlar", "AI menejer-bot", "Telegram bot / Mini App", "Landing page", "Bilmayman"],
};
