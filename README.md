# NAOTO ISHIDA — 開発サービス LP

日本語・英語に切り替えられる、業務システム・Webサービス・iPhoneアプリ開発の紹介サイトです。HTML / CSS / JavaScriptのみで構成しています。

- 公開先: https://2cat-man.github.io/custom-made-system-lp/
- 日本語: `?lang=ja` / English: `?lang=en`（選択をブラウザに保持）
- 問い合わせ: `naoto19770225@gmail.com`。フォームはメールアプリに下書きを作成し、サーバーへの送信・保存は行いません。
- `main` に push すると GitHub Actions が `dist/` を GitHub Pages に公開します。

## ローカル表示

```sh
python3 -m http.server 4173 --directory dist --bind 127.0.0.1
```

## 実績・画像の参照元

- Plant Light Meter / 植物の日あたりチェック: App Store ID `6811851077`、`2cat-man/plant-light-meter`。ローカルの実機スクリーンショットとアイコンをWebPに最適化。
- Easy Stud Finder / かんたん下地さがし: App Store ID `6810581546`、`2cat-man/easy-stud-finder`。ローカルの実機スクリーンショットとアイコンをWebPに最適化。
- Salon-office: 既存サービスのロゴ素材を使用。予約・顧客・売上管理の紹介用に作成したSVGイラストを併記しています（サンプルデータ）。
- オーダーメイドの業務管理システム: 案件・工程・工数管理を表すSVGイラストに差し替え。特定のサービス名や顧客データを含めていません。

掲載画像はクリックで拡大表示できます。業務サービスの画像は実画面ではなく、機能と構成を示す紹介イメージです。事業サービスの内部URL・認証情報・顧客データは含めていません。Google Fontsが利用できない場合はシステムフォントに切り替わります。

## 更新する場所

- 文章・リンク: `dist/index.html` の `data-ja` / `data-en`
- デザイン・レスポンシブ対応: `dist/styles.css`
- 言語切り替え・メール下書き・画像拡大: `dist/app.js`
- 画像: `dist/assets/`
