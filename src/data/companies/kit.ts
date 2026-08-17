import type { CorporateData } from "./types";

export const kit: CorporateData = {
  slug: "kit",
  name: "株式会社キット",
  latin: "KIT INC.",
  industry: "ワイヤーハーネス・ケーブル加工",
  location: "茨城県つくば市篠崎962-3",
  postal: "300-3264",
  email: "sales@kit-inc.com",
  heroEyebrow: "CONNECTING TECHNOLOGY",
  heroCopy: "ワイヤーハーネス\n加工・組立・検査に\n対応",
  description: "電線の切断・被覆処理から端子圧着、はんだ、導通・絶縁耐圧試験まで、公開情報で確認できる工程をまとめました。",
  heroActions: [
    { label: "加工・検査設備を見る", href: "/renewal/kit/technology" },
    { label: "対応端子を確認する", href: "/renewal/kit/capability", secondary: true },
  ],
  contactIntro: "ワイヤーハーネスの加工工程や対応端子については、確認したい仕様を添えてメールでご相談ください。",
  accent: "#d84b2f",
  dark: "#172027",
  motif: "cable",
  nav: [
    { label: "HOME", href: "/renewal/kit" },
    { label: "TECHNOLOGY", displayLabel: "加工・検査", href: "/renewal/kit/technology" },
    { label: "CAPABILITY", displayLabel: "対応端子", href: "/renewal/kit/capability" },
    { label: "COMPANY", href: "/renewal/kit/company" },
    { label: "CONTACT", href: "/renewal/kit/contact" },
  ],
  facts: [
    { label: "会社名", value: "株式会社キット" },
    { label: "所在地", value: "〒300-3264 茨城県つくば市篠崎962-3" },
    { label: "創立", value: "1986年5月16日" },
    { label: "事業", value: "ワイヤーハーネス加工・組立" },
  ],
  sources: [
    { sourceUrl: "https://www.kit-inc.com/", sourcePage: "公式サイト", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://www.kit-inc.com/kaisya.shtml", sourcePage: "沿革・設備", retrievedAt: "2026-08-16" },
    { sourceUrl: "https://www.kit-inc.com/apli.html", sourcePage: "圧着端子設備一覧", retrievedAt: "2026-08-16" },
  ],
  verificationNote: "代表者、資本金、従業員数、電話番号、認証、加工範囲は、正式公開前に企業確認が必要です。設備・端子情報は2025年1月1日時点の公開情報です。",
};
