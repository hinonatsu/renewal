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
  sources: [
    { sourceUrl: "https://joso.or.jp/member-info/construction-info/", sourcePage: "常総市商工会 会員情報", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://info.gbiz.go.jp/hojin/ichiran?hojinBango=2050001029536", sourcePage: "Gビズインフォ", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "独立した公式サイトは確認できていません。業務内容は企業提出求人票と公的・地域団体情報に基づくため、正式公開前に企業確認が必要です。",
};
