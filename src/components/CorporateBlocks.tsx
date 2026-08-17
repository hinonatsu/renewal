import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CorporateData, FactRow } from "@/data/companies/types";
import { navigationLabel } from "@/lib/navigation";
import { CorporateHeader } from "./CorporateHeader";

export function CorporateShell({ company, currentPath, children }: { company: CorporateData; currentPath: string; children: ReactNode }) {
  const theme = { "--accent": company.accent, "--ink": company.dark } as CSSProperties;
  return (
    <div className={`corporate-site corporate-site--${company.motif}`} style={theme}>
      <a className="skip-link" href="#main-content">本文へ移動</a>
      <div className="preview-notice" role="note">
        <strong>非公式リニューアル提案</strong>
        <span>掲載内容は企業確認前のプレビューです</span>
        <Link href={`/renewal/${company.slug}/policy`}>提案サイトについて</Link>
      </div>
      <CorporateHeader company={company} currentPath={currentPath} />
      <main id="main-content">{children}</main>
      <CorporateFooter company={company} />
    </div>
  );
}

export function CorporateHero({ company, variant = "split", note, visual }: { company: CorporateData; variant?: string; note?: string; visual?: ReactNode }) {
  return (
    <section className={`corporate-hero corporate-hero--${variant}`}>
      <div className="hero-copy reveal">
        <p className="hero-eyebrow">{company.heroEyebrow}</p>
        <h1>{company.heroCopy.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
        <p className="hero-description">{company.description}</p>
        <div className="hero-actions">
          {company.heroActions.map((action) => (
            <ActionLink className={`hero-action ${action.secondary ? "hero-action--secondary" : ""}`} href={action.href} key={action.href}>
              {action.label}<span aria-hidden="true">→</span>
            </ActionLink>
          ))}
        </div>
      </div>
      {visual ?? <IndustryVisual motif={company.motif} label={company.industry} note={note} />}
      <div className="scroll-cue" aria-hidden="true"><span>SCROLL</span><i /></div>
    </section>
  );
}

export function IndustryVisual({ motif, label, note }: { motif: CorporateData["motif"]; label: string; note?: string }) {
  return (
    <div className={`industry-visual motif-${motif}`} aria-hidden="true">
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

export function BusinessGrid({ items, start = 1 }: { items: Array<{ title: string; en?: string; body: string; meta?: string; href?: string; id?: string; linkLabel?: string }>; start?: number }) {
  return (
    <div className="business-grid">
      {items.map((item, index) => {
        const content = <>
          <div className="business-card__number">{String(start + index).padStart(2, "0")}</div>
          {item.en && <p className="business-card__en">{item.en}</p>}
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.meta && <small>{item.meta}</small>}
          {item.href && <span className="business-card__link">{item.linkLabel ?? "詳しく見る"}<b aria-hidden="true">→</b></span>}
        </>;
        return item.href ? (
          <ActionLink className="business-card business-card--link reveal" href={item.href} id={item.id} key={item.title}>{content}</ActionLink>
        ) : (
          <article className="business-card reveal" id={item.id} key={item.title}>{content}</article>
        );
      })}
    </div>
  );
}

export function FeatureBand({ en, title, body, children, dark = false, action }: { en: string; title: string; body: string; children?: ReactNode; dark?: boolean; action?: { href: string; label: string } }) {
  return (
    <section className={`feature-band ${dark ? "feature-band--dark" : ""}`}>
      <div className="feature-band__copy reveal">
        <p className="eyebrow">{en}</p>
        <h2>{title}</h2>
        <p>{body}</p>
        {action && <ActionLink className="feature-band__action" href={action.href}>{action.label}<span aria-hidden="true">→</span></ActionLink>}
      </div>
      <div className="feature-band__visual reveal">{children}</div>
    </section>
  );
}

export function OfficialImage({ src, alt, priority = false, fit = "cover", width, height }: { src: string; alt: string; priority?: boolean; fit?: "cover" | "contain"; width?: number; height?: number }) {
  return (
    <div className={`official-image official-image--${fit}`}>
      {width && height ? (
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 768px) 100vw, 55vw" priority={priority} />
      ) : (
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 55vw" priority={priority} />
      )}
    </div>
  );
}

export function ReimaginedVisual({ src, alt, caption, tags, priority = false }: { src: string; alt: string; caption: string; tags: string[]; priority?: boolean }) {
  return (
    <figure className="reimagined-visual reveal">
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 48vw" priority={priority} />
      <div className="reimagined-visual__label" aria-hidden="true">
        <span>OFFICIAL SUBJECT</span><b>REIMAGINED</b>
      </div>
      <figcaption>
        <p>{caption}</p>
        <ul aria-label="画像で表現した要素">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </figcaption>
    </figure>
  );
}

export function TextLink({ href, label, sub }: { href: string; label: string; sub?: string }) {
  return (
    <Link className="text-link" href={href}>
      <span>{sub}</span><strong>{label}</strong><b aria-hidden="true">→</b>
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

export function companyProfileRows(company: CorporateData): FactRow[] {
  const rows = [...company.facts];
  const contacts = company.contacts ?? [{ label: "代表窓口", phone: company.phone, fax: company.fax, email: company.email }];

  for (const contact of contacts) {
    const suffix = contacts.length > 1 ? `（${contact.label}）` : "";
    if (contact.phone) rows.push({ label: `電話${suffix}`, value: contact.phone });
    if (contact.fax) rows.push({ label: `FAX${suffix}`, value: contact.fax });
    if (contact.email) rows.push({ label: `メール${suffix}`, value: contact.email });
  }

  const latestDate = company.sources.map((source) => source.retrievedAt).sort().at(-1);
  if (latestDate) rows.push({ label: "情報確認日", value: latestDate.replaceAll("-", ".") });
  return rows;
}

export function InformationSources({ company }: { company: CorporateData }) {
  return (
    <section className="section source-section" id="sources">
      <SectionHeading en="SOURCES" jp="情報出典と公開前確認事項" />
      <div className="source-layout">
        <div className="verification-note">
          <strong>このページについて</strong>
          <p>企業サイトの非公式リニューアル提案です。掲載情報は下記ページを参照し、確認できない内容は推測で補っていません。</p>
          {company.verificationNote && <p>{company.verificationNote}</p>}
        </div>
        <ul className="source-list">
          {company.sources.map((source) => (
            <li key={`${source.sourceUrl}-${source.sourcePage}`}>
              <a href={source.sourceUrl} target="_blank" rel="noreferrer">
                <span>{source.sourcePage}</span>
                <small>{source.sourceUrl}</small>
                <b aria-hidden="true">↗</b>
                <span className="sr-only">（新しいタブで開く）</span>
              </a>
              <time dateTime={source.retrievedAt}>確認日 {source.retrievedAt.replaceAll("-", ".")}</time>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CompanyLead({ company, copy }: { company: CorporateData; copy?: string }) {
  return (
    <section className="section section--company">
      <SectionHeading en="COMPANY" jp="会社情報" />
      <div className="company-lead">
        <p>{copy ?? "所在地、事業内容、連絡先と、掲載内容の根拠となる情報出典を確認できます。"}</p>
        <TextLink href={`/renewal/${company.slug}/company`} sub="PROFILE & SOURCES" label="会社情報と出典を見る" />
      </div>
    </section>
  );
}

export function ContactBlock({ company, pageHeading = false }: { company: CorporateData; pageHeading?: boolean }) {
  const contacts = company.contacts ?? [{ label: "代表窓口", phone: company.phone, fax: company.fax, email: company.email }];
  const availableContacts = contacts.filter((contact) => contact.phone || contact.fax || contact.email);
  const officialSource = company.sources.find((source) => source.sourcePage.includes("公式") && !source.sourcePage.includes("候補"));
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.location)}`;
  const latestDate = company.sources.map((source) => source.retrievedAt).sort().at(-1)?.replaceAll("-", ".");

  return (
    <section className={`contact-block ${pageHeading ? "contact-block--page" : ""}`} id="contact">
      <div>
        <p className="eyebrow">CONTACT</p>
        {pageHeading ? <h1>お問い合わせ</h1> : <h2>お問い合わせ</h2>}
        <p>{company.contactIntro}</p>
      </div>
      <div className="contact-points">
        {availableContacts.map((contact) => (
          <section className="contact-point" key={contact.label} aria-label={contact.label}>
            {pageHeading ? <h2>{contact.label}</h2> : <h3>{contact.label}</h3>}
            {contact.phone && <a href={`tel:${contact.phone.replace(/-/g, "")}`}><span>TEL</span><strong>{contact.phone}</strong></a>}
            {contact.fax && <p><span>FAX</span><strong>{contact.fax}</strong></p>}
            {contact.email && <a href={`mailto:${contact.email}`}><span>EMAIL</span><strong>{contact.email}</strong></a>}
          </section>
        ))}
        {availableContacts.length === 0 && (
          <p className="contact-unavailable">確認できる電話・メールがないため、この提案版には連絡先を掲載していません。正式公開前に企業確認が必要です。</p>
        )}
        <div className="contact-actions">
          <a href={mapHref} target="_blank" rel="noreferrer">所在地を地図で確認 <span aria-hidden="true">↗</span><span className="sr-only">（新しいタブで開く）</span></a>
          {officialSource && <a href={officialSource.sourceUrl} target="_blank" rel="noreferrer">現在の公式サイト <span aria-hidden="true">↗</span><span className="sr-only">（新しいタブで開く）</span></a>}
        </div>
        {latestDate && <small className="contact-verified">連絡先確認日 {latestDate}</small>}
      </div>
    </section>
  );
}

export function DetailHero({ en, title, intro, homeHref }: { en: string; title: string; intro: string; homeHref: string }) {
  return (
    <section className="detail-hero">
      <nav className="detail-hero__breadcrumb" aria-label="パンくずリスト">
        <Link href={homeHref}>ホーム</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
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
      <div className="corporate-footer__brand"><strong>{company.name}</strong><span>非公式リニューアル提案</span></div>
      <nav aria-label={`${company.name} フッターナビゲーション`}>
        {company.nav.map((item) => <Link key={item.href} href={item.href}>{item.displayLabel ?? navigationLabel(item.label)}</Link>)}
        <Link href={`/renewal/${company.slug}/company#sources`}>情報出典</Link>
        <Link href={`/renewal/${company.slug}/policy`}>サイト方針</Link>
      </nav>
      <div className="corporate-footer__bottom">
        <span>{company.location}</span>
        <small>企業名・企業情報に関する権利は各社に帰属します。</small>
      </div>
    </footer>
  );
}

function ActionLink({ href, className, children, id }: { href: string; className?: string; children: ReactNode; id?: string }) {
  if (href.startsWith("/")) return <Link className={className} href={href} id={id}>{children}</Link>;
  return <a className={className} href={href} id={id}>{children}</a>;
}
