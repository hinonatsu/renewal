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
  heroCopy: "切る、曲げる、\nつなぐ。",
  description: "切断・プレス・穴あけ・タッピング・溶接まで、金属加工に取り組みます。",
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
};

