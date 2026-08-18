import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BusinessGrid,
  CompanyLead,
  CompanyTable,
  ContactBlock,
  CorporateHero,
  CorporateShell,
  DetailHero,
  DetailSection,
  FeatureBand,
  IndustryVisual,
  IntroSection,
  LinkPanels,
  OfficialImage,
  SectionHeading,
  companyProfileRows,
} from "@/components/CorporateBlocks";
import type { CorporateData } from "@/data/companies/types";
import { kit } from "@/data/companies/kit";
import { kuraEnterprise } from "@/data/companies/kuraEnterprise";
import { mitsuwaDenki } from "@/data/companies/mitsuwaDenki";
import { nihonDenji } from "@/data/companies/nihonDenji";
import { hanedaSpring } from "@/data/companies/hanedaSpring";
import { ohtsuka } from "@/data/companies/ohtsuka";
import { jouryoku } from "@/data/companies/jouryoku";
import { artKensetsu } from "@/data/companies/artKensetsu";
import { okanoKeikogyo } from "@/data/companies/okanoKeikogyo";
import { suzukiLiving } from "@/data/companies/suzukiLiving";

type RouteParams = Promise<{ company: string; section?: string[] }>;

const records: Record<string, CorporateData> = {
  kit,
  "kura-enterprise": kuraEnterprise,
  "mitsuwa-denki": mitsuwaDenki,
  "nihon-denji": nihonDenji,
  "haneda-spring": hanedaSpring,
  ohtsuka,
  jouryoku,
  "art-kensetsu": artKensetsu,
  "okano-keikogyo": okanoKeikogyo,
  "suzuki-living": suzukiLiving,
};

export async function generateMetadata({ params }: { params: RouteParams }): Promise<Metadata> {
  const { company, section } = await params;
  const record = records[company];
  if (!record) return {};
  const sectionName = section?.[0];
  const suffix = sectionName ? ` | ${sectionLabel(sectionName)}` : "";
  const title = `${record.name}${suffix}`;
  const description = record.description;
  const canonical = `/renewal/${record.slug}${sectionName ? `/${sectionName}` : ""}`;
  const privatePreview = process.env.NEXT_PUBLIC_PRIVATE_PROPOSAL !== "false";
  return {
    title,
    description,
    alternates: { canonical },
    robots: privatePreview ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true },
    openGraph: { title, description, siteName: record.name, type: "website", url: canonical, images: [{ url: record.heroImage, alt: record.heroImageAlt }] },
    twitter: { card: "summary_large_image", title, description, images: [record.heroImage] },
  };
}

