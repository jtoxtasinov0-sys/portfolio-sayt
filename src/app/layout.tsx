import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Matn va interfeys — SF Pro Display. Apple litsenziyasi uni saytga fayl qilib joylashga ruxsat bermaydi,
// shuning uchun tizim shrifti sifatida chaqiriladi (iPhone/Mac'da va SF o‘rnatilgan kompyuterda — haqiqiy SF).
// Boshqa qurilmalarda unga eng yaqin bepul shrift — Inter (Google Fonts, OFL)
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

// Anton (Google Fonts, OFL — tijoriy saytda bepul): baland, ensiz, qalin.
// PORTFOLIO va bo‘lim sarlavhalari
const anton = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description: site.description,
  alternates: { canonical: "/" },
  // Rasm — app/opengraph-image.jpg (saytning bosh ekrani, 1200×630): Next.js og:image teglarini o‘zi qo‘yadi
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "uz_UZ",
    type: "website",
  },
  // Katta rasmli kartochka; rasm, sarlavha va tavsif openGraph'dan olinadi
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#eef2ea",
};

// Barqaror ekran balandligi (--vh = 1% balandlik, px). Telefonda manzil paneli yig‘ilib-ochilganda
// svh/vh har kadrda o‘zgaradi va hero sakraydi — shuning uchun qiymat faqat eni o‘zgarganda
// (telefon burilganda) yangilanadi. Kichik (panel ochiq) balandlik olinadi — tugmalar panel ostida qolmaydi.
// Birinchi chizishdan oldin ishlaydi: sakrash ham, miltillash ham yo‘q.
const VIEWPORT_SCRIPT = `(function(){try{
var d=document.documentElement,w=-1,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function m(){var ih=innerHeight,p=document.createElement("div");
p.style.cssText="position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
d.appendChild(p);var h=p.offsetHeight;d.removeChild(p);return h>200?Math.min(h,ih):ih}
function s(){var iw=innerWidth;if(iw!==w||fine){w=iw;var h=m();if(h>0)d.style.setProperty("--vh",h/100+"px")}}
s();addEventListener("resize",s);addEventListener("orientationchange",function(){setTimeout(function(){w=-1;s()},300)});
}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${inter.variable} ${anton.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VIEWPORT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
