import type { CorporateData } from "./types";

export const artKensetsu: CorporateData = {
  slug: "art-kensetsu",
  name: "有限会社アート建設",
  latin: "ART CONSTRUCTION",
  industry: "建設業",
  location: "茨城県常総市豊岡町丙3537-4",
  phone: "0297-20-4444",
  fax: "0297-20-4545",
  email: "art@iris.ocn.ne.jp",
  heroEyebrow: "CONSTRUCTION",
  heroCopy: "建設のご相談に\n地域の身近な窓口を",
  description: "常総市豊岡町を拠点とする建設会社です。工事内容や場所、希望時期をお聞きし、ご相談を承ります。",
  heroActions: [
    { label: "会社情報を見る", href: "/renewal/art-kensetsu/company" },
    { label: "電話で問い合わせる", href: "tel:0297204444", secondary: true },
  ],
  contactIntro: "ご相談の際は、希望する工事内容、場所、希望時期をお知らせください。",
  accent: "#8a674b",
  dark: "#292520",
  motif: "architecture",
  heroImage: "/images/art-kensetsu/hero-illustration.png",
  heroImageAlt: "図面を確認しながら建設現場を管理する様子のイラスト",
  heroCaption: "計画を読み取り、現場へつなぐ建設の仕事。",
  heroTags: ["CONSTRUCTION", "PLANNING", "SITE", "LOCAL"],
  inquiryTopics: ["建設工事", "修繕・改修", "現地相談", "その他"],
  nav: [
    { label: "HOME", href: "/renewal/art-kensetsu" },
    { label: "COMPANY", href: "/renewal/art-kensetsu/company" },
    { label: "CONTACT", href: "/renewal/art-kensetsu/contact" },
  ],
  facts: [
    { label: "会社名", value: "有限会社アート建設" },
    { label: "所在地", value: "茨城県常総市豊岡町丙3537-4" },
    { label: "事業", value: "建設業" },
  ],
};
