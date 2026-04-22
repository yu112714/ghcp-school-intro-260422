# 神山まるごと高専 紹介ページ

静的 HTML + CSS + 最小限の JavaScript で構築した、神山まるごと高専の非公式紹介ページです。  
GitHub Pages での公開を前提にした 1 ページ構成で、モバイルファーストのレスポンシブ対応を行っています。

## 使用技術

- HTML5
- CSS3 (デザイントークン / レスポンシブ対応)
- JavaScript (ハンバーガーメニュー、スムーススクロール、フェードイン)

## ディレクトリ構成

```text
.
├── .nojekyll
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── img/
│   │   ├── campus-placeholder.svg
│   │   ├── dorm-placeholder.svg
│   │   ├── hero-placeholder.svg
│   │   └── logo-mark.svg
│   └── js/
│       └── main.js
└── README.md
```

## ローカル確認方法

### 1. Python で簡易サーバーを起動

```bash
python3 -m http.server 8000
```

ブラウザで `http://localhost:8000` を開いて表示確認します。

### 2. VS Code Live Server を使う場合

`index.html` を開き、Live Server で起動して確認します。

## GitHub Pages 公開手順

1. `main` ブランチへ変更を push する
2. GitHub リポジトリの `Settings` を開く
3. 左メニューの `Pages` を選択
4. `Build and deployment` > `Source` で `Deploy from a branch` を選択
5. `Branch` に `main`、フォルダに `/ (root)` を指定して保存
6. 数分待って公開 URL にアクセス

想定公開 URL:

`https://yu112714.github.io/ghcp-school-intro-260422/`

## 補足

- 本ページは非公式の紹介ページです。
- テキスト・画像は公開情報ベースのダミーを含み、後で差し替える前提です。
- Jekyll 処理を避けるため `.nojekyll` を配置しています。
