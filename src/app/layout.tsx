import type { Metadata } from "next";
import { Geist, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const english = Geist({
  variable: "--font-en",
  subsets: ["latin"],
  display: "swap",
});

const japanese = Noto_Sans_JP({
  variable: "--font-jp",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"),
  title: "B2B Web Design Studio | 事業の価値を、伝わるかたちへ",
  description: "企業の技術・サービス・信頼を、明快な情報設計と端正なデザインで伝えるWeb制作サービスです。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" data-scroll-behavior="smooth" className={`${japanese.variable} ${english.variable}`}>
      <body>{children}</body>
    </html>
  );
}
