import type { CorporateData } from "./types";

export const kuraEnterprise: CorporateData = {
  slug: "kura-enterprise",
  name: "株式会社クラエンタープライズ",
  latin: "KURA ENTERPRISE",
  industry: "総合建設・不動産・電気工事",
  location: "茨城県常総市水海道栄町2525-2 クラ第一ビル内",
  postal: "303-0024",
  phone: "0297-23-3988",
  fax: "0297-22-1476",
  heroEyebrow: "BUILDING THE LOCAL STANDARD",
  heroCopy: "建設・不動産・設備工事を\n常総市で",
  description: "建築・土木・給排水・電気設備と、不動産の相談に対応しています。",
  accent: "#a54932",
  dark: "#1d2529",
  motif: "grid",
  nav: [
    { label: "HOME", href: "/renewal/kura-enterprise" },
    { label: "BUSINESS", href: "/renewal/kura-enterprise/business" },
    { label: "REAL ESTATE", href: "/renewal/kura-enterprise/real-estate" },
    { label: "COMPANY", href: "/renewal/kura-enterprise/company" },
    { label: "CONTACT", href: "/renewal/kura-enterprise/contact" },
  ],
  facts: [
    { label: "会社名", value: "株式会社クラエンタープライズ" },
    { label: "所在地", value: "〒303-0024 茨城県常総市水海道栄町2525-2 クラ第一ビル内" },
    { label: "創業", value: "昭和45年" },
    { label: "事業", value: "総合建設・不動産・電気工事" },
  ],
  sources: [
    { sourceUrl: "http://www.kura-ep.co.jp/index.htm.htm", sourcePage: "公式トップ", retrievedAt: "2026-08-16" },
    { sourceUrl: "http://www.kura-ep.co.jp/kaisyaannai.htm", sourcePage: "会社案内", retrievedAt: "2026-08-16" },
    { sourceUrl: "http://www.kura-ep.co.jp/kouji.htm", sourcePage: "建築・電気", retrievedAt: "2026-08-16" },
  ],
  contacts: [
    { label: "建築部", phone: "0297-23-1335", fax: "0297-22-1476" },
    { label: "不動産部", phone: "0297-23-3988", fax: "0297-22-1476" },
  ],
  verificationNote: "現行の建設業許可、宅地建物取引業免許、資格者数、募集中物件は、正式公開前に企業確認が必要です。",
};
