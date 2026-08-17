import type { CorporateData } from "./types";

export const suzukiLiving: CorporateData = {
  slug: "suzuki-living",
  name: "株式会社スズキリヴィング",
  latin: "SUZUKI LIVING",
  industry: "不動産仲介・畳工事",
  location: "茨城県常総市水海道淵頭町2949",
  phone: "0297-23-1021",
  fax: "0297-23-2603",
  email: "livingts@pastel.ocn.ne.jp",
  heroEyebrow: "PROPERTY & LIVING",
  heroCopy: "住まいの相談を\n不動産と畳の\n二つの窓口で",
  description: "不動産仲介と畳工事を混在させず、相談内容に合う入口から必要な情報へ進めます。",
  heroActions: [
    { label: "不動産の相談内容", href: "/renewal/suzuki-living/service#property" },
    { label: "畳工事の相談内容", href: "/renewal/suzuki-living/service#tatami", secondary: true },
  ],
  contactIntro: "不動産仲介と畳工事のどちらについての相談かを明記し、代表窓口へご連絡ください。",
  accent: "#9b7653",
  dark: "#25231f",
  motif: "living",
  nav: [
    { label: "HOME", href: "/renewal/suzuki-living" },
    { label: "SERVICE", displayLabel: "相談内容", href: "/renewal/suzuki-living/service" },
    { label: "COMPANY", href: "/renewal/suzuki-living/company" },
    { label: "CONTACT", href: "/renewal/suzuki-living/contact" },
  ],
  facts: [
    { label: "会社名", value: "株式会社スズキリヴィング" },
    { label: "所在地", value: "茨城県常総市水海道淵頭町2949" },
    { label: "事業", value: "不動産仲介・畳工事" },
  ],
  sources: [
    { sourceUrl: "https://joso.or.jp/member-info/construction-info/", sourcePage: "常総市商工会 会員情報", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "宅地建物取引業免許番号、営業エリア、営業時間、現在の物件情報、畳工事の施工範囲は、正式公開前に企業確認が必要です。",
};
