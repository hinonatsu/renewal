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
  InformationSources,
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
  const title = `${record.name}${suffix} | 非公式リニューアル提案`;
  const description = `企業確認前の非公式リニューアル提案です。${record.description}`;
  return {
    title,
    description,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: { title, description, siteName: "Business Web Studio" },
    twitter: { card: "summary", title, description },
  };
}

export default async function CorporatePage({ params }: { params: RouteParams }) {
  const { company, section } = await params;
  const record = records[company];
  if (!record || (section?.length ?? 0) > 1) notFound();
  const page = section?.[0];
  const currentPath = `/renewal/${record.slug}${page ? `/${page}` : ""}`;
  return <CorporateShell company={record} currentPath={currentPath}>{page ? renderDetail(record, page) : renderHome(record)}</CorporateShell>;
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
    <CorporateHero company={kit} variant="split" note="WIRE / TERMINAL / TEST" />
    <IntroSection title="ワイヤーハーネスの加工工程" aside={<div className="metric-stack"><b>1988</b><span>ハーネス加工・組立加工を開始</span><b>2025</b><span>設備情報の基準日</span></div>}>
      <p>株式会社キットは、つくば市を拠点にワイヤーハーネスの加工と組立加工を行っています。</p>
      <p>電線の供給・切断から外被／芯線処理、端子圧着、はんだ、表示、導通・絶縁耐圧試験までを工程に沿ってご案内します。</p>
    </IntroSection>
    <section className="section section--business">
      <SectionHeading en="TECHNOLOGY" jp="接続品質を支える加工設備" index="02" />
      <BusinessGrid items={[
        { en: "CUT", title: "電線供給・切断", body: "自動電線切断機、切断機、電線供給機を使用します。" },
        { en: "STRIP", title: "外被・芯線処理", body: "外被ストリッパーと芯線ストリッパーを備え、圧着前の電線処理に対応します。" },
        { en: "CRIMP", title: "端子圧着", body: "ストリップクリンパー、半自動端子圧着機、各種圧着アプリケーターを掲載しています。" },
        { en: "TEST", title: "検査", body: "トルクテスター、引張試験機、導通絶縁耐圧試験機を使用します。" },
      ]} />
    </section>
    <FeatureBand en="CAPABILITY" title="端子メーカー別の対応情報" body="JST、TE（AMP）、Molex、JAE、HRS、JAMなどの圧着端子について、メーカー別に対応情報を整理しています。" dark>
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
    <CorporateHero company={kuraEnterprise} variant="architectural" note="CONSTRUCTION / PROPERTY / ELECTRICAL" />
    <IntroSection en="THREE BUSINESS FIELDS" title="建設・不動産・電気設備" aside={<IndustryVisual motif="grid" label="KURA ENTERPRISE" note="JOSO / IBARAKI" />}>
      <p>昭和45年に旧水海道市の現在地で創業。建設と不動産を二つの柱に、給排水・電気設備まで事業を展開しています。</p>
      <p>建物の新築・改修から、設備工事、不動産の相談まで、事業ごとの窓口をご案内します。</p>
    </IntroSection>
    <section className="section section--business">
      <SectionHeading en="CONSTRUCTION" jp="建設を支える5つの部門" index="02" />
      <BusinessGrid items={[
        { title: "建築", body: "一般住宅、鉄骨・RC、増改築、リフォームなど建築工事を扱います。" },
        { title: "土木", body: "上下水道本管、道路築造、舗装などの土木工事を扱います。" },
        { title: "修理対応", body: "溝、雨樋、水漏れなど建物まわりの修理を受け付けています。" },
        { title: "給排水設備", body: "建物内外の配管、宅地内の上下水道配管に対応します。" },
        { title: "電気設備", body: "弱電、高圧引込、キュービクル、空調、一般配線を扱います。" },
      ]} />
    </section>
    <FeatureBand en="REAL ESTATE" title="住まいと事業の場所を探す。" body="水海道・守谷と周辺地域で、アパート、貸家、貸店舗、貸事務所、駐車場の相談を受け付けています。現在の取扱い状況は不動産部の窓口でご案内します。">
      <div className="property-types"><span>APARTMENT</span><span>HOUSE</span><span>SHOP</span><span>OFFICE</span><span>PARKING</span></div>
    </FeatureBand>
    <CompanyLead company={kuraEnterprise} />
    <ContactBlock company={kuraEnterprise} />
  </>;
}

