import type { CorporateData } from "./types";

export const hanedaSpring: CorporateData = {
  slug: "haneda-spring",
  name: "株式会社羽田発条製作所",
  latin: "HANEDA SPRING WORKS",
  industry: "精密ばね製造",
  location: "茨城県つくば市上横場1994-2",
  heroEyebrow: "PRECISION SPRINGS",
  heroCopy: "つくば市の\n精密ばねメーカー",
  description: "公開情報で確認できる事業は精密ばねの製造です。製品仕様は企業から一次情報を受領後に公開します。",
  heroActions: [
    { label: "確認済みの製品情報", href: "/renewal/haneda-spring/products" },
    { label: "会社情報を見る", href: "/renewal/haneda-spring/company", secondary: true },
  ],
  contactIntro: "この提案版では電話・メールを確認できていません。所在地と情報出典は会社情報ページで確認できます。",
  accent: "#3f6d87",
  dark: "#18232b",
  motif: "spring",
  nav: [
    { label: "HOME", href: "/renewal/haneda-spring" },
    { label: "PRODUCTS", displayLabel: "確認済み情報", href: "/renewal/haneda-spring/products" },
    { label: "COMPANY", href: "/renewal/haneda-spring/company" },
  ],
  facts: [
    { label: "会社名", value: "株式会社羽田発条製作所" },
    { label: "所在地", value: "茨城県つくば市上横場1994-2" },
    { label: "事業", value: "精密ばね製造" },
  ],
  sources: [
    { sourceUrl: "http://hanehatsu.web.fc2.com/", sourcePage: "公式候補（転送先停止）", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://info.gbiz.go.jp/hojin/ichiran?hojinBango=7010801009802", sourcePage: "Gビズインフォ", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "製品形状、材料、寸法、設備、品質管理、電話、メールは確認できていません。正式公開前に企業から一次情報の提供を受ける必要があります。",
};
