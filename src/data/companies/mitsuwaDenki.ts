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
  heroCopy: "電気設備を\n設計から施工まで\n一貫対応",
  description: "打ち合わせと現場調査を起点に、図面・見積、配管・配線、器具取付、埋設配管まで対応します。",
  heroActions: [
    { label: "対応工事を見る", href: "/renewal/mitsuwa-denki/service" },
    { label: "電話で相談する", href: "tel:0297243746", secondary: true },
  ],
  contactIntro: "電気設備工事の内容と現場所在地をお伝えのうえ、代表窓口へご相談ください。",
  accent: "#2563a8",
  dark: "#101e2e",
  motif: "electric",
  heroImage: "/images/mitsuwa-denki/hero-illustration.png",
  heroImageAlt: "配電盤、照明、配管・配線を描いた電気設備工事のイラスト",
  heroCaption: "現場調査と設計から、配管・配線、器具取付まで。",
  heroTags: ["SURVEY", "DESIGN", "WIRING", "INSTALLATION"],
  inquiryTopics: ["現場調査", "設計・見積", "配管・配線", "器具取付"],
  nav: [
    { label: "HOME", href: "/renewal/mitsuwa-denki" },
    { label: "SERVICE", displayLabel: "工事内容", href: "/renewal/mitsuwa-denki/service" },
    { label: "COMPANY", href: "/renewal/mitsuwa-denki/company" },
    { label: "CONTACT", href: "/renewal/mitsuwa-denki/contact" },
  ],
  facts: [
    { label: "会社名", value: "満和電気工業株式会社" },
    { label: "所在地", value: "〒300-2512 茨城県常総市大輪町2275" },
    { label: "事業", value: "電気設備設計・施工" },
  ],
};