function MitsuwaHome() {
  return <>
    <CorporateHero company={mitsuwaDenki} variant="quiet" note="DESIGN / INSTALLATION" />
    <IntroSection title="調査・設計・施工の流れ" aside={<div className="electric-index"><span>01 調査</span><span>02 設計・見積</span><span>03 施工</span></div>}>
      <p>満和電気工業株式会社は、常総市大輪町を拠点に電気設備の設計・施工を行っています。</p>
      <p>配管・配線、照明や配線器具の取付、埋設配管を中心に、対応工程をご案内します。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="SERVICE" jp="電気設備の設計・施工" index="02" />
      <BusinessGrid items={[
        { title: "現場調査・設計", body: "打ち合わせ、現場調査、図面による設計と見積を経て施工へ進みます。" },
        { title: "配管・配線", body: "屋内外の電気設備に関わる配管・配線工事を行います。" },
        { title: "器具取付", body: "照明、コンセント、スイッチなどの器具取付に対応します。" },
        { title: "埋設配管", body: "重機を用いる埋設配管工事にも対応します。" },
      ]} />
    </section>
    <FeatureBand en="ENGINEERING" title="設計から施工まで" body="打ち合わせと現場調査から、図面・見積、施工までの流れを一つのページで確認できます。" dark><IndustryVisual motif="electric" label="ELECTRICAL ROUTE" /></FeatureBand>
    <CompanyLead company={mitsuwaDenki} />
    <ContactBlock company={mitsuwaDenki} />
  </>;
}

function NihonDenjiHome() {
  return <>
    <CorporateHero company={nihonDenji} variant="product" note="DC SOLENOID / ELECTROMAGNET" />
    <IntroSection title="電磁力を、要求仕様へ。" aside={<div className="product-code"><b>NSC</b><b>NSN</b><b>NS</b><b>NSO</b></div>}>
      <p>日本電磁工業は、DCソレノイド、エレクトロマグネット、ソレノイドを主とする応用製品を取り扱っています。</p>
      <p>設計から製造・販売までの一貫体制と、型式別の寸法・仕様情報へ迷わず進める構成です。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="PRODUCTS" jp="目的の型式へ、すぐに。" index="02" />
      <BusinessGrid items={[
        { en: "SERIES", title: "NSC series", body: "NSC-2-6、NSC-3-6を取り扱っています。" },
        { en: "SERIES", title: "NSN series", body: "NSN-1-6からNSN-8-8まで、複数の外形サイズを掲載しています。" },
        { en: "SERIES", title: "NS series", body: "NS-1-6からNS-16-12までの型式群を掲載しています。" },
        { en: "OPEN TYPE", title: "NSO series", body: "オープンタイプとしてNSO-1-6を掲載しています。" },
      ]} />
    </section>
    <FeatureBand en="SPECIFICATION" title="仕様検討の主な項目" body="定格電圧、電流、使用定格、通電率、吸引力、ストローク、寿命、絶縁階級、リード線、コネクタなどを確認します。" dark><IndustryVisual motif="magnet" label="MAGNETIC FORCE" note="VOLTAGE / STROKE / FORCE" /></FeatureBand>
    <CompanyLead company={nihonDenji} />
    <ContactBlock company={nihonDenji} />
  </>;
}

function HanedaHome() {
  return <>
    <CorporateHero company={hanedaSpring} variant="minimal" note="TSUKUBA / IBARAKI" />
    <IntroSection title="精密スプリング・ばねの製造" aside={<IndustryVisual motif="spring" label="PRECISION SPRINGS" />}>
      <p>株式会社羽田発条製作所は、茨城県つくば市上横場に所在する精密スプリング・ばね製造会社です。</p>
      <p>製品形状・材料・寸法などの詳細は確認できていないため、正式公開前に企業から一次情報の提供を受ける必要があります。</p>
    </IntroSection>
    <FeatureBand en="INFORMATION SCOPE" title="掲載情報の範囲" body="この提案版では、精密スプリング・ばねの製造会社であることと所在地のみを掲載しています。" dark><IndustryVisual motif="spring" label="SPRING FORM" /></FeatureBand>
    <CompanyLead company={hanedaSpring} />
    <ContactBlock company={hanedaSpring} />
  </>;
}

