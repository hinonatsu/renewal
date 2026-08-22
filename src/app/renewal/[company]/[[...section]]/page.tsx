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
import { nihonDenji } from "@/data/companies/nihonDenji";
import { ohtsuka } from "@/data/companies/ohtsuka";
import { jouryoku } from "@/data/companies/jouryoku";

type RouteParams = Promise<{ company: string; section?: string[] }>;

const records: Record<string, CorporateData> = {
  kit,
  "kura-enterprise": kuraEnterprise,
  "nihon-denji": nihonDenji,
  ohtsuka,
  jouryoku,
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
    case "nihon-denji": return <NihonDenjiHome />;
    case "ohtsuka": return <OhtsukaHome />;
    case "jouryoku": return <JouryokuHome />;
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
    <IntroSection en="BUSINESS" title="総合建設・不動産・電気工事" aside={<IndustryVisual motif="grid" label="KURA ENTERPRISE" note="JOSO / IBARAKI" />}>
      <p>昭和45年に旧水海道市の現在地で創業しました。</p>
      <p>修理、リフォーム、増改築、建設、土木工事、電気工事を承ります。水海道、守谷及びその周辺での賃貸物件探しはお任せください。</p>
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

function NihonDenjiHome() {
  return <>
    <CorporateHero company={nihonDenji} variant="product" />
    <IntroSection title="DCソレノイド・エレクトロマグネット" aside={<div className="product-code"><b>NSC</b><b>NSN</b><b>NS</b><b>NSO</b></div>}>
      <p>DCソレノイド、エレクトロマグネット、及びソレノイドを主とする応用製品を取り扱っています。</p>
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

function OhtsukaHome() {
  return <>
    <CorporateHero company={ohtsuka} variant="technical" />
    <IntroSection title="実験装置や治具の設計から製造まで" aside={<div className="process-ring"><span>DESIGN</span><span>MACHINING</span><span>ASSEMBLY</span></div>}>
      <p>お客様と打ち合わせを重ねながら、最適な製品を作り上げます。自社工場内で製図から組み立てまで一貫して行っています。</p>
      <p>真空フランジ、MOフランジ、加速器関連品、医療機器部品等、多種に渡る製造実績があります。部品1つから製作致します。</p>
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
    "nihon-denji/products": { en: "PRODUCTS", title: "製品案内", intro: "DCソレノイドをシリーズ別に整理し、型式と外形寸法から選べます。", heading: "製品シリーズ", items: [
      { title: "NSC", body: "NSC-2-6（W20×D16×H22）とNSC-3-6（W20×D16×H25）を展開しています。" }, { title: "NSN", body: "NSN-1-6、2-6、3-6、4-6、4-7、8-8を展開しています。" }, { title: "NS", body: "NS-1-6からNS-16-12まで、複数の型式を展開しています。" }, { title: "NSO", body: "オープンタイプNSO-1-6をご案内します。" },
    ], note: { title: "仕様条件から製品を選定", body: "寸法、コイル定格、吸引力特性、ストロークなどの条件を添えてご相談ください。" }},
    "nihon-denji/technology": { en: "TECHNOLOGY", title: "設計・製造体制", intro: "要求仕様を受け取り、製品へつなぐための確認項目。", heading: "仕様検討の主な項目", items: [
      { title: "電気仕様", body: "定格電圧、電流、使用定格、通電率、コイル抵抗。" }, { title: "動作仕様", body: "吸引力、ストローク、残留磁気、寿命。" }, { title: "絶縁・温度", body: "絶縁階級と温度上昇。" }, { title: "接続", body: "リード線、線色、長さ、コネクタ。" },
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
  };
  return pages[key] ?? null;
}

function sectionLabel(section: string) {
  const labels: Record<string, string> = { technology: "技術", capability: "対応力", company: "会社情報", contact: "お問い合わせ", policy: "プライバシーポリシー", business: "事業内容", "real-estate": "不動産", service: "サービス", products: "製品", equipment: "設備", works: "施工例", maintenance: "メンテナンス", process: "加工工程" };
  return labels[section] ?? section;
}
