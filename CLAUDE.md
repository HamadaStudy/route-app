@AGENTS.md

# プロジェクトルール

## 開発ワークフロー

### ブランチ戦略
- GitHub issueに対応する作業は必ずissue専用ブランチで行う
- ブランチ名: `issue/<番号>-<短い説明>` (例: `issue/1-project-setup`)
- mainブランチに直接コミットしない

### issue着手時のルール
- issueに取り掛かる際は、チャット上でissueのタスクをチェックボックス形式で表示する
- 各タスクの完了時にチェックを更新しながら進捗を可視化する

### PR作成ルール
- issueの全タスクが完了したらPRを作成する
- PRタイトル: `[#<issue番号>] <issueタイトル>`
- PRボディにはissueのclose (`Closes #<番号>`) を含める
- PRはmainブランチへのマージを対象とする
- PR作成前に、チャット上でPRタイトル・ボディをMarkdown形式でプレビュー表示してから作成する
- PR作成は `mcp__github__create_pull_request` を使う
- MCP toolが認証エラー（`Incompatible auth server` 等）で失敗した場合は、`curl` + `.env` の `GITHUB_PAT` によるGitHub REST APIでフォールバックする（`gh` CLIはこの環境に未インストール）

### コミットルール
- コミットメッセージは **日本語 + gitmoji** を使う
- 例: `✨ 地図表示コンポーネントを追加`、`🐛 ジオコーディングのエラー処理を修正`
- **1コミット1変更単位**を徹底する（実装・テスト・設定変更はそれぞれ別コミット）

## 環境変数

- `.env` と `.env.local` は**絶対に読まない・内容を参照しない**
- 環境変数の構成を確認する場合は `.env.example` / `.env.local.example` を読む
- 新しい環境変数が必要になったらテンプレートファイルに追記する

## パッケージ管理
- Node.jsバージョン管理: asdf (v0.18+)
- パッケージマネージャー: pnpm
- `npm install` や `yarn` は使わない

## テスト

- 実装と同時にテストを作成する
- テストファイルは実装ファイルと同じディレクトリの `__tests__/` に置く（例: `lib/__tests__/loadGoogleMaps.test.ts`）
- テストフレームワーク: Vitest + jsdom
- コミット前に `pnpm test` でパスを確認する

## CI/CD
- GitHub Actionsによる自動チェックを導入
- PRごとに型チェック・lintが実行される
