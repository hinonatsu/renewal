import type { CorporateData } from "./types";

export const hanedaSpring: CorporateData = {
  slug: "haneda-spring",
  name: "株式会社羽田発条製作所",
  latin: "HANEDA SPRING WORKS",
  industry: "精密ばね製造",
  location: "茨城県つくば市上横場1994-2",
  heroEyebrow: "PRECISION SPRINGS",
  heroCopy: "つくば市の\n精密ばねメーカー",
  description: "つくば市を拠点に、ものづくりを支える精密ばねを製造しています。",
  heroActions: [
    { label: "精密ばねについて", href: "/renewal/haneda-spring/products" },
    { label: "お問い合わせ", href: "/renewal/haneda-spring/contact", secondary: true },
  ],
  contactIntro: "精密ばねに関するご相談は、用途や希望形状、数量、希望時期を整理のうえお問い合わせください。",
  accent: "#3f6d87",
  dark: "#18232b",
  motif: "spring",
  heroImage: "/images/haneda-spring/hero-illustration.png",
  heroImageAlt: "圧縮・引張・ねじりなどのばね形状を描いた技術イラスト",
  heroCaption: "さまざまな機構を支える、精密ばねのものづくり。",
  heroTags: ["PRECISION", "COIL", "SPRING", "MANUFACTURING"],
  inquiryTopics: ["製品相談", "用途・形状", "数量・納期", "その他"],
  nav: [
    { label: "HOME", href: "/renewal/haneda-spring" },
    { label: "PRODUCTS", displayLabel: "精密ばね", href: "/renewal/haneda-spring/products" },
    { label: "COMPANY", href: "/renewal/haneda-spring/company" },
    { label: "CONTACT", href: "/renewal/haneda-spring/contact" },
  ],
  facts: [
    { label: "会社名", value: "株式会社羽田発条製作所" },
    { label: "所在地", value: "茨城県つくば市上横場1994-2" },
    { label: "事業", value: "精密ばね製造" },
  ],
};
