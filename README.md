# ghcp-school-intro-260422

神山まるごと高専を非公式に紹介する、学習目的の1ページLPです。
素のHTML/CSS/JSのみで構成し、GitHub Pagesで公開します。

## 公開URL

https://yu112714.github.io/ghcp-school-intro-260422/

## ローカル起動手順

1. リポジトリルートで以下を実行

```bash
python3 -m http.server 8080
```

2. ブラウザで以下を開く

```text
http://localhost:8080/
```

## GitHub Pages 設定手順

1. GitHub リポジトリの `Settings` を開く
2. `Pages` を選択
3. `Source` を `Deploy from a branch` に設定
4. Branch を `main`、Folder を `/ (root)` に設定
5. 保存後、公開URLで反映を確認

## ファイル構成

- `index.html`: LP本体（5セクション構成）
- `assets/css/style.css`: 海テーマのスタイル、レスポンシブ、アニメーション
- `assets/js/main.js`: ヘッダー縮小、ハンバーガー、スムーススクロール、reduced-motion対応
- `assets/img/placeholder/`: 波・アイコン・キャンパスのプレースホルダSVG
- `.nojekyll`: GitHub Pages で Jekyll 処理を無効化

## 出典・注意

- 本ページは GitHub Copilot 学習目的の非公式コンテンツです。
- 神山まるごと高専の公式情報は以下を参照してください。
	- https://kamiyama.ac.jp/
- 公式ロゴ・公式写真は利用していません。