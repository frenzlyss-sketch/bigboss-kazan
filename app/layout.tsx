import type { Metadata, Viewport } from "next";
import { Golos_Text, Unbounded } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://frenzlyss-sketch.github.io/bigboss-kazan";
const IMG = "/bigboss-kazan/images/hero-atelier.webp";

export const viewport: Viewport = {
  themeColor: "#EBECEE",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "BIG BOSS | Детейлинг-ателье в Казани на Аделя Кутуя, 106Б",
  description:
    "Детейлинг-студия BIG BOSS в Казани: защита кузова полиуретановой пленкой PPF, керамическое покрытие 9H, полировка, химчистка и сертификат гарантии от 2 до 10 лет.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "BIG BOSS Detailing Казань",
    title: "BIG BOSS | Детейлинг-ателье в Казани, ул. Аделя Кутуя, 106Б",
    description: "537 видов детейлинг-услуг в открытом боксе Open Space. Гарантия студии от 2 до 10 лет.",
    images: [{ url: IMG, width: 1376, height: 768, alt: "BIG BOSS Детейлинг Казань" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BIG BOSS | Детейлинг в Казани",
    description: "Оклейка полиуретаном PPF, керамика 9H и реставрация салона в открытом боксе Open Space.",
    images: [IMG],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${unbounded.variable} ${golos.variable} h-full`}>
      <body className="min-h-full bg-[#EBECEE] text-[#1B1D20] selection:bg-[#A95A32] selection:text-white">
        {children}
      </body>
    </html>
  );
}
