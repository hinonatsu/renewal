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
  heroCopy: "有限会社\nアート建設\n確認済みの会社情報",
  description: "常総市豊岡町の建設会社として、所在地と連絡先を確認できた範囲で掲載しています。",
  heroActions: [
    { label: "会社情報を見る", href: "/renewal/art-kensetsu/company" },
    { label: "電話で問い合わせる", href: "tel:0297204444", secondary: true },
  ],
  contactIntro: "工事内容はこの提案版では確認できていません。相談時に希望する工事内容と場所を直接お伝えください。",
  accent: "#8a674b",
  dark: "#292520",
  motif: "architecture",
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
  sources: [
    { sourceUrl: "https://joso.or.jp/member-info/construction-info/", sourcePage: "常総市商工会 会員情報", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "施工分野、施工実績、工法、許可番号、代表者、創業年、資本金、従業員数は確認できていません。正式公開前に企業確認が必要です。",
};
