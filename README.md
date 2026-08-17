# B2B Corporate Renewal Sites

Web制作サービスの親サイトと、10社の企業サイト・リニューアル提案を1つのNext.jsプロジェクトで管理します。提案ページはすべて非公式であることを明示し、`noindex,nofollow` と `robots.txt` の両方で検索対象外にしています。公開sitemapには親サイトだけを含めます。

## セットアップ

```bash
npm install
npm run dev
```

開発環境は `http://localhost:3000` で確認できます。

```bash
npm run lint
npm run build
```

## Vercelへのデプロイ

1. このリポジトリをVercelへImportします。
2. Framework PresetはNext.js、Build Commandは`npm run build`を使用します。
3. 本番URLを環境変数`NEXT_PUBLIC_SITE_URL`へ設定します。
4. デプロイ後に`/robots.txt`と各`/renewal/**`のrobots metadataを確認します。

## ディレクトリ

```text
src/app/                       App Router、親サイト、robots、sitemap
src/app/renewal/               10社の提案一覧
src/app/renewal/[company]/     企業別HOME・サブページ
src/components/                共通の低レベルUI
src/data/companies/            企業別の検証済み事実と出典metadata
research/                      企業別の調査ログ
DESIGN_SYSTEM.md               デザイン原則とトークン
```

## 企業URLとサブページ

- `/renewal/kit/` — technology / capability / company / contact
- `/renewal/kura-enterprise/` — business / real-estate / company / contact
- `/renewal/mitsuwa-denki/` — service / company / contact
- `/renewal/nihon-denji/` — products / technology / company / contact
- `/renewal/haneda-spring/` — products / company / contact
- `/renewal/ohtsuka/` — capability / products / equipment / company / contact
- `/renewal/jouryoku/` — business / works / maintenance / company / contact
- `/renewal/art-kensetsu/` — service / company / contact
- `/renewal/okano-keikogyo/` — process / equipment / company / contact
- `/renewal/suzuki-living/` — service / company / contact

`/renewal`に10社の提案一覧を置いています。一覧と各企業ページは検索対象外ですが、親サイトから内容を確認できます。

## 新しい企業を追加する方法

1. `research/{slug}.md`を作成し、公式情報と意図的に省いた事実を記録します。
2. `src/data/companies/{company}.ts`へ会社名、ナビ、確認できた事実、連絡先、出典metadata、公開前確認事項を追加します。
3. `src/app/renewal/[company]/[[...section]]/page.tsx`へ、その企業専用のHOMEと必要なサブページを追加します。
4. `src/data/companies/index.ts`へ追加し、一覧、モバイル幅、metadata、404を確認します。
5. `npm run lint`と`npm run build`を実行します。

## researchファイルの更新

公式サイトや公的資料を再確認した日付、参照ページ、確認できた事実、画像、見つかったページ、確認できず省いた情報を追記します。表側の企業データを変更するときは、同じ変更で`sourceUrl`、`sourcePage`、`retrievedAt`も更新してください。第三者情報に基づく内容は出典を明示し、企業自身の主張として扱いません。
