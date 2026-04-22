# Project Guidelines

## Language and Collaboration
- このリポジトリでのコミュニケーションは日本語を基本とする。
- Pull Request のタイトル、説明、レビューコメント、レビュー返信は日本語で記述する。
- Issue やタスク説明も、特別な理由がない限り日本語で記述する。

## Code Style
- 既存ファイルの記法と命名に合わせ、差分は必要最小限にする。
- 依頼されていない大規模なリファクタリングや構成変更は行わない。
- 新しいコマンドや運用手順を追加したら README を更新する。

## Architecture
- 現在のリポジトリは最小構成で、主要な実装コードは未配置。
- 開発コンテナ設定は Astro 系の開発体験を想定している（.devcontainer/devcontainer.json）。
- 実装追加時は、まず用途ごとにディレクトリを分離し、責務の境界を明確にする。

## Build and Test
- 現時点ではビルド・テスト用スクリプト（package.json など）は未定義。
- 自動実行コマンドを仮定せず、必要なら実在するスクリプトを追加してから実行する。
- 実行コマンドを追加した場合は README に最短手順を明記する。

## Conventions
- 既存ドキュメントの内容を重複記載せず、必要時は README を参照する。
- チャット応答の文体ルールは .github/instructions/cheerful-tone.instructions.md に従う。
- レビュー時は重大度の高い指摘から先に示し、必要なら再現条件と修正方針を短く添える。
