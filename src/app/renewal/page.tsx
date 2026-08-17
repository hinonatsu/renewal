import type { Metadata } from "next";
import Link from "next/link";
import { companies } from "@/data/companies";

export const metadata: Metadata = {
  title: "企業サイト リニューアル提案一覧",
  description: "公開情報をもとに制作した、10社の非公式な企業サイト・リニューアル提案一覧です。",
};

export default function RenewalIndex() {
  return (
    <main className="renewal-index">
      <header className="renewal-index__header">
        <Link href="/">BUSINESS WEB STUDIO</Link>
        <p>非公式リニューアル提案</p>
      </header>
      <section className="renewal-index__intro">
        <p>WEBSITE RENEWAL PROPOSALS</p>
        <h1>10社の事業を、<br />それぞれの言葉と設計で。</h1>
        <p>公開情報を整理して制作した検討用プレビューです。各社の公式サイトではなく、企業による内容確認・公開承認も完了していません。</p>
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
