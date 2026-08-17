import type { CorporateData } from "./types";

export const ohtsuka: CorporateData = {
  slug: "ohtsuka",
  name: "株式会社オオツカ",
  latin: "OHTSUKA CO., LTD.",
  industry: "研究機器・精密機械の設計製作／部品加工",
  location: "茨城県つくば市大曽根607-1",
  postal: "300-3253",
  phone: "029-864-0156",
  fax: "029-864-2616",
  heroEyebrow: "FROM SKETCH TO PRODUCT",
  heroCopy: "図面がなくても。\nポンチ絵から製品へ。\n設計から製作まで。",
  description: "構想段階のスケッチから設計、部品調達、精密加工、組立まで。研究開発向けの装置づくりを一貫して支えます。",
  heroActions: [
    { label: "製品・加工事例を見る", href: "/renewal/ohtsuka/products" },
    { label: "設計・製作体制を見る", href: "/renewal/ohtsuka/capability", secondary: true },
  ],
  contactIntro: "構想スケッチや図面、必要な用途・数量・希望時期を整理して代表窓口へご相談ください。",
  accent: "#18827d",
  dark: "#132525",
  motif: "precision",
  nav: [
    { label: "HOME", href: "/renewal/ohtsuka" },
    { label: "CAPABILITY", displayLabel: "設計・製作", href: "/renewal/ohtsuka/capability" },
    { label: "PRODUCTS", href: "/renewal/ohtsuka/products" },
    { label: "EQUIPMENT", href: "/renewal/ohtsuka/equipment" },
    { label: "COMPANY", href: "/renewal/ohtsuka/company" },
    { label: "CONTACT", href: "/renewal/ohtsuka/contact" },
  ],
  facts: [
    { label: "会社名", value: "株式会社オオツカ" },
    { label: "代表者", value: "大塚美智夫" },
    { label: "所在地", value: "〒300-3253 茨城県つくば市大曽根607-1" },
    { label: "資本金", value: "1,000万円" },
    { label: "業務内容", value: "実験装置の設計・製造、試作品の開発、治具製作、部品加工" },
  ],
  sources: [
    { sourceUrl: "https://www.mo-ohtsuka.co.jp/", sourcePage: "公式トップ", retrievedAt: "2026-08-17" },
    { sourceUrl: "https://www.mo-ohtsuka.co.jp/company.html", sourcePage: "会社概要・設備", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://www.mo-ohtsuka.co.jp/products.html", sourcePage: "製品・加工事例", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "設立年は公式ページ内に表記の不整合があるため掲載していません。設備の現有状況、加工範囲、納期は正式公開前に企業確認が必要です。",
};
