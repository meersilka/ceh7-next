import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import Cursor from "@/components/Cursor";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ЦЕХ 7 — Техцентр полного цикла",
  description:
    "Стационарный техцентр на 14 постов в Москве. Точная диагностика, прозрачный ремонт, понятный отчёт. От 1 500 ₽.",
  openGraph: {
    title: "ЦЕХ 7 — Техцентр полного цикла",
    description: "Точная диагностика, прозрачный ремонт, понятный отчёт.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LenisProvider />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
