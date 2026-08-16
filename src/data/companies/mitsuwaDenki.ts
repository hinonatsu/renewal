import type { CorporateData } from "./types";

export const mitsuwaDenki: CorporateData = {
  slug: "mitsuwa-denki",
  name: "満和電気工業株式会社",
  latin: "MITSUWA ELECTRICAL ENGINEERING",
  industry: "電気設備設計・施工",
  location: "茨城県常総市大輪町2275",
  postal: "300-2512",
  phone: "0297-24-3746",
  fax: "0297-24-5736",
  heroEyebrow: "ELECTRICAL ENGINEERING",
  heroCopy: "電気を設計し、\n現場へつなぐ。",
  description: "常総市を拠点に、電気設備の設計と施工を行う会社です。",
  accent: "#2563a8",
  dark: "#101e2e",
  motif: "electric",
  nav: [
    { label: "HOME", href: "/renewal/mitsuwa-denki" },
    { label: "SERVICE", href: "/renewal/mitsuwa-denki/service" },
    { label: "COMPANY", href: "/renewal/mitsuwa-denki/company" },
    { label: "CONTACT", href: "/renewal/mitsuwa-denki/contact" },
  ],
  facts: [
    { label: "会社名", value: "満和電気工業株式会社" },
    { label: "所在地", value: "〒300-2512 茨城県常総市大輪町2275" },
    { label: "事業", value: "電気設備設計・施工" },
  ],
  sources: [
    { sourceUrl: "https://joso.or.jp/member-info/construction-info/", sourcePage: "常総市商工会 会員情報", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://info.gbiz.go.jp/hojin/ichiran?hojinBango=2050001029536", sourcePage: "Gビズインフォ", retrievedAt: "2026-08-16" },
  ],
};

