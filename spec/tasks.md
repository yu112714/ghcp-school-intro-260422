# Tasks — 神山まるごと高専 紹介ページ

進捗チェック: `[ ]` 未着手 / `[~]` 着手中 / `[x]` 完了

## フェーズ1: サイト骨組み
- [x] **T-01** `index.html` を新規作成
  - `<head>`: 日本語 meta（charset, viewport, description）、OGP、favicon link、Google Fonts、CSS/JS 参照
  - `<body>`: `header`（nav + ハンバーガーボタン）/ `main`（5 section）/ `footer`
  - 各セクションに `id`（`hero`/`about`/`learning`/`campus`/`contact`）
  - 対応要件: REQ-STR-01〜04, REQ-CNT-01〜06
- [x] **T-02** `assets/css/style.css` を新規作成
  - CSS 変数（`--sea-50`〜`--sea-900`、`--coral`、`--sand`、`--ink`）
  - ベースタイポ / ボタン / カード / セクション見出し
  - 3 ブレークポイント（〜480 / 〜768 / 〜1280）
  - 対応要件: REQ-VIS-01/02, REQ-RES-01
- [x] **T-03** `assets/js/main.js` を新規作成
  - `initHeaderShrink` / `initMenuToggle` / `initSmoothScroll` / `initReducedMotion`
  - 対応要件: REQ-STR-04, REQ-VIS-06/07/08

## フェーズ2: 海テーマのビジュアル（T-01 と並行可）
- [x] **T-04** 波 SVG レイヤー 3 枚を `assets/img/placeholder/` に作成し、ヒーローに配置・`@keyframes wave` でアニメ
  - 対応要件: REQ-VIS-03, REQ-VIS-08
- [x] **T-05** セクション境界に波形 SVG ディバイダを配置、背景グラデを浅瀬 → 深部へ推移
  - 対応要件: REQ-VIS-04
- [x] **T-06** カード UI にガラス質感（`backdrop-filter: blur`）と水面反射グラデ
  - 対応要件: REQ-VIS-05
- [x] **T-07** ダミー SVG アイコン（`icon-tech` / `icon-design` / `icon-entre` / `campus`）を作成
  - 対応要件: REQ-CNT-03

## フェーズ3: コンテンツ（T-01 完了後、各セクション並行可）
- [x] **T-08** ヒーロー本文・CTA 2 つ
  - 対応要件: REQ-CNT-01
- [x] **T-09** 学校概要（定義リスト）
  - 対応要件: REQ-CNT-02
- [x] **T-10** 学び・カリキュラム 3 カード
  - 対応要件: REQ-CNT-03
- [x] **T-11** キャンパス・立地 + OpenStreetMap iframe（`loading="lazy"`, `referrerpolicy="no-referrer"`, `title` 必須）
  - 対応要件: REQ-CNT-04
- [x] **T-12** お問い合わせ・リンク集（外部リンクは `rel="noopener noreferrer"` `target="_blank"`）+ ディスクレーマー
  - 対応要件: REQ-CNT-05, NFR-SEC-01
- [x] **T-13** フッター（非公式注記、コピーライト、作者名プレースホルダ）
  - 対応要件: REQ-CNT-06

## フェーズ4: 公開と仕上げ
- [x] **T-14** リポジトリ直下に `.nojekyll`（空ファイル）を作成
  - 対応要件: REQ-OPS-01
- [x] **T-15** `README.md` を更新（概要、公開 URL、`python3 -m http.server` 手順、出典注意）
  - 対応要件: REQ-OPS-03
- [x] **T-16** README に GitHub Pages 設定手順（Source: `Deploy from a branch` / `main` / `/ (root)`）を追記
  - 対応要件: REQ-OPS-03

## フェーズ5: 検証
- [ ] **V-01** ローカル `python3 -m http.server 8080` で全セクション表示・アンカー遷移・ハンバーガー動作確認
- [ ] **V-02** DevTools レスポンシブで 360 / 768 / 1280px 確認
- [ ] **V-03** Lighthouse 取得（Accessibility 90+）
- [ ] **V-04** DevTools Rendering で `prefers-reduced-motion: reduce` をオンにし、波アニメ停止を確認
- [ ] **V-05** W3C HTML Validator / ブラウザコンソールエラー 0 を確認
- [ ] **V-06** GitHub Pages 公開後、本番 URL で CSS/JS/画像の 200、外部リンクの到達性確認

## 依存関係
- T-01 → T-08〜T-13（HTML 骨組み後にコンテンツ注入）
- T-02 → T-04〜T-06（CSS 基盤後に装飾）
- T-14 → V-06（Pages 公開前に必須）
- V-01〜V-05 → V-06（ローカル検証後に公開）

## 完了条件
すべての T-xx と V-xx が `[x]`、かつ Decisions / Further Considerations の選択肢（キャッチコピー A、画像 A）が反映済み。
