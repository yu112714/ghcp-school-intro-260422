# Plan: 神山まるごと高専 紹介ページ (GitHub Pages)

1枚の縦スクロール LP を素の HTML/CSS/JS で作り、`main` ブランチのルート直下から GitHub Pages のブランチ配備で公開する。テーマは「爽やかな浅瀬」で水色グラデ・波アニメ・軽やかなタイポを採用し、5セクション構成（ヒーロー / 学校概要 / 学び・カリキュラム / キャンパス・立地 / お問い合わせ・リンク集）をアンカーナビで繋ぐ。

## Steps

### フェーズ1: サイト骨組み
1. リポジトリ直下に `index.html` を新規作成。`<head>` に日本語 meta、OGP、favicon link、CSS/JS 参照を記述。セマンティック HTML（`header` / `nav` / 5つの `section` / `footer`）で構築し、各セクションに `id` を付けてアンカー遷移に対応。
2. `assets/css/style.css` を作成。CSS 変数で海テーマのカラーパレット（`--sea-50` 〜 `--sea-900`、アクセントにサンゴ色）を定義し、ベーススタイル・タイポ（Noto Sans JP / Zen Kaku Gothic New を Google Fonts から）・レスポンシブブレークポイント・共通コンポーネント（カード、ボタン、セクション見出し）を整える。
3. `assets/js/main.js` を作成。ヘッダーのスクロール時縮小、モバイル用ハンバーガートグル、スムーススクロール補助、`prefers-reduced-motion` を尊重したアニメ制御を実装。

### フェーズ2: 海テーマのビジュアル（*フェーズ1と並行可*）
4. ヒーロー背景に SVG の波レイヤーを3枚重ね、`@keyframes` で左右にゆっくり流す。`prefers-reduced-motion: reduce` の場合は停止。
5. セクション区切りに波形の SVG ディバイダを配置し、背景色を浅瀬 → 中層 → 深部へグラデ推移させて没入感を演出。
6. カード UI に薄い水面の反射グラデとガラス質感（`backdrop-filter: blur`）を適用し、軽やかさを維持。
7. `assets/img/placeholder/` にダミー SVG（海・校舎・学びのアイコン）を置き、あとから差し替え可能にする。

### フェーズ3: コンテンツ（*フェーズ1完了後、各セクション並行可*）
8. **ヒーロー**: キャッチコピー（例「テクノロジー×デザインで、未来を創る15歳からの高専。」）、補足1行、CTA 2つ（学校概要へ / 公式サイトへ）。
9. **学校概要**: 神山まるごと高専の公開情報（所在地: 徳島県名西郡神山町、設立: 2023年4月開校、5年一貫の私立高専、学科: デザイン・エンジニアリング学科、全寮制）を自作紹介文でまとめる。
10. **学び・カリキュラム**: 「テクノロジー」「デザイン」「起業家精神」の3本柱をカード3枚で紹介。
11. **キャンパス・立地**: 神山町の自然環境・全寮制・地域との共創を紹介。OpenStreetMap の iframe で地図埋め込み（外部トラッキングなし）。
12. **お問い合わせ・リンク集**: 公式サイト・公式SNS へのリンクを列挙。本サイトは非公式の学習用である旨のディスクレーマーを明記。
13. フッターに「本ページは GitHub Copilot 学習目的の非公式紹介です」と出典注記、コピーライト、作者名プレースホルダ。

### フェーズ4: 公開と仕上げ
14. リポジトリ直下に `.nojekyll` を追加（Jekyll 処理を回避）。
15. `README.md` を更新し、サイト概要・公開URL・ローカル確認手順（`python3 -m http.server` 等）・ライセンス/出典注意書きを追記。
16. GitHub の Settings → Pages で Source を `Deploy from a branch` / `main` / `/ (root)` に設定する手順を README にも明記（設定自体はユーザー操作）。

## Relevant files
- `index.html` — 新規。5セクション構成、アンカーナビ、OGP/meta。
- `assets/css/style.css` — 新規。CSS 変数パレット、波アニメ `@keyframes wave`、セクション別背景、レスポンシブ。
- `assets/js/main.js` — 新規。ヘッダー挙動、ハンバーガー、reduced-motion 対応。
- `assets/img/placeholder/*.svg` — 新規。ダミー画像・波SVG・アイコン。
- `.nojekyll` — 新規・空ファイル。
- `README.md` — 既存更新。公開URL、ローカル起動、出典注意を追記。

## Verification
1. ローカルで `python3 -m http.server 8080` を実行し、`http://localhost:8080/` で全セクション表示・アンカー遷移・ハンバーガーを確認。
2. DevTools のレスポンシブモードで 360 / 768 / 1280px の3幅でレイアウト崩れがないか確認。
3. Lighthouse（DevTools）で Performance / Accessibility / Best Practices / SEO を取得。Accessibility 90+ を目安。
4. `prefers-reduced-motion: reduce` を DevTools の Rendering から有効化し、波アニメが停止することを確認。
5. GitHub Pages 公開後、`https://<user>.github.io/ghcp-school-intro-260422/` でトップ表示・CSS/JS 読み込み・画像パス・外部リンクの 200 応答を確認。
6. HTML は W3C Validator、CSS はブラウザ DevTools のコンソールでエラー0を確認。

## Decisions
- **素のHTML/CSS/JS + ブランチ配備**: 学習用途・最小構成を優先。Astro 等のビルドは導入しない。
- **プロジェクトサイト / ルート配備**: `docs/` ではなくリポジトリ直下に配置。相対パス運用で `/ghcp-school-intro-260422/` サブパスに自然対応。
- **日本語のみ・1ページ構成**: スコープを絞り、アンカーナビで5セクションを回遊。
- **非公式ディスクレーマー必須**: 実在校のため、公式ロゴ・公式画像は使わず自作文 + フリー/プレースホルダ画像で構成し、フッターに学習目的の旨を明記。
- **地図は OpenStreetMap iframe**: API キー不要・トラッキング最小。
- **除外**: Astro/Jekyll 等のビルド、多言語対応、ブログ/ニュース、問い合わせフォーム（GitHub Pages は静的のみのため外部サービス連携は対象外）、カスタムドメイン。

## Further Considerations
1. 公式ロゴ・公式写真の利用可否は確認が必要。Option A: 一切使わずプレースホルダで通す（推奨・著作権安全）／ Option B: 公式サイトへのリンクと共に引用の範囲で画像を使う（要許諾確認）／ Option C: あとでユーザーが差し替え用の画像フォルダを用意する。
2. キャッチコピーの方向性。Option A: 「テクノロジー×デザインで未来を創る」系の王道（推奨）／ Option B: 「海のように広がる学び」のようにテーマに寄せた比喩型／ Option C: 短い英語キャッチ + 日本語サブ。
