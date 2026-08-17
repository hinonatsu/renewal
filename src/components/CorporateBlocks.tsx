import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CorporateData, FactRow } from "@/data/companies/types";
import { CorporateHeader } from "./CorporateHeader";

export function CorporateShell({ company, currentPath, children }: { company: CorporateData; currentPath: string; children: ReactNode }) {
  const theme = { "--accent": company.accent, "--ink": company.dark } as CSSProperties;
  return (
    <div className={`corporate-site corporate-site--${company.motif}`} style={theme}>
      <a className="skip-link" href="#main-content">本文へ移動</a>
      <CorporateHeader company={company} currentPath={currentPath} />
      <main id="main-content">{children}</main>
      <CorporateFooter company={company} />
    </div>
  );
}

export function CorporateHero({ company, variant = "split", note }: { company: CorporateData; variant?: string; note?: string }) {
  return (
    <section className={`corporate-hero corporate-hero--${variant}`}>
      <div className="hero-copy reveal">
        <p className="hero-eyebrow">{company.heroEyebrow}</p>
        <h1>{company.heroCopy.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
        <p className="hero-description">{company.description}</p>
      </div>
      <IndustryVisual motif={company.motif} label={company.industry} note={note} />
      <div className="scroll-cue" aria-hidden="true"><span>SCROLL</span><i /></div>
    </section>
  );
}

export function IndustryVisual({ motif, label, note }: { motif: CorporateData["motif"]; label: string; note?: string }) {
  return (
    <div className={`industry-visual motif-${motif}`} aria-label={`${label}を表現した抽象グラフィック`} role="img">
      <div className="motif-plane motif-plane--a" />
      <div className="motif-plane motif-plane--b" />
      <div className="motif-line motif-line--a" />
      <div className="motif-line motif-line--b" />
      <div className="motif-line motif-line--c" />
      <div className="motif-core"><span>{label}</span><small>{note ?? "IBARAKI / JAPAN"}</small></div>
    </div>
  );
}

export function SectionHeading({ en, jp, index }: { en: string; jp: string; index?: string }) {
  return (
    <div className="section-heading reveal">
      <div className="section-heading__meta">{index && <span>{index}</span>}<p>{en}</p></div>
      <h2>{jp}</h2>
    </div>
  );
}

export function IntroSection({ en = "ABOUT US", title, children, aside }: { en?: string; title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="section section--intro">
      <SectionHeading en={en} jp={title} index="01" />
      <div className="intro-grid">
        <div className="prose reveal">{children}</div>
        <div className="intro-aside reveal">{aside}</div>
      </div>
    </section>
  );
}

export function BusinessGrid({ items, start = 2 }: { items: Array<{ title: string; en?: string; body: string; meta?: string }>; start?: number }) {
  return (
    <div className="business-grid">
      {items.map((item, index) => (
        <article className="business-card reveal" key={item.title}>
          <div className="business-card__number">{String(start + index).padStart(2, "0")}</div>
          {item.en && <p className="business-card__en">{item.en}</p>}
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.meta && <small>{item.meta}</small>}
        </article>
      ))}
    </div>
  );
}

export function FeatureBand({ en, title, body, children, dark = false }: { en: string; title: string; body: string; children?: ReactNode; dark?: boolean }) {
  return (
    <section className={`feature-band ${dark ? "feature-band--dark" : ""}`}>
      <div className="feature-band__copy reveal">
        <p className="eyebrow">{en}</p>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
      <div className="feature-band__visual reveal">{children}</div>
    </section>
  );
}

export function OfficialImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="official-image">
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 55vw" priority={priority} />
    </div>
  );
}

export function TextLink({ href, label, sub }: { href: string; label: string; sub?: string }) {
  return (
    <Link className="text-link" href={href}>
      <span>{sub}</span><strong>{label}</strong><b aria-hidden="true">↗</b>
    </Link>
  );
}

export function LinkPanels({ links }: { links: Array<{ href: string; en: string; jp: string }> }) {
  return (
    <div className="link-panels">
      {links.map((link) => <TextLink key={link.href} href={link.href} sub={link.en} label={link.jp} />)}
    </div>
  );
}

export function CompanyTable({ rows }: { rows: FactRow[] }) {
  return (
    <dl className="company-table">
      {rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
    </dl>
  );
}

export function CompanyLead({ company, copy }: { company: CorporateData; copy?: string }) {
  return (
    <section className="section section--company">
      <SectionHeading en="COMPANY" jp="会社情報" />
      <div className="company-lead">
        <p>{copy ?? `${company.location}を拠点に、${company.industry}に取り組んでいます。`}</p>
        <TextLink href={`/renewal/${company.slug}/company`} sub="PROFILE" label="会社情報を見る" />
      </div>
    </section>
  );
}

export function ContactBlock({ company, demoForm = false }: { company: CorporateData; demoForm?: boolean }) {
  return (
    <section className="contact-block" id="contact">
      <div>
        <p className="eyebrow">CONTACT</p>
        <h2>お問い合わせ</h2>
        <p>事業・製品・ご依頼については、公開されている窓口へお問い合わせください。</p>
      </div>
      <div className="contact-lines">
        {company.phone && <a href={`tel:${company.phone.replace(/-/g, "")}`}><span>TEL</span><strong>{company.phone}</strong></a>}
        {company.email && <a href={`mailto:${company.email}`}><span>EMAIL</span><strong>{company.email}</strong></a>}
        {!company.phone && !company.email && <p>現在、Web上でご案内できる連絡窓口はありません。</p>}
      </div>
      {demoForm && (
        <form className="demo-form" aria-describedby={`${company.slug}-form-note`}>
          <label>会社名<input name="company" autoComplete="organization" /></label>
          <label>お名前<input name="name" autoComplete="name" /></label>
          <label>お問い合わせ内容<textarea name="message" rows={5} /></label>
          <button type="button" disabled>送信する</button>
          <small id={`${company.slug}-form-note`}>送信デモのため実際には送信されません</small>
        </form>
      )}
    </section>
  );
}

export function DetailHero({ en, title, intro, homeHref }: { en: string; title: string; intro: string; homeHref: string }) {
  return (
    <section className="detail-hero">
      <nav className="detail-hero__breadcrumb" aria-label="パンくずリスト">
        <Link href={homeHref}>HOME</Link><span aria-hidden="true">/</span><span aria-current="page">{en}</span>
      </nav>
      <p>{en}</p><h1>{title}</h1><div className="detail-hero__line" /><p className="detail-hero__intro">{intro}</p>
    </section>
  );
}

export function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="detail-section"><h2>{title}</h2><div>{children}</div></section>;
}

function CorporateFooter({ company }: { company: CorporateData }) {
  return (
    <footer className="corporate-footer">
      <div className="corporate-footer__brand"><strong>{company.name}</strong><span>{company.latin}</span></div>
      <nav aria-label={`${company.name} フッターナビゲーション`}>
        {company.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <div className="corporate-footer__bottom"><span>{company.location}</span><small>非公開プレビュー</small></div>
    </footer>
  );
}
