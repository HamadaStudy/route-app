@AGENTS.md

# プロジェクトルール

## 開発ワークフロー

### ブランチ戦略
- GitHub issueに対応する作業は必ずissue専用ブランチで行う
- ブランチ名: `issue/<番号>-<短い説明>` (例: `issue/1-project-setup`)
- mainブランチに直接コミットしない

### PR作成ルール
- issueの全タスクが完了したらPRを作成する
- PRタイトル: `[#<issue番号>] <issueタイトル>`
- PRボディにはissueのclose (`Closes #<番号>`) を含める
- PRはmainブランチへのマージを対象とする

### コミットルール
- コミットメッセージは **日本語 + gitmoji** を使う
- 例: `✨ 地図表示コンポーネントを追加`、`🐛 ジオコーディングのエラー処理を修正`

## パッケージ管理
- Node.jsバージョン管理: asdf (v0.18+)
- パッケージマネージャー: pnpm
- `npm install` や `yarn` は使わない

## CI/CD
- GitHub Actionsによる自動チェックを導入
- PRごとに型チェック・lintが実行される
