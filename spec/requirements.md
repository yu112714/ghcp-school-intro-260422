# Requirements — 神山まるごと高専 紹介ページ

## 1. 概要
GitHub Pages で公開する 1 枚構成の日本語 LP（ランディングページ）を、素の HTML/CSS/JS で構築する。テーマは「爽やかな浅瀬」。神山まるごと高専を非公式に紹介する学習目的のサイト。

## 2. ステークホルダー
- **作者 (ユーザー)**: GitHub Copilot 学習者。保守・更新を行う。
- **閲覧者**: 神山まるごと高専に興味のある一般ユーザー（日本語話者）。
- **参照元**: 神山まるごと高専（実在校）。公式ロゴ・公式画像は利用しない。

## 3. スコープ
### In Scope
- 1 ページ縦スクロール LP（5 セクション + ヘッダー + フッター）
- アンカーナビゲーション、レスポンシブ対応（360 / 768 / 1280px）
- 海テーマのビジュアル（波 SVG アニメ、グラデーション）
- GitHub Pages（`main` ブランチ / root）での公開
- README の公開手順整備

### Out of Scope
- Astro / Jekyll 等のビルドツール
- 多言語対応、ブログ、問い合わせフォーム、カスタムドメイン
- 公式ロゴ・公式写真の掲載

## 4. 機能要件 (EARS)

### 4.1 サイト構造
- **REQ-STR-01**: THE SYSTEM SHALL 単一の `index.html` をエントリーポイントとして提供する。
- **REQ-STR-02**: THE SYSTEM SHALL セマンティック HTML（`header` / `nav` / 5 つの `section` / `footer`）で構成する。
- **REQ-STR-03**: THE SYSTEM SHALL 各セクションに一意な `id`（`#hero` / `#about` / `#learning` / `#campus` / `#contact`）を付与する。
- **REQ-STR-04**: WHEN 利用者がグローバルナビのリンクをクリック THE SYSTEM SHALL 対応するセクションへスムーススクロールで遷移する。

### 4.2 コンテンツ
- **REQ-CNT-01**: THE SYSTEM SHALL ヒーローにキャッチコピー、補足、CTA 2 つ（学校概要へ / 公式サイトへ）を表示する。
- **REQ-CNT-02**: THE SYSTEM SHALL 学校概要に所在地（徳島県名西郡神山町）、開校年（2023年4月）、5 年一貫私立高専、デザイン・エンジニアリング学科、全寮制を明記する。
- **REQ-CNT-03**: THE SYSTEM SHALL 学び・カリキュラムを「テクノロジー」「デザイン」「起業家精神」3 枚のカードで提示する。
- **REQ-CNT-04**: THE SYSTEM SHALL キャンパス・立地セクションに OpenStreetMap の iframe 地図を埋め込む（外部トラッキングなし）。
- **REQ-CNT-05**: THE SYSTEM SHALL お問い合わせ・リンク集に公式サイト・公式 SNS への外部リンクを列挙する。
- **REQ-CNT-06**: THE SYSTEM SHALL フッターに「本ページは GitHub Copilot 学習目的の非公式紹介」である旨のディスクレーマー、コピーライト、作者名プレースホルダを配置する。

### 4.3 ビジュアル / インタラクション
- **REQ-VIS-01**: THE SYSTEM SHALL CSS 変数で海テーマのカラーパレット（`--sea-50` 〜 `--sea-900` + アクセントのサンゴ色）を定義する。
- **REQ-VIS-02**: THE SYSTEM SHALL Google Fonts の Noto Sans JP / Zen Kaku Gothic New を利用する。
- **REQ-VIS-03**: THE SYSTEM SHALL ヒーローに SVG の波レイヤーを 3 枚重ね、`@keyframes` で水平アニメさせる。
- **REQ-VIS-04**: THE SYSTEM SHALL セクション境界に波形 SVG ディバイダを配置し、背景色を浅瀬 → 中層 → 深部へグラデ推移させる。
- **REQ-VIS-05**: THE SYSTEM SHALL カード UI にガラス質感（`backdrop-filter: blur`）と水面反射のグラデを適用する。
- **REQ-VIS-06**: WHEN スクロール位置が先頭から離れた THE SYSTEM SHALL ヘッダーの高さと影を縮小・強調する。
- **REQ-VIS-07**: WHILE ビューポート幅が 768px 未満 THE SYSTEM SHALL ナビをハンバーガーメニューに切り替える。
- **REQ-VIS-08**: IF `prefers-reduced-motion: reduce` が有効 THEN THE SYSTEM SHALL 波アニメおよび装飾アニメを停止する。

### 4.4 レスポンシブ / アクセシビリティ
- **REQ-RES-01**: THE SYSTEM SHALL 360 / 768 / 1280px の 3 幅でレイアウト崩れなく表示する。
- **REQ-A11Y-01**: THE SYSTEM SHALL 画像に意味のある `alt` を付与する（装飾目的は空 `alt`）。
- **REQ-A11Y-02**: THE SYSTEM SHALL 見出しレベル（h1 → h2 → h3）を論理順で記述する。
- **REQ-A11Y-03**: THE SYSTEM SHALL Lighthouse Accessibility スコア 90 以上を達成する。
- **REQ-A11Y-04**: THE SYSTEM SHALL キーボードのみで全ナビ・リンク操作が可能である。

### 4.5 公開 / 運用
- **REQ-OPS-01**: THE SYSTEM SHALL リポジトリ直下に `.nojekyll` を配置し Jekyll 処理を回避する。
- **REQ-OPS-02**: THE SYSTEM SHALL 相対パスで静的資源を参照し、`/ghcp-school-intro-260422/` サブパス配信に対応する。
- **REQ-OPS-03**: THE SYSTEM SHALL README に公開 URL、ローカル起動手順、GitHub Pages 設定手順、出典注意を記載する。

## 5. 非機能要件
- **NFR-PERF-01**: 初期表示の JS は最小限にし、外部依存は Google Fonts のみ。
- **NFR-SEC-01**: 外部リンクは `rel="noopener noreferrer"` と `target="_blank"` を付与。
- **NFR-LIC-01**: 公式ロゴ・公式画像は利用しない。プレースホルダ SVG のみ使用。
- **NFR-COMPAT-01**: 最新版の Chrome / Edge / Safari / Firefox で表示崩れなし。

## 6. 前提 / 制約
- GitHub Pages は静的配信のみ。サーバー処理は不可。
- キャッチコピー方向性は「Option A: テクノロジー×デザインで未来を創る」を採用。
- 画像方針は「Option A: 一切使わずプレースホルダで通す」を採用。

## 7. 受け入れ基準（抜粋）
- ローカル（`python3 -m http.server`）で全セクション表示・アンカー遷移・ハンバーガー動作。
- DevTools 3 幅でレイアウト崩れなし。
- Lighthouse Accessibility 90+。
- `prefers-reduced-motion: reduce` で波停止。
- W3C HTML Validator エラー 0、ブラウザコンソールエラー 0。
