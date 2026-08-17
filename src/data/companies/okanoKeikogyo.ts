import type { CorporateData } from "./types";

export const okanoKeikogyo: CorporateData = {
  slug: "okano-keikogyo",
  name: "有限会社岡野軽工業",
  latin: "OKANO METAL WORKS",
  industry: "溶接・金属加工",
  location: "茨城県常総市坂手町2245",
  postal: "303-0042",
  phone: "0297-27-0601",
  fax: "0297-27-3084",
  heroEyebrow: "METAL PROCESSING",
  heroCopy: "切断・曲げ\n穴あけ・溶接\n金属加工をつなぐ",
  description: "切断、プレス・曲げ、穴あけ・タッピング、溶接、仕上まで、公開情報で確認できる加工工程を整理しました。",
  heroActions: [
    { label: "加工工程を見る", href: "/renewal/okano-keikogyo/process" },
    { label: "設備情報を見る", href: "/renewal/okano-keikogyo/equipment", secondary: true },
  ],
  contactIntro: "材質、形状、数量、希望時期を整理し、現在の対応可否と設備状況を代表窓口へご確認ください。",
  accent: "#a55234",
  dark: "#262321",
  motif: "metal",
  nav: [
    { label: "HOME", href: "/renewal/okano-keikogyo" },
    { label: "PROCESS", href: "/renewal/okano-keikogyo/process" },
    { label: "EQUIPMENT", href: "/renewal/okano-keikogyo/equipment" },
    { label: "COMPANY", href: "/renewal/okano-keikogyo/company" },
    { label: "CONTACT", href: "/renewal/okano-keikogyo/contact" },
  ],
  facts: [
    { label: "会社名", value: "有限会社岡野軽工業" },
    { label: "所在地", value: "〒303-0042 茨城県常総市坂手町2245" },
    { label: "事業", value: "溶接・金属加工" },
    { label: "加工", value: "切断、プレス、仕上、溶接、穴あけ、タッピング" },
  ],
  sources: [
    { sourceUrl: "https://www.atengineer.com/pr/okano/company", sourcePage: "企業プロフィール", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://www.iis-net.or.jp/e-info/kigyou/show?id=719", sourcePage: "茨城県企業DB", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "設備情報は2018年8月20日更新の公開データに基づきます。現有設備、加工範囲、精度、ロット、納期は正式公開前に企業確認が必要です。",
};
