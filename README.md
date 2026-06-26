# 瞬響 - shutter on - 公式HP

熊本県内の企業・店舗・個人事業主向けに、写真撮影・動画撮影・ドローン撮影の問い合わせ獲得を目的とした公式サイトです。

## ローカル起動方法

```bash
npm install
npm run dev
```

このプロジェクトでは、確実にローカル表示できるように `npm run dev` で本番ビルド後のローカルサーバーを起動します。コード変更を反映する場合は、サーバーを停止してから再度 `npm run dev` を実行してください。

ブラウザで以下を開きます。

```text
http://localhost:3000
```

## ビルド方法

公開前に以下を実行してください。

```bash
npm run lint
npm run build
```

## 確認ページ

- トップページ: `/`
- サービス紹介: `/services`
- 作品事例: `/works`
- 料金・プラン: `/pricing`
- プロフィール: `/profile`
- お問い合わせ: `/contact`

## npm scripts

- `npm run dev`: 本番ビルド後にローカルサーバーを起動
- `npm run build`: Next.jsの本番ビルド
- `npm run lint`: ESLintチェック

Vercel では通常どおり Next.js プロジェクトとして読み込めます。

## Vercel公開時の注意

Vercel公開後は、Vercelの環境変数 `NEXT_PUBLIC_SITE_URL` に正式な公開URLを設定してください。

例:

```text
NEXT_PUBLIC_SITE_URL=https://example.com/
```

この値はOGPのURL生成に使用します。未設定の場合は仮URLが使われます。

設定場所:

```text
Vercel Project Settings > Environment Variables
```

公開URLが `https://example.com/` ではない場合は、必ず実際の公開URLに変更してください。

## OGP画像

SNSやLINEでURLを共有したときに表示する画像として、公開前に以下のファイルを配置してください。

```text
public/images/ogp.jpg
```

推奨サイズは `1200 x 630px` です。写真家・ドローンパイロット「瞬響 - shutter on -」の雰囲気が伝わる画像に差し替えてください。

OGP画像が未配置でもビルドは止まりませんが、SNSやLINEで共有したときに画像が表示されない可能性があります。

## 問い合わせフォームについて

現在の問い合わせフォームは見た目確認用の仮実装です。公開前に、フォーム送信先や通知先メールアドレスなどの送信機能を接続してください。

送信機能が接続されるまでは、問い合わせページの「メールで相談する」ボタンから以下の宛先へメールで相談できるようにしています。

```text
宛先: jun1093.photo@gmail.com
件名: 撮影相談のお問い合わせ
```

## 公開前チェックリスト

- [ ] トップページが表示される
- [ ] 作品事例ページが表示される
- [ ] 問い合わせページが表示される
- [ ] 写真が表示される
- [ ] スマホ表示が崩れていない
- [ ] OGP画像を配置した
- [ ] `NEXT_PUBLIC_SITE_URL` を正式URLに変更した
- [ ] lint 成功
- [ ] build 成功

## GitHubへpushする前の確認リスト

- [ ] `.gitignore` がある
- [ ] `node_modules/` がGitに入っていない
- [ ] `.next/` や `.next-*` がGitに入っていない
- [ ] `.env.local` や本番用の秘密情報がGitに入っていない
- [ ] `.env.example` がある
- [ ] `public/images/ogp.jpg` を配置した、または公開前に配置する予定がある
- [ ] `npm run lint` が成功する
- [ ] `npm run build` が成功する
- [ ] GitHubにpushする前に `git status` で追加ファイルを確認した
