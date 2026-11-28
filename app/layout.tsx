import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "cyrillic-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://frenzlyss-sketch.github.io/bigboss-kazan";
const IMG = "/bigboss-kazan/images/hero-detailing.webp";

export const viewport: Viewport = {
  themeColor: "#0D0F12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "BIG BOSS | Детейлинг-студия в Казани, ул. Аделя Кутуя, 106Б",
  description:
    "Детейлинг-центр BIG BOSS в Казани: оклейка полиуретановой пленкой, керамическая защита кузова, полировка, химчистка и сертификат гарантии от 2 до 10 лет.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "BIG BOSS Detailing Казань",
    title: "BIG BOSS | Детейлинг VIP-класса в Казани",
    description: "537 видов детейлинг-услуг на Аделя Кутуя, 106Б. Гарантия до 10 лет.",
    images: [{ url: IMG, width: 1376, height: 768, alt: "BIG BOSS Детейлинг Казань" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${syne.variable} ${jakarta.variable} h-full`}>
      <body className="min-h-full bg-[#0D0F12] text-[#F8FAFC] selection:bg-[#E11D48] selection:text-white">
        {children}
      </body>
    </html>
  );
}
