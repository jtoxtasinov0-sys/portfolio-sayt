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
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    locale: "uz_UZ",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#eef2ea",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${inter.variable} ${anton.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
