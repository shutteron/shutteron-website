# images

サイトで使用する画像を管理する場所です。

## OGP画像

SNSやLINEでURLを共有したときに表示される画像は、以下のファイル名で配置してください。

- `public/images/ogp.jpg`

推奨サイズ:

- 1200 x 630px
- jpg形式
- 写真家・ドローンパイロット「瞬響 - shutter on -」の雰囲気が伝わる写真

コード側では `/images/ogp.jpg` として参照しています。画像が未配置でもビルドエラーにはなりませんが、公開前に差し替えるとSNS共有時の見え方が整います。

公開前に必ず `public/images/ogp.jpg` を配置してください。

## 作品事例ページの写真追加

作品事例ページでは、各カテゴリごとに以下のファイル名を自動で確認し、存在する画像だけを表示します。画像が未配置の番号は表示されません。

- 企業・店舗撮影: `public/images/business/business-01.jpg` から `business-05.jpg`
- プロフィール撮影: `public/images/portrait/portrait-01.jpg` から `portrait-05.jpg`
- HP/SNS素材撮影: `public/images/materials/materials-01.jpg` から `materials-05.jpg`
- ドローン撮影: `public/images/drone/drone-01.jpg` から `drone-05.jpg`
- 家族写真・記念写真: `public/images/family/family-01.jpg` から `family-05.jpg`
- スポーツ撮影: `public/images/sports/sports-01.jpg` から `sports-05.jpg`

各カテゴリ3から5枚程度まで増やせる前提です。写真を増やす場合は、上記の連番ファイル名で配置してください。
