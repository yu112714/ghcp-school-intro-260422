# Plan: 神山まるごと高専 紹介ページ (GitHub Pages)

## TL;DR
静的HTML + CSS のみで「神山まるごと高専」紹介サイトを構築し、GitHub Pages (main ブランチ / `/` ルート) で公開する。デザインはアースカラー(ベージュ/オフホワイト/深緑) × 柔らかい角丸・余白多めの1ページ構成。モバイルファーストのレスポンシブ対応。コンテンツは公開情報ベースのダミーテキスト(後で差し替え前提)。

## ユーザー確定事項
- 技術スタック: 静的 HTML + CSS (JSはメニュー開閉など最小限)
- セクション: ヒーロー / 教育の特色 / カリキュラム・5年間の流れ / キャンパスライフ・寮生活 / アクセス・お問い合わせ
- デザイン: アースカラー (ベージュ #F5F1EA、オフホワイト #FBFAF7、深緑 #2F4A3A、アクセント #C97B4A 想定)
- 素材: ダミーテキスト + プレースホルダ画像 (SVG or CSS グラデ) で後差し替え前提
- 言語: 日本語のみ / モバイル対応必須

## ファイル構成
- `index.html` — 1ページ構成のマークアップ (header / main / footer、各セクション)
- `assets/css/style.css` — デザイントークン(CSS変数)、ベース、レイアウト、コンポーネント、レスポンシブ
- `assets/js/main.js` — ハンバーガーメニュー開閉、スムーススクロール (最小限)
- `assets/img/` — プレースホルダ画像 (SVG)。ロゴ・ヒーロー・セクション装飾
- `README.md` — サイト概要 / ローカル確認方法 / GitHub Pages 公開手順を追記
- `.nojekyll` — Jekyll 処理を無効化 (不要ファイルビルドの回避)

## ステップ

### フェーズ 1: 基盤セットアップ
1. `.nojekyll` を作成し、Jekyll 処理を無効化
2. `assets/` ディレクトリ構造 (`css/`, `js/`, `img/`) を作成
3. `assets/css/style.css` に CSS カスタムプロパティでデザイントークン定義 (カラー、フォント、余白、角丸、影、ブレイクポイント)

### フェーズ 2: マークアップ (index.html)
4. `<head>`: 文字コード、viewport、description、OGP、favicon、Google Fonts (Noto Sans JP / Zen Maru Gothic 等 丸みのある和文フォント) 読み込み
5. ヘッダー: ロゴ + ナビ (教育の特色 / カリキュラム / キャンパスライフ / アクセス) + モバイル用ハンバーガー
6. ヒーロー: キャッチコピー「テクノロジーとデザインで、人間の未来を変える」 + サブコピー + CTA + 装飾 SVG (山/葉のモチーフ)
7. 教育の特色: 3カード (テクノロジー × デザイン × 起業家精神) + アイコン
8. カリキュラム / 5年間の流れ: タイムライン (1年〜5年) — 縦並び、左に年次、右に概要
9. キャンパスライフ / 寮生活: 2カラム (テキスト + 画像プレースホルダ) を交互配置
10. アクセス・お問い合わせ: 住所・地図埋め込み枠 (iframe プレースホルダ) + 問合せ情報
11. フッター: コピーライト、SNSリンクプレースホルダ、「本ページは非公式の紹介ページです」注記

### フェーズ 3: スタイリング (style.css)
12. リセット + ベース (body フォント、行間、color)
13. タイポグラフィ: 見出しに Zen Maru Gothic、本文は Noto Sans JP。柔らかい印象のため line-height 広め、letter-spacing 0.05em
14. レイアウト: `max-width: 1080px` のコンテナ、セクション間余白は `clamp(64px, 10vw, 120px)`
15. コンポーネント: ボタン(角丸フル)、カード(角丸 20px, うっすら shadow)、タイムライン、ナビ
16. 装飾: SVG の有機的な形(曲線の波)をセクション区切りに使用
17. レスポンシブ: ブレイクポイント 768px / 480px。ハンバーガー切替、グリッド→1カラム

### フェーズ 4: インタラクション (main.js)
18. ハンバーガーメニュー トグル (`aria-expanded` 管理)
19. アンカーリンクのスムーススクロール
20. IntersectionObserver で セクションフェードイン (軽め、`prefers-reduced-motion` 尊重)

### フェーズ 5: 公開準備
21. `README.md` にプロジェクト概要・ローカル確認 (`python -m http.server` or VS Code Live Server)・Pages 公開手順 (Settings → Pages → Source: main / root) を記載
22. 画像 alt、`aria-*`、コントラスト比 (WCAG AA) のアクセシビリティチェック
23. メタ情報 (OGP画像プレースホルダ) 最終確認

## 関連ファイル
- `index.html` — 全セクションのマークアップ。セマンティック(`<header>/<main>/<section>/<footer>`)
- `assets/css/style.css` — デザイントークンと全スタイル
- `assets/js/main.js` — メニュートグル等
- `README.md` — 公開手順 (GitHub Pages の Settings 設定含む)
- `.nojekyll` — 空ファイル

## 検証
1. ローカルで `python3 -m http.server 8000` を起動し、主要ブラウザ(Chrome/Safari)で表示確認
2. Chrome DevTools のデバイスモードで 375px / 768px / 1280px を確認
3. Lighthouse で Performance / Accessibility / Best Practices / SEO を計測 (目標 90+)
4. キーボードのみでナビ操作 (Tab移動、Enterでメニュー開閉) が可能か
5. `main` ブランチへ push 後、Settings > Pages で公開設定し、発行URLで実機確認

## スコープ
**含む**: 1ページ構成・日本語・レスポンシブ・ダミーコンテンツ・アクセシビリティ基本対応
**含まない**: CMS連携、多言語、問い合わせフォームのバックエンド、アニメーションライブラリ導入、Jekyll/フレームワーク利用

## さらなる検討事項
1. リポジトリ名が `ghcp-school-intro-260422` のため、公開URLは `https://yu112714.github.io/ghcp-school-intro-260422/` になる想定。カスタムドメインは不要という理解で進めてよいか
2. フォント: Google Fonts (Noto Sans JP + Zen Maru Gothic) で問題ないか (ライセンス OFL)
3. 問い合わせ先・住所は公開情報(徳島県名西郡神山町)をダミーとして入れるが、公式サイトへのリンクも併記でよいか