function OhtsukaHome() {
  return <>
    <CorporateHero company={ohtsuka} variant="technical" note="DESIGN / MACHINING / ASSEMBLY" />
    <IntroSection title="図面の前から、装置の完成まで。" aside={<div className="process-ring"><span>DESIGN</span><span>MACHINING</span><span>ASSEMBLY</span></div>}>
      <p>実験装置の構想やポンチ絵から打ち合わせを重ね、製図、部品調達、加工、組立まで自社工場で一貫して進めます。</p>
      <p>研究機器、加速器関連品、真空装置・フランジ、治具、精密加工部品を扱い、部品1個からの加工にも対応しています。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="CAPABILITY" jp="研究開発を支える4つの領域" index="02" />
      <BusinessGrid items={[
        { title: "設計・開発", body: "実験装置や試作機を、打ち合わせと設計から形にします。" },
        { title: "精密加工", body: "銅をはじめとする精密加工品や加速器関連品を製作しています。" },
        { title: "真空技術", body: "超高真空対応MOフランジ、真空装置、真空関連部品を扱います。" },
        { title: "組立・調整", body: "自社工場内で製図から組立まで一貫して対応します。" },
      ]} />
    </section>
    <FeatureBand en="PRODUCTS" title="研究開発向けの一品製作" body="実験装置、治具、加速器関連品、MOフランジ、BNCT装置関連、精密金属加工部品を領域別にご案内します。" dark><IndustryVisual motif="precision" label="PRECISION COORDINATES" note="ONE-OFF / RESEARCH EQUIPMENT" /></FeatureBand>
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
    <CorporateHero company={jouryoku} variant="landscape" note="LANDSCAPE / CIVIL / MAINTENANCE" />
    <IntroSection title="造園・土木・緑地保全" aside={<OfficialImage src="/images/jouryoku/landscape.jpg" alt="常緑工業株式会社のブランド画像" fit="contain" />}>
      <p>造園工事と一般土木工事を軸に、緑地保全メンテナンスまで一貫して取り組んでいます。</p>
      <p>庭園、公園、道路、工場緑地、学校や野外施設など、事業領域と施工例を写真とともにご案内します。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="BUSINESS" jp="景観と環境に関わる仕事" index="02" />
      <BusinessGrid items={[
        { title: "造園工事", body: "個人庭園、施設前庭などの造園施工例を公開しています。" },
        { title: "一般土木工事", body: "道路、護岸、桟橋などの施工例を公開しています。" },
        { title: "緑地保全", body: "工場緑地帯、学校樹木、野外施設の維持管理を扱います。" },
        { title: "環境メンテナンス", body: "毛虫駆除や外壁洗浄の作業例を公開しています。" },
      ]} />
    </section>
    <FeatureBand en="WORKS" title="造園から土木までの施工例" body="個人庭園、老人ホーム前庭、県道123号線中妻バイパス、公園護岸・桟橋、ガラスカレット施工などの事例をご案内します。">
      <OfficialImage src="/images/jouryoku/works.jpg" alt="常緑工業が公式サイトで公開する庭園施工例" />
    </FeatureBand>
    <CompanyLead company={jouryoku} />
    <ContactBlock company={jouryoku} />
  </>;
}

function ArtHome() {
  return <>
    <CorporateHero company={artKensetsu} variant="minimal" note="JOSO / IBARAKI" />
    <IntroSection title="常総市の建設会社" aside={<IndustryVisual motif="architecture" label="CONSTRUCTION" />}>
      <p>有限会社アート建設は、茨城県常総市豊岡町を拠点とする建設会社です。</p>
      <p>施工分野、実績、工法、許可情報は確認できていないため、この提案版では掲載していません。</p>
    </IntroSection>
    <FeatureBand en="INFORMATION SCOPE" title="掲載情報の範囲" body="会社名、所在地、建設業であること、電話・FAX・メールまでを、出典から確認できた範囲として掲載しています。" dark><IndustryVisual motif="architecture" label="BUILDING PLAN" /></FeatureBand>
    <CompanyLead company={artKensetsu} />
    <ContactBlock company={artKensetsu} />
  </>;
}

