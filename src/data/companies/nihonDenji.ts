import type { CorporateData } from "./types";

export const nihonDenji: CorporateData = {
  slug: "nihon-denji",
  name: "日本電磁工業株式会社",
  latin: "NIHON DENJI CO., LTD.",
  industry: "DCソレノイド・エレクトロマグネット",
  location: "茨城県常総市中妻町2750番地",
  phone: "0297-22-7771",
  fax: "0297-22-7761",
  heroEyebrow: "SOLENOID ENGINEERING",
  heroCopy: "動きを生む、\n電磁力をつくる。",
  description: "DCソレノイドとエレクトロマグネットを、設計から製造・販売まで。",
  accent: "#3d56b2",
  dark: "#141a2d",
  motif: "magnet",
  nav: [
    { label: "HOME", href: "/renewal/nihon-denji" },
    { label: "PRODUCTS", href: "/renewal/nihon-denji/products" },
    { label: "TECHNOLOGY", href: "/renewal/nihon-denji/technology" },
    { label: "COMPANY", href: "/renewal/nihon-denji/company" },
    { label: "CONTACT", href: "/renewal/nihon-denji/contact" },
  ],
  facts: [
    { label: "会社名", value: "日本電磁工業株式会社" },
    { label: "所在地", value: "茨城県常総市中妻町2750番地" },
    { label: "創立", value: "昭和54年6月" },
    { label: "代表者", value: "取締役社長 野村浩幸" },
    { label: "資本金", value: "4,000万円" },
    { label: "従業員数", value: "40名" },
  ],
  sources: [
    { sourceUrl: "https://www.nihondenji.co.jp/", sourcePage: "公式トップ", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://www.nihondenji.co.jp/product.htm", sourcePage: "製品案内", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://www.nihondenji.co.jp/company.htm", sourcePage: "会社概要", retrievedAt: "2026-08-16" },
  ],
};

