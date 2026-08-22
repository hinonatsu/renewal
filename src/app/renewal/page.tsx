import type { Metadata } from "next";
import Link from "next/link";
import { companies } from "@/data/companies";

export const metadata: Metadata = {
  title: "企業サイト制作事例 | Business Web Studio",
  description: "製造、建設、不動産、造園など、業種の特徴に合わせた企業サイト制作事例です。",
  robots: { index: false, follow: false },
};

export default function RenewalIndex() {
  return (
    <main className="renewal-index">
      <header className="renewal-index__header">
        <Link href="/">BUSINESS WEB STUDIO</Link>
        <p>WEBSITE CASE STUDIES</p>
      </header>
      <section className="renewal-index__intro">
        <p>WEBSITE CASE STUDIES</p>
        <h1>元の言葉はそのままに、<br />情報の見え方を新しく。</h1>
        <p>公式サイトを確認できた5社を対象に、掲載内容を変えず、情報設計とUIの改善で読みやすさを高めたリニューアル提案です。</p>
      </section>
      <ol className="renewal-index__list">
        {companies.map((company, index) => (
          <li key={company.slug} style={{ "--company-accent": company.accent } as React.CSSProperties}>
            <Link href={`/renewal/${company.slug}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{company.name}</strong>
                <small>{company.industry}</small>
              </div>
              <b aria-hidden="true">→</b>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