function OkanoHome() {
  return <>
    <CorporateHero company={okanoKeikogyo} variant="industrial" note="CUT / PRESS / WELD" />
    <IntroSection title="金属を、工程でつなぐ。" aside={<div className="process-list"><b>01 CUT</b><b>02 PRESS</b><b>03 DRILL</b><b>04 WELD</b></div>}>
      <p>有限会社岡野軽工業は、溶接と金属加工を行う常総市の製造会社です。</p>
      <p>切断、プレス、仕上、溶接、穴あけ、タッピングを公開加工内容として掲げ、アルミ・鉄・ステンレスの溶接加工を扱っています。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="PROCESS" jp="加工工程" index="02" />
      <BusinessGrid items={[
        { title: "切断", body: "一般切断加工を公開加工内容として掲載しています。" },
        { title: "プレス・曲げ", body: "パワープレスとベンダーを使用します。" },
        { title: "穴あけ・タッピング", body: "ボール盤とタッピングセンターによる工程を掲載しています。" },
        { title: "溶接・仕上", body: "一般溶接、スポット溶接、仕上工程を扱います。" },
      ]} />
    </section>
    <FeatureBand en="PRODUCTS" title="建築・架線に関わる金属製品" body="電柱用金具、カーテンレール、建築用金属製品、架線金物を取り扱っています。" dark><IndustryVisual motif="metal" label="METAL FORM" /></FeatureBand>
    <CompanyLead company={okanoKeikogyo} />
    <ContactBlock company={okanoKeikogyo} />
  </>;
}

function SuzukiHome() {
  return <>
    <CorporateHero company={suzukiLiving} variant="living" note="PROPERTY / TATAMI" />
    <IntroSection title="住まいに関わる、二つの仕事。" aside={<IndustryVisual motif="living" label="LIVING SPACE" />}>
      <p>株式会社スズキリヴィングは、常総市水海道淵頭町で不動産仲介と畳工事を行っています。</p>
      <p>物件情報、営業エリア、取扱い条件は、正式公開前に企業確認が必要です。</p>
    </IntroSection>
    <section className="section section--business"><SectionHeading en="SERVICE" jp="住まいの相談窓口" index="02" />
      <BusinessGrid items={[
        { en: "PROPERTY", title: "不動産仲介", body: "不動産の仲介を行っています。現在の物件情報は窓口でご確認ください。" },
        { en: "TATAMI", title: "畳工事", body: "常総市商工会の会員情報に基づき、畳工事を事業として案内しています。" },
      ]} />
    </section>
    <FeatureBand en="LIVING" title="不動産と畳のご相談" body="不動産仲介と畳工事について、電話またはメールで相談できます。" dark><IndustryVisual motif="living" label="ROOM / MATERIAL" /></FeatureBand>
    <CompanyLead company={suzukiLiving} />
    <ContactBlock company={suzukiLiving} />
  </>;
}

function renderDetail(company: CorporateData, section: string) {
  if (section === "company") return <>
    <DetailHero en="COMPANY" title="会社情報" intro={`${company.name}の所在地・事業内容など、基本情報をご案内します。`} homeHref={`/renewal/${company.slug}`} />
    <DetailSection title="会社概要"><CompanyTable rows={companyProfileRows(company)} /></DetailSection>
    <InformationSources company={company} />
    <ContactBlock company={company} />
  </>;
  if (section === "contact") return <>
    <ContactBlock company={company} pageHeading />
  </>;
  if (section === "policy") return <>
    <DetailHero en="SITE POLICY" title="サイト方針" intro="このリニューアル提案の位置づけと、掲載情報・個人情報の扱いをご案内します。" homeHref={`/renewal/${company.slug}`} />
    <DetailSection title="非公式プレビュー">
      <p>このサイトは{company.name}の公式サイトではなく、公開情報をもとに制作した非公式のリニューアル提案です。企業による内容確認・公開承認は完了していません。</p>
      <p>確認できない実績、仕様、許可、価格、納期などは推測で掲載していません。正式公開時には企業から提供された一次情報へ差し替える必要があります。</p>
    </DetailSection>
    <DetailSection title="個人情報と外部リンク">
      <p>この提案版には問い合わせフォーム、アクセス解析、Cookieによる追跡機能を設置していません。電話・メール・地図・出典へのリンクは、端末または外部サイトへ移動します。</p>
      <p>外部サイトで送信する情報は、各サイト・サービスの方針に従って取り扱われます。</p>
    </DetailSection>
    <InformationSources company={company} />
  </>;

  const content = detailContent(company.slug, section);
  if (!content) notFound();
  return <>
    <DetailHero en={content.en} title={content.title} intro={content.intro} homeHref={`/renewal/${company.slug}`} />
    <DetailSection title={content.heading}><BusinessGrid items={content.items} start={1} /></DetailSection>
    {content.note && <FeatureBand en="INFORMATION NOTE" title={content.note.title} body={content.note.body} dark>
      <div className="feature-note-visual">
        <IndustryVisual motif={company.motif} label={content.en} />
        {content.note.href && <a href={content.note.href} target="_blank" rel="noreferrer">{content.note.linkLabel ?? "参照ページを開く"} <span aria-hidden="true">↗</span></a>}
      </div>
    </FeatureBand>}
    <CompanyLead company={company} />
    <ContactBlock company={company} />
  </>;
}

