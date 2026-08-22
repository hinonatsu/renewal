export default function Home() {
  return (
    <div className="studio-home">
      <header>
        <strong>BUSINESS WEB STUDIO</strong>
        <span>IBARAKI / TOKYO</span>
      </header>
      <main>
        <div className="studio-home__copy">
          <p>WEB DESIGN / INFORMATION ARCHITECTURE</p>
          <h1>事業の価値を、<br />伝わるかたちへ。</h1>
          <p>企業の技術、サービス、積み重ねてきた信頼を読み解き、必要な相手へ明快に届くコーポレートサイトを設計・制作します。</p>
          <div className="studio-home__operator">
            <span>PLANNING / DESIGN / DEVELOPMENT</span>
            <p>本サービスは、東京大学工学部の樋野夏希が企画・制作・運営しています。</p>
          </div>
        </div>
        <aside className="studio-home__services" aria-label="サービス">
          <p>SERVICES</p>
          <ul>
            <li>コーポレートサイト制作</li>
            <li>情報設計・コンテンツ編集</li>
            <li>UI / UX デザイン</li>
            <li>フロントエンド実装</li>
          </ul>
        </aside>
      </main>
    </div>
  );
}
