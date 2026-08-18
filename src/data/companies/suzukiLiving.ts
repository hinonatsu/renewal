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
  heroImage: "/images/suzuki-living/hero-illustration.png",
  heroImageAlt: "不動産相談と畳工事の二つのサービスを描いたイラスト",
  heroCaption: "不動産のご相談と畳工事を、それぞれ分かりやすい窓口で。",
  heroTags: ["PROPERTY", "LIVING", "TATAMI", "CONSULTATION"],
  inquiryTopics: ["不動産仲介", "賃貸相談", "畳工事", "その他"],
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
};
