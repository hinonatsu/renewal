import type { CorporateData } from "./types";

export const jouryoku: CorporateData = {
  slug: "jouryoku",
  name: "常緑工業株式会社",
  latin: "JOURYOKU KOGYO",
  industry: "造園・一般土木・緑地保全",
  location: "茨城県常総市中妻町5192番地",
  phone: "0297-22-7106",
  fax: "0297-22-7417",
  email: "info@jouryoku.jp",
  heroEyebrow: "LANDSCAPE & ENVIRONMENT",
  heroCopy: "造園・土木\n緑地管理で\n地域の景観を整える",
  description: "庭園や施設前庭の造園、道路・護岸などの土木工事、工場・学校・野外施設の緑地管理に対応します。",
  heroActions: [
    { label: "施工例を見る", href: "/renewal/jouryoku/works" },
    { label: "緑地管理を見る", href: "/renewal/jouryoku/maintenance", secondary: true },
  ],
  contactIntro: "造園・土木工事、緑地の維持管理、環境メンテナンスについて代表窓口へご相談ください。",
  accent: "#4f743e",
  dark: "#1b281d",
  motif: "green",
  nav: [
    { label: "HOME", href: "/renewal/jouryoku" },
    { label: "BUSINESS", href: "/renewal/jouryoku/business" },
    { label: "WORKS", href: "/renewal/jouryoku/works" },
    { label: "MAINTENANCE", href: "/renewal/jouryoku/maintenance" },
    { label: "COMPANY", href: "/renewal/jouryoku/company" },
    { label: "CONTACT", href: "/renewal/jouryoku/contact" },
  ],
  facts: [
    { label: "会社名", value: "常緑工業株式会社" },
    { label: "創立", value: "昭和46年4月1日" },
    { label: "資本金", value: "4,000万円" },
    { label: "本社", value: "茨城県常総市中妻町5192番地" },
    { label: "事業", value: "造園工事、一般土木工事、産業廃棄物収集運搬業" },
  ],
  sources: [
    { sourceUrl: "https://www.jouryoku.jp/", sourcePage: "公式トップ", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://jouryoku.jp/?page_id=16", sourcePage: "事業内容", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://jouryoku.jp/?page_id=97", sourcePage: "工事施工例", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "現在の代表者、従業員数、許可の現行性、個別案件の発注者・年度・金額は、正式公開前に企業確認が必要です。",
};