export default async function CorporatePage({ params }: { params: RouteParams }) {
  const { company, section } = await params;
  const record = records[company];
  if (!record || (section?.length ?? 0) > 1) notFound();
  const page = section?.[0];
  const currentPath = `/renewal/${record.slug}${page ? `/${page}` : ""}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: record.name,
    address: record.location,
    telephone: record.phone,
    email: record.email,
    logo: record.logo?.src,
    url: currentPath,
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <CorporateShell company={record} currentPath={currentPath}>{page ? renderDetail(record, page) : renderHome(record)}</CorporateShell>
  </>;
}

function renderHome(company: CorporateData) {
  switch (company.slug) {
    case "kit": return <KitHome />;
    case "kura-enterprise": return <KuraHome />;
    case "mitsuwa-denki": return <MitsuwaHome />;
    case "nihon-denji": return <NihonDenjiHome />;
    case "haneda-spring": return <HanedaHome />;
    case "ohtsuka": return <OhtsukaHome />;
    case "jouryoku": return <JouryokuHome />;
    case "art-kensetsu": return <ArtHome />;
    case "okano-keikogyo": return <OkanoHome />;
    case "suzuki-living": return <SuzukiHome />;
    default: notFound();
  }
}

function KitHome() {
  return <>
    <CorporateHero company={kit} variant="split" />
    <IntroSection title="加工から検査までの工程" aside={<div className="metric-stack"><b>1988</b><span>ワイヤーハーネス加工・組立を開始</span><b>4</b><span>切断・処理・圧着・検査の工程</span></div>}>
      <p>つくば市を拠点に、ワイヤーハーネスの加工と組立を行っています。</p>
      <p>電線の供給・切断、被覆・芯線処理、端子圧着、はんだ、表示、導通・絶縁耐圧試験まで、工程ごとに設備を整えています。</p>
    </IntroSection>
    <section className="section section--business">
      <SectionHeading en="TECHNOLOGY" jp="接続品質を支える加工設備" index="02" />
      <BusinessGrid items={[
        { en: "CUT", title: "電線供給・切断", body: "自動電線切断機、切断機、電線供給機を工程に合わせて使用します。", href: "/renewal/kit/technology" },
        { en: "STRIP", title: "被覆・芯線処理", body: "各種ストリッパーで圧着前の電線処理を行います。", href: "/renewal/kit/technology" },
        { en: "CRIMP", title: "端子圧着", body: "圧着機とメーカー別アプリケーターを使い分けます。", href: "/renewal/kit/capability" },
        { en: "TEST", title: "検査", body: "引張、導通、絶縁耐圧などの検査設備を備えています。", href: "/renewal/kit/technology" },
      ]} />
    </section>
    <FeatureBand en="CAPABILITY" title="メーカー・端子品番から探す" body="JST、TE（AMP）、Molex、JAE、HRS、JAMなど、対応端子をメーカー別にご案内します。" dark action={{ href: "/renewal/kit/capability", label: "対応端子を見る" }}>
      <IndustryVisual motif="cable" label="CRIMPING CAPABILITY" note="JST / TE / MOLEX / JAE / HRS / JAM" />
    </FeatureBand>
    <section className="section"><LinkPanels links={[
      { href: "/renewal/kit/technology", en: "TECHNOLOGY", jp: "加工・検査設備" },
      { href: "/renewal/kit/capability", en: "CAPABILITY", jp: "対応端子と工程" },
    ]} /></section>
    <CompanyLead company={kit} copy="1986年の創立以来、つくば市で事業基盤と製造設備を整えてきました。" />
    <ContactBlock company={kit} />
  </>;
}

function KuraHome() {
  return <>
    <CorporateHero company={kuraEnterprise} variant="architectural" />
    <IntroSection en="THREE BUSINESS FIELDS" title="三つの相談領域" aside={<IndustryVisual motif="grid" label="KURA ENTERPRISE" note="JOSO / IBARAKI" />}>
      <p>1970年に現在地で創業し、建築・土木、不動産、給排水・電気設備の事業を展開しています。</p>
      <p>工事内容と不動産相談を分け、目的に合う窓口へ直接進める構成です。</p>
    </IntroSection>
    <section className="section section--business">
      <SectionHeading en="BUSINESS" jp="相談内容から選ぶ" index="02" />
      <BusinessGrid items={[
        { en: "CONSTRUCTION", title: "建築・土木", body: "住宅、鉄骨・RC、増改築、道路、舗装など幅広い工事を扱います。", href: "/renewal/kura-enterprise/business" },
        { en: "FACILITIES", title: "給排水・電気設備", body: "上下水道配管、弱電、高圧引込、空調、一般配線などに対応します。", href: "/renewal/kura-enterprise/business" },
        { en: "REAL ESTATE", title: "不動産", body: "賃貸住宅、店舗、事務所、駐車場のご相談を不動産部で承ります。", href: "/renewal/kura-enterprise/real-estate" },
      ]} />
    </section>
    <FeatureBand en="REAL ESTATE" title="賃貸住宅・店舗・事務所・駐車場" body="水海道・守谷と周辺地域の不動産相談は、希望条件を添えて不動産部へお問い合わせください。" action={{ href: "/renewal/kura-enterprise/real-estate", label: "不動産の相談内容を見る" }}>
      <div className="property-types"><span>APARTMENT</span><span>HOUSE</span><span>SHOP</span><span>OFFICE</span><span>PARKING</span></div>
    </FeatureBand>
    <CompanyLead company={kuraEnterprise} />
    <ContactBlock company={kuraEnterprise} />
  </>;
}

function MitsuwaHome() {
  return <>
    <CorporateHero company={mitsuwaDenki} variant="quiet" />
    <IntroSection title="現場調査から施工まで" aside={<div className="electric-index"><span>01 調査</span><span>02 設計・見積</span><span>03 施工</span></div>}>
      <p>常総市大輪町を拠点に、屋内外の電気設備を設計・施工しています。</p>
      <p>打ち合わせ、現場調査、図面・見積、配管・配線、器具取付、埋設配管まで一連の工程に対応します。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="SERVICE" jp="電気設備の設計・施工" index="02" />
      <BusinessGrid items={[
        { title: "打ち合わせ・現場調査", body: "現場と要件を確認し、設計・見積に必要な条件を整理します。", href: "/renewal/mitsuwa-denki/service" },
        { title: "設計・見積", body: "現場調査の内容をもとに図面と見積を作成します。", href: "/renewal/mitsuwa-denki/service" },
        { title: "配管・配線・器具取付", body: "屋内外の配管・配線と、照明・コンセント・スイッチなどの取付に対応します。", href: "/renewal/mitsuwa-denki/service" },
        { title: "埋設配管", body: "屋外設備に関わる埋設配管にも対応します。", href: "/renewal/mitsuwa-denki/service" },
      ]} />
    </section>
    <FeatureBand en="ENGINEERING" title="工事内容を確認して相談へ" body="工事種別と現場所在地を整理しておくと、代表窓口へ相談しやすくなります。" dark action={{ href: "/renewal/mitsuwa-denki/service", label: "対応工程を見る" }}><IndustryVisual motif="electric" label="ELECTRICAL ROUTE" /></FeatureBand>
    <CompanyLead company={mitsuwaDenki} />
    <ContactBlock company={mitsuwaDenki} />
  </>;
}

function NihonDenjiHome() {
  return <>
    <CorporateHero company={nihonDenji} variant="product" />
    <IntroSection title="シリーズと仕様から選ぶ" aside={<div className="product-code"><b>NSC</b><b>NSN</b><b>NS</b><b>NSO</b></div>}>
      <p>DCソレノイド、エレクトロマグネットと関連する応用製品を取り扱っています。</p>
      <p>シリーズごとの型式と外形寸法を確認し、電圧、ストローク、吸引力などの条件から仕様検討へ進めます。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="PRODUCTS" jp="目的の型式へ、すぐに。" index="02" />
      <BusinessGrid items={[
        { en: "SERIES", title: "NSC series", body: "NSC-2-6、NSC-3-6の2型式をご案内します。", href: "/renewal/nihon-denji/products" },
        { en: "SERIES", title: "NSN series", body: "NSN-1-6からNSN-8-8までの型式を展開しています。", href: "/renewal/nihon-denji/products" },
        { en: "SERIES", title: "NS series", body: "NS-1-6からNS-16-12まで複数の型式を展開しています。", href: "/renewal/nihon-denji/products" },
        { en: "OPEN TYPE", title: "NSO series", body: "オープンタイプNSO-1-6をご案内します。", href: "/renewal/nihon-denji/products" },
      ]} />
    </section>
    <FeatureBand en="SPECIFICATION" title="仕様検討の主な項目" body="定格電圧、電流、通電率、吸引力、ストローク、寿命、絶縁階級、リード線、コネクタから仕様を検討します。" dark action={{ href: "/renewal/nihon-denji/technology", label: "設計・仕様項目を見る" }}><IndustryVisual motif="magnet" label="MAGNETIC FORCE" note="VOLTAGE / STROKE / FORCE" /></FeatureBand>
    <CompanyLead company={nihonDenji} />
    <ContactBlock company={nihonDenji} />
  </>;
}

function HanedaHome() {
  return <>
    <CorporateHero company={hanedaSpring} variant="minimal" />
    <IntroSection title="精密ばねのものづくり" aside={<IndustryVisual motif="spring" label="PRECISION SPRINGS" />}>
      <p>株式会社羽田発条製作所は、茨城県つくば市上横場に所在する精密ばねメーカーです。</p>
      <p>用途、形状、材料、数量、希望時期を整理していただくと、製品相談がスムーズです。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="INQUIRY GUIDE" jp="ご相談時にお伝えいただきたいこと" index="02" />
      <BusinessGrid items={[
        { title: "用途", body: "ばねを使用する機器や役割をお知らせください。" },
        { title: "形状・材料", body: "図面や参考形状、希望材料があればお伝えください。" },
        { title: "数量", body: "試作・量産を含め、必要数量をご相談ください。" },
        { title: "希望時期", body: "検討中のスケジュールをお知らせください。" },
      ]} />
    </section>
    <CompanyLead company={hanedaSpring} copy="つくば市上横場を拠点に、精密ばねを製造しています。" />
    <ContactBlock company={hanedaSpring} />
  </>;
}

function OhtsukaHome() {
  return <>
    <CorporateHero company={ohtsuka} variant="technical" />
    <IntroSection title="構想段階から、装置の完成まで" aside={<div className="process-ring"><span>DESIGN</span><span>MACHINING</span><span>ASSEMBLY</span></div>}>
      <p>構想スケッチ（ポンチ絵）から打ち合わせを重ね、製図、部品調達、加工、組立まで自社工場で進めます。</p>
      <p>研究機器、加速器関連品、真空装置・フランジ、治具、精密加工部品を扱い、部品1個からの加工にも対応しています。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="CAPABILITY" jp="研究開発を支える4つの領域" index="02" />
      <BusinessGrid items={[
        { title: "設計・開発", body: "実験装置や試作機を、構想の整理と設計から形にします。", href: "/renewal/ohtsuka/capability" },
        { title: "精密加工", body: "銅をはじめとする精密加工品や加速器関連品を製作しています。", href: "/renewal/ohtsuka/products" },
        { title: "真空技術", body: "超高真空対応MOフランジ、真空装置、真空関連部品を扱います。", href: "/renewal/ohtsuka/products" },
        { title: "組立・調整", body: "自社工場内で製図から組立まで対応します。", href: "/renewal/ohtsuka/capability" },
      ]} />
    </section>
    <FeatureBand en="PRODUCTS" title="研究開発向けの個別製作" body="実験装置、治具、加速器関連品、超高真空向けMOフランジ、BNCT装置関連、精密加工部品を領域別にご案内します。" dark action={{ href: "/renewal/ohtsuka/products", label: "製品・加工事例を見る" }}><IndustryVisual motif="precision" label="PRECISION COORDINATES" note="ONE-OFF / RESEARCH EQUIPMENT" /></FeatureBand>
    <section className="section"><LinkPanels links={[
      { href: "/renewal/ohtsuka/capability", en: "CAPABILITY", jp: "設計・製作体制" },
      { href: "/renewal/ohtsuka/products", en: "PRODUCTS", jp: "製品・加工領域" },
      { href: "/renewal/ohtsuka/equipment", en: "EQUIPMENT", jp: "加工・計測設備" },
    ]} /></section>
    <CompanyLead company={ohtsuka} />
    <ContactBlock company={ohtsuka} />
  </>;
}

function JouryokuHome() {
  return <>
    <CorporateHero company={jouryoku} variant="landscape" />
    <IntroSection title="造園・土木・緑地管理" aside={<OfficialImage src="/images/jouryoku/landscape.jpg" alt="常緑工業の事業を示す横長ビジュアル" fit="contain" width={765} height={239} />}>
      <p>造園工事と一般土木工事に加え、工場緑地や学校樹木、野外施設の維持管理に取り組んでいます。</p>
      <p>植栽や外構を整えて地域の景観をつくる修景を、施工と維持管理の両面から支えます。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="BUSINESS" jp="景観と環境に関わる仕事" index="02" />
      <BusinessGrid items={[
        { title: "造園工事", body: "個人庭園や施設前庭など、緑と景観を整えます。", href: "/renewal/jouryoku/works" },
        { title: "一般土木工事", body: "道路、護岸、桟橋などの施工に取り組みます。", href: "/renewal/jouryoku/works" },
        { title: "緑地管理", body: "工場緑地帯、学校樹木、野外施設を維持管理します。", href: "/renewal/jouryoku/maintenance" },
        { title: "環境メンテナンス", body: "毛虫駆除や外壁洗浄など、施設環境を整えます。", href: "/renewal/jouryoku/maintenance" },
      ]} />
    </section>
    <section className="section section--links"><LinkPanels links={[
      { href: "/renewal/jouryoku/business", en: "BUSINESS", jp: "事業内容" },
      { href: "/renewal/jouryoku/works", en: "WORKS", jp: "施工例" },
      { href: "/renewal/jouryoku/maintenance", en: "MAINTENANCE", jp: "緑地管理" },
    ]} /></section>
    <CompanyLead company={jouryoku} />
    <ContactBlock company={jouryoku} />
  </>;
}

function ArtHome() {
  return <>
    <CorporateHero company={artKensetsu} variant="minimal" />
    <IntroSection title="地域に根ざした建設会社" aside={<div className="verified-facts"><span>常総市</span><span>建設業</span><span>電話・FAX</span><span>メール</span></div>}>
      <p>有限会社アート建設は、茨城県常総市豊岡町に所在する建設会社です。</p>
      <p>工事内容や現場の場所、希望時期をお聞きし、建設に関するご相談を承ります。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="CONSULTATION" jp="ご相談の前に" index="02" />
      <BusinessGrid items={[
        { title: "工事内容", body: "ご希望の工事やお困りごとをお知らせください。" },
        { title: "現場所在地", body: "建物・現場の場所をお知らせください。" },
        { title: "写真・資料", body: "現況写真や図面があれば相談時にご用意ください。" },
        { title: "希望時期", body: "検討中のスケジュールをお知らせください。" },
      ]} />
    </section>
    <CompanyLead company={artKensetsu} copy="常総市豊岡町を拠点とする建設会社です。" />
    <ContactBlock company={artKensetsu} />
  </>;
}

function OkanoHome() {
  return <>
    <CorporateHero company={okanoKeikogyo} variant="industrial" />
    <IntroSection title="工程で見る金属加工" aside={<div className="process-list"><b>01 CUT</b><b>02 BEND</b><b>03 DRILL</b><b>04 WELD</b></div>}>
      <p>有限会社岡野軽工業は、溶接と金属加工を行う常総市の製造会社です。</p>
      <p>切断、プレス・曲げ、穴あけ・タッピング、溶接、仕上と、アルミ・鉄・ステンレスの溶接加工に取り組んでいます。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="PROCESS" jp="加工工程" index="02" />
      <BusinessGrid items={[
        { title: "切断", body: "材料を次工程の形状に合わせて切断します。", href: "/renewal/okano-keikogyo/process" },
        { title: "プレス・曲げ", body: "パワープレスとベンダーを用いて成形します。", href: "/renewal/okano-keikogyo/equipment" },
        { title: "穴あけ・タッピング", body: "穴あけとねじ立て加工に対応します。", href: "/renewal/okano-keikogyo/process" },
        { title: "溶接・仕上", body: "一般溶接、スポット溶接、仕上を行います。", href: "/renewal/okano-keikogyo/process" },
      ]} />
    </section>
    <FeatureBand en="EQUIPMENT" title="工程を支える加工設備" body="ボール盤、タッピングセンター、切断機械、パワープレス、スポット溶接機、ベンダーをご案内します。" dark action={{ href: "/renewal/okano-keikogyo/equipment", label: "設備情報を見る" }}><IndustryVisual motif="metal" label="METAL FORM" /></FeatureBand>
    <CompanyLead company={okanoKeikogyo} />
    <ContactBlock company={okanoKeikogyo} />
  </>;
}

function SuzukiHome() {
  return <>
    <CorporateHero company={suzukiLiving} variant="living" />
    <IntroSection title="相談内容ごとに入口を分ける" aside={<IndustryVisual motif="living" label="TWO SERVICE DESKS" />}>
      <p>株式会社スズキリヴィングは、常総市水海道淵頭町で不動産仲介と畳工事を行っています。</p>
      <p>不動産と畳工事を別々の入口に分け、相談内容に合う窓口へご案内します。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="SERVICE" jp="住まいの相談窓口" index="02" />
      <BusinessGrid items={[
        { en: "PROPERTY", title: "不動産のご相談", body: "物件種別、希望地域、予算、利用時期を添えてご相談ください。", href: "/renewal/suzuki-living/service#property", id: "property" },
        { en: "TATAMI", title: "畳工事のご相談", body: "施工場所、畳の枚数、表替え・新調などのご希望をお知らせください。", href: "/renewal/suzuki-living/service#tatami", id: "tatami" },
      ]} />
    </section>
    <CompanyLead company={suzukiLiving} />
    <ContactBlock company={suzukiLiving} />
  </>;
}

function renderDetail(company: CorporateData, section: string) {
  if (section === "company") return <>
    <DetailHero en="COMPANY" title="会社情報" intro={`${company.name}の所在地、事業内容、連絡先をご案内します。`} homeHref={`/renewal/${company.slug}`} />
    <DetailSection title="会社概要"><CompanyTable rows={companyProfileRows(company)} /></DetailSection>
    <ContactBlock company={company} />
  </>;
  if (section === "contact") return <>
    <ContactBlock company={company} pageHeading />
  </>;
  if (section === "policy") return <>
    <DetailHero en="PRIVACY POLICY" title="プライバシーポリシー" intro={`${company.name}における個人情報の取扱いについてご案内します。`} homeHref={`/renewal/${company.slug}`} />
    <DetailSection title="個人情報の利用目的">
      <p>お問い合わせでお預かりした氏名、会社名、メールアドレス、電話番号その他の情報は、ご相談への回答と連絡のために利用します。</p>
      <p>法令に基づく場合を除き、ご本人の同意なく目的外で利用または第三者へ提供しません。</p>
    </DetailSection>
    <DetailSection title="お問い合わせフォーム">
      <p>フォームに入力した内容は端末のメール作成画面へ引き渡されます。当サイト上で入力内容を保存することはありません。</p>
      <p>個人情報の開示・訂正・削除に関するご相談は、掲載している連絡先へお問い合わせください。</p>
    </DetailSection>
  </>;

  const content = detailContent(company.slug, section);
  if (!content) notFound();
  return <>
    <DetailHero en={content.en} title={content.title} intro={content.intro} homeHref={`/renewal/${company.slug}`} />
    <DetailSection title={content.heading}><BusinessGrid items={content.items} start={1} /></DetailSection>
    {content.note && <FeatureBand en="INFORMATION NOTE" title={content.note.title} body={content.note.body} dark>
      <div className="feature-note-visual">
        <IndustryVisual motif={company.motif} label={content.en} />
      </div>
    </FeatureBand>}
    <CompanyLead company={company} />
    <ContactBlock company={company} />
  </>;
}

type DetailContent = {
  en: string; title: string; intro: string; heading: string;
  items: Array<{ title: string; en?: string; body: string; meta?: string; href?: string; id?: string; linkLabel?: string }>;
  note?: { title: string; body: string; href?: string; linkLabel?: string };
};

function detailContent(slug: string, section: string): DetailContent | null {
  const key = `${slug}/${section}`;
  const pages: Record<string, DetailContent> = {
    "kit/technology": { en: "TECHNOLOGY", title: "加工・検査設備", intro: "電線加工の各工程を支える主な設備をご案内します。", heading: "設備から見る加工工程", items: [
      { title: "切断・供給", body: "MS9480MR、C371、ゴリラカッター、ORISCUT 250mk2、HK-005を使用設備として公開しています。" },
      { title: "ストリップ", body: "CS-100S、KIND2-R7C、US2300、MIRA230、927Rを使用設備として公開しています。" },
      { title: "圧着", body: "STC-250、LPC220S、SCM150S、MC2000と各種アプリケーターを備えています。" },
      { title: "検査・表示", body: "HP-100、ACT-1000N、MK2600、NMG128+を検査・表示設備として公開しています。" },
    ]},
    "kit/capability": { en: "CAPABILITY", title: "対応端子と工程", intro: "圧着端子の対応情報をメーカー単位でご案内します。", heading: "端子メーカー", items: [
      { title: "JST", body: "RF、SAN、SCN、SEH、SFO、SHF、SIN、SLF、SMM、SPH、SPHD、SPS、SSH、SSHL、SVH、SXA、SXF、SXH、SYM、SZH、SZN各系統の対応品番を公開しています。" },
      { title: "TE（AMP）", body: "170262、170376をはじめとする対応品番を公開しています。" },
      { title: "Molex", body: "1380T、1381T、43030、43031ほか複数の対応品番を公開しています。" },
      { title: "JAE / HRS / JAMほか", body: "各メーカーの端子品番に対応します。詳細な対応可否はお問い合わせください。" },
    ], note: { title: "端子品番を添えてご相談ください", body: "端子メーカー、品番、電線仕様、数量をお知らせいただくと、対応可否を確認しやすくなります。" }},
    "kura-enterprise/business": { en: "BUSINESS", title: "建設・設備事業", intro: "5部門が連携する建設事業の全体像です。", heading: "5つの専門領域", items: [
      { title: "建築部", body: "一般住宅、鉄骨、RC、増改築、リフォーム。" }, { title: "土木部", body: "上下水道本管、道路築造、舗装等。" }, { title: "修理対応", body: "溝、雨樋、水漏れ等の建物まわり。" }, { title: "給排水設備工事部", body: "建物内外と宅地内の上下水道配管。" }, { title: "電気設備工事部", body: "弱電、高圧引込、キュービクル、空調、一般配線。" },
    ]},
    "kura-enterprise/real-estate": { en: "REAL ESTATE", title: "不動産", intro: "水海道・守谷とその周辺で、不動産の相談を受け付けています。", heading: "取扱い領域", items: [
      { title: "アパート・貸家", body: "住居用賃貸の相談を受け付けています。" }, { title: "貸店舗・貸事務所", body: "事業用賃貸の相談を受け付けています。" }, { title: "駐車場", body: "駐車場の相談を受け付けています。" },
    ], note: { title: "現在の物件情報", body: "募集状況・価格・条件は不動産部の窓口でご案内します。" }},
    "mitsuwa-denki/service": { en: "SERVICE", title: "電気設備設計・施工", intro: "打ち合わせ・現場調査から施工までの対応工程をご案内します。", heading: "設計から施工へ", items: [
      { title: "打合せ・現場調査", body: "現場と要件を確認します。" }, { title: "設計・見積", body: "図面に基づく設計と見積を行います。" }, { title: "配管・配線", body: "屋内外の電気設備配管・配線を行います。" }, { title: "器具取付・埋設", body: "照明・コンセント・スイッチ等の取付や埋設配管を扱います。" },
    ]},
    "nihon-denji/products": { en: "PRODUCTS", title: "製品案内", intro: "DCソレノイドをシリーズ別に整理し、型式と外形寸法から選べます。", heading: "製品シリーズ", items: [
      { title: "NSC", body: "NSC-2-6（W20×D16×H22）とNSC-3-6（W20×D16×H25）を展開しています。" }, { title: "NSN", body: "NSN-1-6、2-6、3-6、4-6、4-7、8-8を展開しています。" }, { title: "NS", body: "NS-1-6からNS-16-12まで、複数の型式を展開しています。" }, { title: "NSO", body: "オープンタイプNSO-1-6をご案内します。" },
    ], note: { title: "仕様条件から製品を選定", body: "寸法、コイル定格、吸引力特性、ストロークなどの条件を添えてご相談ください。" }},
    "nihon-denji/technology": { en: "TECHNOLOGY", title: "設計・製造体制", intro: "要求仕様を受け取り、製品へつなぐための確認項目。", heading: "仕様検討の主な項目", items: [
      { title: "電気仕様", body: "定格電圧、電流、使用定格、通電率、コイル抵抗。" }, { title: "動作仕様", body: "吸引力、ストローク、残留磁気、寿命。" }, { title: "絶縁・温度", body: "絶縁階級と温度上昇。" }, { title: "接続", body: "リード線、線色、長さ、コネクタ。" },
    ]},
    "haneda-spring/products": { en: "PRODUCTS", title: "精密ばね", intro: "精密ばねのご相談に必要な条件をご案内します。", heading: "製品相談の主な項目", items: [
      { title: "用途", body: "使用する機器や、ばねに求める役割をお知らせください。" },
      { title: "形状・寸法", body: "図面、参考品、希望形状や寸法があればご用意ください。" },
      { title: "材料・数量", body: "希望材料と、試作・量産を含む必要数量をお知らせください。" },
      { title: "希望時期", body: "試作や納品を希望する時期をご相談ください。" },
    ]},
    "ohtsuka/capability": { en: "CAPABILITY", title: "設計・製作体制", intro: "研究の構想を、設計・加工・組立まで一貫して支えます。", heading: "対応プロセス", items: [
      { title: "打ち合わせ", body: "イメージやポンチ絵から要件を整理します。" }, { title: "設計", body: "実験装置・治具・試作機を設計します。" }, { title: "加工", body: "金属・樹脂の精密加工、部品1個からの製作に対応します。" }, { title: "組立", body: "自社工場内で製図から組立まで行います。" },
    ]},
    "ohtsuka/products": { en: "PRODUCTS", title: "製品・加工領域", intro: "研究機器から精密部品まで、主な製品・加工領域をご案内します。", heading: "主な製品・加工", items: [
      { title: "実験装置・治具", body: "反転装置、校正用治具、搬送装置などを設計・製作します。" }, { title: "加速器関連品", body: "加速管、キャビティ、加速器用部品などを製作します。" }, { title: "真空・MOフランジ", body: "超高真空対応MOフランジ、真空装置・部品を扱います。" }, { title: "精密加工部品", body: "銅をはじめ、さまざまな精密加工品を製作します。" },
    ]},
    "ohtsuka/equipment": { en: "EQUIPMENT", title: "加工・計測設備", intro: "設計・加工・組立を支える主な設備をご案内します。", heading: "主要設備", items: [
      { title: "マシニングセンタ", body: "NEXUS535C-II、NEXUS410B-II HS。" }, { title: "NC・汎用加工", body: "NCフライス盤、複合NC旋盤、汎用フライス盤、旋盤。" }, { title: "溶接・切断", body: "TIG溶接機、高速切断機、工具研磨機。" }, { title: "CAD・計測", body: "VectorWorks、Inventor Professional、各種測定器。" },
    ]},
    "jouryoku/business": { en: "BUSINESS", title: "事業内容", intro: "修景づくりを、施工と維持の両面から支えます。", heading: "3つの事業", items: [
      { title: "造園工事", body: "庭園、施設前庭、公園などの緑と景観を整えます。" }, { title: "一般土木工事", body: "道路、護岸、桟橋などを施工します。" }, { title: "産業廃棄物収集運搬", body: "事業内容として産業廃棄物収集運搬を掲げています。" },
    ]},
    "jouryoku/works": { en: "WORKS", title: "工事施工例", intro: "造園・土木・特殊工事の施工例をご案内します。", heading: "施工例", items: [
      { title: "造園工事", body: "個人庭園の枯山水・改築、老人ホーム前庭。" }, { title: "土木工事", body: "県道123号線中妻バイパス、公園護岸、公園桟橋。" }, { title: "特殊工事", body: "ビール工場のガラスカレット施工。" },
    ]},
    "jouryoku/maintenance": { en: "MAINTENANCE", title: "緑地保全・環境メンテナンス", intro: "緑地を維持し、施設環境を整える仕事です。", heading: "主なサービス", items: [
      { title: "緑地帯維持管理", body: "民間工場の緑地帯維持管理事例を公開しています。" }, { title: "樹木管理", body: "県立高校の剪定、伐採・伐根・新植事例を公開しています。" }, { title: "毛虫駆除", body: "機械準備から薬剤散布までの作業例を公開しています。" }, { title: "外壁洗浄", body: "洗浄前後の作業事例を公開しています。" },
    ]},
    "okano-keikogyo/process": { en: "PROCESS", title: "加工工程", intro: "公開されている金属加工の工程です。", heading: "切断から仕上まで", items: [
      { title: "切断", body: "一般切断加工。" }, { title: "プレス・曲げ", body: "プレス加工とベンダーによる曲げ。" }, { title: "穴あけ・タッピング", body: "ドリリングとねじ立て加工。" }, { title: "溶接・仕上", body: "一般溶接、スポット溶接、仕上。" },
    ]},
    "okano-keikogyo/equipment": { en: "EQUIPMENT", title: "設備", intro: "切断、成形、穴あけ、溶接を支える設備をご案内します。", heading: "主な加工設備", items: [
      { title: "ボール盤", body: "穴あけ加工に使用します。" }, { title: "タッピングセンター", body: "穴あけ・ねじ立て加工に使用します。" }, { title: "切断機械・プレス", body: "材料の切断とプレス成形に使用します。" }, { title: "溶接・ベンダー", body: "スポット溶接と曲げ加工に使用します。" },
    ]},
    "suzuki-living/service": { en: "SERVICE", title: "相談内容", intro: "不動産仲介と畳工事で、相談時に伝える内容を分けて整理しています。", heading: "二つの相談窓口", items: [
      { id: "property", title: "不動産仲介", body: "希望する物件種別、地域、予算、入居・利用時期を整理してご相談ください。" }, { id: "tatami", title: "畳工事", body: "施工場所、畳の枚数、表替え・新調などの希望、希望時期を整理してご相談ください。" },
    ]},
  };
  return pages[key] ?? null;
}

function sectionLabel(section: string) {
  const labels: Record<string, string> = { technology: "技術", capability: "対応力", company: "会社情報", contact: "お問い合わせ", policy: "プライバシーポリシー", business: "事業内容", "real-estate": "不動産", service: "サービス", products: "製品", equipment: "設備", works: "施工例", maintenance: "メンテナンス", process: "加工工程" };
  return labels[section] ?? section;
}
