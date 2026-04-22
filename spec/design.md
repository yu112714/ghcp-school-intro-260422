# Design — 神山まるごと高専 紹介ページ

## 1. アーキテクチャ概要
素の HTML/CSS/JS による静的サイト。ビルド工程なし。GitHub Pages（`main` / `/ (root)`）から配信。

```
ブラウザ ──HTTPS──► GitHub Pages (main branch root)
                     ├── index.html        (構造・コンテンツ)
                     ├── assets/css/       (スタイル)
                     ├── assets/js/        (インタラクション)
                     ├── assets/img/       (プレースホルダ SVG)
                     └── .nojekyll         (Jekyll 抑止)
```

### 1.1 ディレクトリ構成
```
/
├── index.html
├── .nojekyll
├── README.md
├── spec/
│   ├── requirements.md
│   ├── design.md
│   └── tasks.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/placeholder/
        ├── wave-front.svg
        ├── wave-mid.svg
        ├── wave-back.svg
        ├── icon-tech.svg
        ├── icon-design.svg
        ├── icon-entre.svg
        └── campus.svg
```

## 2. ページ構造（HTML）
```
<body>
  <header>         ← スクロール縮小対応、ハンバーガー制御
    <nav>          ← アンカーリンク 5 つ
  <main>
    <section id="hero">      ← 波 SVG × 3 + キャッチ + CTA
    <section id="about">     ← 学校概要（メタ情報リスト）
    <section id="learning">  ← 3 カード（テクノロジー/デザイン/起業家精神）
    <section id="campus">    ← 紹介文 + OSM iframe
    <section id="contact">   ← リンク集 + ディスクレーマー
  <footer>         ← 著作権、非公式注記
```

## 3. ビジュアルデザイン

### 3.1 カラーパレット（CSS 変数）
| 変数 | 用途 | 例 |
| --- | --- | --- |
| `--sea-50` | 最浅瀬・背景 | `#f0fbff` |
| `--sea-100` | ヒーロー上部 | `#d6f1ff` |
| `--sea-300` | 中層 | `#7fcdee` |
| `--sea-500` | メインアクション | `#2ea3cc` |
| `--sea-700` | 深部背景 | `#15628a` |
| `--sea-900` | フッター | `#0a324a` |
| `--coral` | アクセント CTA | `#ff8a6b` |
| `--sand` | カード背景補助 | `#fff6e6` |
| `--ink` | 本文 | `#0f2a3a` |

### 3.2 タイポグラフィ
- 見出し: Zen Kaku Gothic New 700
- 本文: Noto Sans JP 400 / 500
- ベース 16px、見出しは clamp で流体化

### 3.3 波アニメーション
3 枚の SVG を `position: absolute` で重ね、`translateX` を `@keyframes wave` で -25% ⇄ 0% にループ。各レイヤーで `animation-duration` と `opacity` を変え奥行き演出。

```css
@media (prefers-reduced-motion: reduce) {
  .wave { animation: none !important; }
}
```

### 3.4 グラデーション推移
| セクション | 背景 |
| --- | --- |
| hero | `linear-gradient(180deg, var(--sea-50), var(--sea-200))` |
| about | `var(--sea-50)` |
| learning | `linear-gradient(180deg, var(--sea-100), var(--sea-300))` |
| campus | `linear-gradient(180deg, var(--sea-300), var(--sea-500))` |
| contact | `var(--sea-700)` |
| footer | `var(--sea-900)` |

セクション間は波形 SVG ディバイダで接続。

## 4. インタラクション（JS）

### 4.1 モジュール構成（`main.js`）
- `initHeaderShrink()`: `scroll` で `header.scrolled` を付け外し（閾値 24px、`requestAnimationFrame` で間引き）
- `initMenuToggle()`: ハンバーガー `aria-expanded` トグル、フォーカストラップは最小限（ESC で閉じる）
- `initSmoothScroll()`: `a[href^="#"]` に対し `scrollIntoView({behavior: 'smooth'})`。reduced-motion 時は `'auto'`。
- `initReducedMotion()`: `matchMedia('(prefers-reduced-motion: reduce)')` を監視し、`document.documentElement` に `data-motion="reduce"` を付与。

## 5. データ・コンテンツ仕様

### 5.1 ヒーロー
- H1: 「テクノロジー×デザインで、未来を創る15歳からの高専。」
- sub: 「神山の自然と共に、5 年間の学びで新しい価値を育てる。」
- CTA: `#about`（1 次）、公式サイト（2 次 / 外部）

### 5.2 学校概要（定義リスト）
- 所在地: 徳島県名西郡神山町
- 開校: 2023 年 4 月
- 形態: 5 年一貫 私立高等専門学校
- 学科: デザイン・エンジニアリング学科
- 生活: 全寮制

### 5.3 3 本柱カード
- テクノロジー / デザイン / 起業家精神 それぞれ 60〜90 字の説明

### 5.4 キャンパス地図
```
<iframe
  src="https://www.openstreetmap.org/export/embed.html?bbox=...&layer=mapnik&marker=..."
  loading="lazy"
  title="神山まるごと高専 所在地マップ"></iframe>
```
- `loading="lazy"`、`referrerpolicy="no-referrer"`

### 5.5 リンク集
- 公式サイト、公式 X、公式 Instagram（予定） 等
- すべて `target="_blank" rel="noopener noreferrer"`

## 6. アクセシビリティ設計
- `<nav>` に `aria-label="グローバル"`
- ハンバーガーボタンは `aria-controls` / `aria-expanded`
- フォーカスリング: `:focus-visible` でサンゴ色 2px
- 見出し階層: h1 (hero) → h2 (各 section) → h3 (カード)
- カラーコントラスト AA 以上（ダーク背景では `--sea-50` 相当の明色文字）

## 7. エラー / フォールバック
| 事象 | 対応 |
| --- | --- |
| Google Fonts 失敗 | `font-family` の system-ui フォールバックで読みやすさ維持 |
| iframe ブロック | 代替テキスト + 公式サイトへのリンクを同ブロック内に表示 |
| JS 無効 | ヘッダー・ナビは CSS のみで最低限利用可能（`:target` ベースの簡易トグル） |
| 画像読み込み失敗 | `alt` で内容を伝達、レイアウトは CSS で維持 |

## 8. テスト戦略
- 手動: 3 ブレークポイントでの目視確認、キーボード操作、スクリーンリーダー簡易確認
- 自動: Lighthouse（Accessibility 90+、Best Practices 90+）、W3C HTML Validator
- Reduced Motion: DevTools Rendering から Emulate CSS media `reduce` をオン

## 9. デプロイ
1. `main` ブランチへマージ
2. Settings → Pages → Source: `Deploy from a branch` / `main` / `/ (root)`
3. 数分後 `https://<user>.github.io/ghcp-school-intro-260422/` を確認

## 10. Decision Record（抜粋）
- **Decision**: 素の HTML/CSS/JS を採用 | **Rationale**: 学習目的・最小構成 | **Impact**: ビルド不要で保守容易 | **Review**: 機能追加時
- **Decision**: ルート配備（`/docs` 不使用）| **Rationale**: 相対パスがそのまま `/ghcp-school-intro-260422/` サブパスで動く | **Impact**: 初学者に単純
- **Decision**: OpenStreetMap iframe | **Rationale**: API キー不要・トラッキング最小 | **Impact**: Google Maps 機能は使えない
- **Decision**: 公式画像不使用（Option A）| **Rationale**: 著作権安全 | **Impact**: 画風はプレースホルダ依存