type DetailContent = {
  en: string; title: string; intro: string; heading: string;
  items: Array<{ title: string; en?: string; body: string; meta?: string }>;
  note?: { title: string; body: string; href?: string; linkLabel?: string };
};

function detailContent(slug: string, section: string): DetailContent | null {
  const key = `${slug}/${section}`;
  const pages: Record<string, DetailContent> = {
    "kit/technology": { en: "TECHNOLOGY", title: "加工・検査設備", intro: "電線加工の各工程と、2025年1月1日時点の設備情報をご案内します。", heading: "設備から見る加工工程", items: [
      { title: "切断・供給", body: "MS9480MR、C371、ゴリラカッター、ORISCUT 250mk2、HK-005を掲載。" },
      { title: "ストリップ", body: "CS-100S、KIND2-R7C、US2300、MIRA230、927Rを掲載。" },
      { title: "圧着", body: "STC-250、LPC220S、SCM150S、MC2000と各種アプリケーターを掲載。" },
      { title: "検査・表示", body: "HP-100、ACT-1000N、MK2600、NMG128+を掲載。" },
    ]},
    "kit/capability": { en: "CAPABILITY", title: "対応端子と工程", intro: "圧着端子の対応情報をメーカー単位でご案内します。", heading: "端子メーカー", items: [
      { title: "JST", body: "RF、SAN、SCN、SEH、SFO、SHF、SIN、SLF、SMM、SPH、SPHD、SPS、SSH、SSHL、SVH、SXA、SXF、SXH、SYM、SZH、SZN各系統の品番を掲載。" },
      { title: "TE（AMP）", body: "170262、170376をはじめとする公開品番を掲載。" },
      { title: "molex", body: "1380T、1381T、43030、43031ほか複数品番を掲載。" },
      { title: "JAE / HRS / JAMほか", body: "各メーカーの対応品番があります。詳細は参照ページで確認できます。" },
    ], note: { title: "詳細品番は事前確認を", body: "一覧は2025年1月1日現在の公開情報に基づきます。実際の対応可否はお問い合わせください。", href: "https://www.kit-inc.com/apli.html", linkLabel: "圧着端子設備一覧を開く" }},
    "kura-enterprise/business": { en: "BUSINESS", title: "建設・設備事業", intro: "5部門が連携する建設事業の全体像です。", heading: "5つの専門領域", items: [
      { title: "建築部", body: "一般住宅、鉄骨、RC、増改築、リフォーム。" }, { title: "土木部", body: "上下水道本管、道路築造、舗装等。" }, { title: "修理対応", body: "溝、雨樋、水漏れ等の建物まわり。" }, { title: "給排水設備工事部", body: "建物内外と宅地内の上下水道配管。" }, { title: "電気設備工事部", body: "弱電、高圧引込、キュービクル、空調、一般配線。" },
    ]},
    "kura-enterprise/real-estate": { en: "REAL ESTATE", title: "不動産", intro: "水海道・守谷とその周辺で、不動産の相談を受け付けています。", heading: "取扱い領域", items: [
      { title: "アパート・貸家", body: "住居用賃貸の相談を受け付けています。" }, { title: "貸店舗・貸事務所", body: "事業用賃貸の相談を受け付けています。" }, { title: "駐車場", body: "駐車場の相談を受け付けています。" },
    ], note: { title: "現在の物件情報", body: "募集状況・価格・条件は不動産部の窓口でご案内します。" }},
    "mitsuwa-denki/service": { en: "SERVICE", title: "電気設備設計・施工", intro: "打ち合わせ・現場調査から施工までの対応工程をご案内します。", heading: "設計から施工へ", items: [
      { title: "打合せ・現場調査", body: "現場と要件を確認します。" }, { title: "設計・見積", body: "図面に基づく設計と見積を行います。" }, { title: "配管・配線", body: "屋内外の電気設備配管・配線を行います。" }, { title: "器具取付・埋設", body: "照明・コンセント・スイッチ等の取付や埋設配管を扱います。" },
    ]},
    "nihon-denji/products": { en: "PRODUCTS", title: "製品案内", intro: "DCソレノイドの型式と外形寸法へすぐ到達できます。", heading: "製品シリーズ", items: [
      { title: "NSC", body: "NSC-2-6（W20×D16×H22）、NSC-3-6（W20×D16×H25）。" }, { title: "NSN", body: "NSN-1-6、2-6、3-6、4-6、4-7、8-8を掲載。" }, { title: "NS", body: "NS-1-6からNS-16-12まで複数型式を掲載。" }, { title: "NSO", body: "オープンタイプNSO-1-6を掲載。" },
    ], note: { title: "型式別PDFで仕様確認", body: "寸法図、コイル定格、吸引力特性、一般特性を型式別PDFで確認できます。", href: "https://www.nihondenji.co.jp/product.htm", linkLabel: "製品・仕様PDF一覧を開く" }},
    "nihon-denji/technology": { en: "TECHNOLOGY", title: "設計・製造体制", intro: "要求仕様を受け取り、製品へつなぐための確認項目。", heading: "仕様検討の主な項目", items: [
      { title: "電気仕様", body: "定格電圧、電流、使用定格、通電率、コイル抵抗。" }, { title: "動作仕様", body: "吸引力、ストローク、残留磁気、寿命。" }, { title: "絶縁・温度", body: "絶縁階級と温度上昇。" }, { title: "接続", body: "リード線、線色、長さ、コネクタ。" },
    ]},
    "haneda-spring/products": { en: "PRODUCTS", title: "精密スプリング", intro: "この提案版で確認できている製造領域をご案内します。", heading: "確認できている事業", items: [
      { title: "精密スプリング・ばね", body: "精密スプリング・ばねの製造を行う会社です。形状・材料・寸法などは正式公開前に企業確認が必要です。" },
    ], note: { title: "製品情報は企業確認前です", body: "用途・形状・材料・寸法・設備・品質管理は、一次情報を受領後に掲載する必要があります。" }},
    "ohtsuka/capability": { en: "CAPABILITY", title: "設計・製作体制", intro: "研究の構想を、設計・加工・組立まで一貫して支えます。", heading: "対応プロセス", items: [
      { title: "打ち合わせ", body: "イメージやポンチ絵から要件を整理します。" }, { title: "設計", body: "実験装置・治具・試作機を設計します。" }, { title: "加工", body: "金属・樹脂の精密加工、部品1個からの製作に対応します。" }, { title: "組立", body: "自社工場内で製図から組立まで行います。" },
    ]},
    "ohtsuka/products": { en: "PRODUCTS", title: "製品・加工領域", intro: "研究機器から精密部品まで、主な製品・加工領域をご案内します。", heading: "主な製品・加工", items: [
      { title: "実験装置・治具", body: "反転装置、校正用治具、搬送装置などの事例を掲載。" }, { title: "加速器関連品", body: "加速管、キャビティ、加速器用部品などを掲載。" }, { title: "真空・MOフランジ", body: "超高真空対応MOフランジ、真空装置・部品を掲載。" }, { title: "精密加工部品", body: "銅部品と銅以外の精密加工品を掲載。" },
    ]},
    "ohtsuka/equipment": { en: "EQUIPMENT", title: "加工・計測設備", intro: "会社概要に掲載されている設備名をご案内します。現有状況は正式公開前に企業確認が必要です。", heading: "主要設備", items: [
      { title: "マシニングセンタ", body: "NEXUS535C-II、NEXUS410B-II HS。" }, { title: "NC・汎用加工", body: "NCフライス盤、複合NC旋盤、汎用フライス盤、旋盤。" }, { title: "溶接・切断", body: "TIG溶接機、高速切断機、工具研磨機。" }, { title: "CAD・計測", body: "VectorWorks、Inventor Professional、各種測定器。" },
    ]},
    "jouryoku/business": { en: "BUSINESS", title: "事業内容", intro: "修景づくりを、施工と維持の両面から支えます。", heading: "3つの事業", items: [
      { title: "造園工事", body: "庭園、施設前庭、公園などの緑と景観を整えます。" }, { title: "一般土木工事", body: "道路、護岸、桟橋などを施工します。" }, { title: "産業廃棄物収集運搬", body: "事業内容として産業廃棄物収集運搬を掲げています。" },
    ]},
    "jouryoku/works": { en: "WORKS", title: "工事施工例", intro: "造園・土木・特殊工事の施工例をご案内します。", heading: "施工例", items: [
      { title: "造園工事", body: "個人庭園の枯山水・改築、老人ホーム前庭。" }, { title: "土木工事", body: "県道123号線中妻バイパス、公園護岸、公園桟橋。" }, { title: "特殊工事", body: "ビール工場のガラスカレット施工。" },
    ]},
    "jouryoku/maintenance": { en: "MAINTENANCE", title: "緑地保全・環境メンテナンス", intro: "緑地を維持し、施設環境を整える仕事です。", heading: "確認できたサービス", items: [
      { title: "緑地帯維持管理", body: "民間工場の緑地帯維持管理事例を公開。" }, { title: "樹木管理", body: "県立高校の剪定、伐採・伐根・新植事例を公開。" }, { title: "毛虫駆除", body: "機械準備から薬剤散布までの作業例を公開。" }, { title: "外壁洗浄", body: "洗浄前後の作業事例を公開。" },
    ]},
    "art-kensetsu/service": { en: "SERVICE", title: "建設", intro: "この提案版で確認できている事業情報をご案内します。", heading: "確認できている事業", items: [
      { title: "建設業", body: "施工分野・工法・実績・許可情報は確認できていないため、正式公開前に企業確認が必要です。" },
    ]},
    "okano-keikogyo/process": { en: "PROCESS", title: "加工工程", intro: "公開されている金属加工の工程です。", heading: "切断から仕上まで", items: [
      { title: "切断", body: "一般切断加工。" }, { title: "プレス・曲げ", body: "プレス加工とベンダーによる曲げ。" }, { title: "穴あけ・タッピング", body: "ドリリングとねじ立て加工。" }, { title: "溶接・仕上", body: "一般溶接、スポット溶接、仕上。" },
    ]},
    "okano-keikogyo/equipment": { en: "EQUIPMENT", title: "設備", intro: "2018年更新の企業情報に掲載された設備です。現有状況は正式公開前に企業確認が必要です。", heading: "2018年時点の掲載設備", items: [
      { title: "ボール盤", body: "3台と掲載。" }, { title: "タッピングセンター", body: "2台と掲載。" }, { title: "切断機械・プレス", body: "切断機械1台、パワープレス3台と掲載。" }, { title: "溶接・ベンダー", body: "スポット溶接機2台、ベンダー2台と掲載。" },
    ], note: { title: "設備情報の更新時点", body: "公開データの最終更新は2018年8月20日です。現在の設備構成は企業確認が必要です。", href: "https://www.iis-net.or.jp/e-info/kigyou/show?id=719", linkLabel: "企業データベースを開く" }},
    "suzuki-living/service": { en: "SERVICE", title: "サービス", intro: "住まいに関わる二つの事業です。", heading: "事業領域", items: [
      { title: "不動産仲介", body: "不動産仲介を行っています。物件情報・価格・取扱地域・免許番号は正式公開前に企業確認が必要です。" }, { title: "畳工事", body: "畳工事を行っています。施工範囲・価格は正式公開前に企業確認が必要です。" },
    ]},
  };
  return pages[key] ?? null;
}

function sectionLabel(section: string) {
  const labels: Record<string, string> = { technology: "技術", capability: "対応力", company: "会社情報", contact: "お問い合わせ", policy: "サイト方針", business: "事業内容", "real-estate": "不動産", service: "サービス", products: "製品", equipment: "設備", works: "施工例", maintenance: "メンテナンス", process: "加工工程" };
  return labels[section] ?? section;
}
