# Animecca

Animeccaは、アニメに登場する場所を「作品名・話数・タイムコード・現地情報」と一緒に登録し、探せる聖地巡礼アプリです。

## 現在できること

- 聖地の一覧表示
- 作品名・聖地名による検索
- 聖地の登録、詳細取得、編集、削除（Rails API）
- 話数、タイムコード、住所、緯度・経度、説明、画像URLの保存
- Railsモデルによる入力チェック
- PC・スマートフォン対応のトップ画面
- GitHub ActionsによるフロントとAPIの自動チェック

認証、画像アップロード、Google Maps、お気に入り、コメントは今後追加します。

## 使用技術

| 役割 | 技術 |
| --- | --- |
| フロントエンド | Next.js 16 / React 19 / TypeScript / Tailwind CSS |
| API | Ruby on Rails 7.1（APIモード） |
| データベース | SQLite |
| 開発環境 | Docker Compose |

```mermaid
flowchart LR
  Browser["ブラウザ :3000"] --> Web["Next.js"]
  Web -->|JSON API| Api["Rails :3001"]
  Api --> Db[(SQLite)]
```

## Dockerで起動する

必要なものはDocker Desktopだけです。リポジトリのルートで実行します。

```bash
docker compose build
docker compose up
```

初回のデータベース作成とマイグレーションは、APIコンテナの起動時に自動実行されます。サンプルデータを入れる場合は、別のターミナルで次を実行します。

```bash
docker compose exec api ./bin/rails db:seed
```

- 画面: http://localhost:3000
- API: http://localhost:3001/meccas
- ヘルスチェック: http://localhost:3001/up

終了するときは `Ctrl + C` を押してから、次を実行します。

```bash
docker compose down
```

## 主なAPI

| メソッド | パス | 内容 |
| --- | --- | --- |
| GET | `/meccas` | 一覧取得 |
| GET | `/meccas?q=作品名` | 作品名・聖地名で検索 |
| GET | `/meccas?prefecture=沖縄県` | 都道府県で絞り込み |
| GET | `/meccas/:id` | 詳細取得 |
| POST | `/meccas` | 新規登録 |
| PATCH / PUT | `/meccas/:id` | 編集 |
| DELETE | `/meccas/:id` | 削除 |

詳しいJSON形式は [API設計書](animecca_documents/api設計/animecca_API.md) を参照してください。

## 自動チェック

```bash
cd animecca_web
npm ci
npm run lint
npm run typecheck
npm run build
```

```bash
cd animecca_api
bundle install
./bin/rails db:test:prepare
./bin/rails test
```

## ディレクトリ

```text
Animacca/
├── animecca_web/        # Next.js
├── animecca_api/        # Rails API
├── animecca_documents/  # 要件・API・環境設計
├── .github/workflows/   # 自動チェック
└── docker-compose.yml
```

## 次の実装順

1. Google Mapsで登録地点と一覧を表示
2. Active Storageで現地写真をアップロード
3. ユーザー登録・ログインと投稿者権限
4. 行きたい聖地（お気に入り）
5. コメント
6. Anict APIによる作品候補の検索
7. 本番デプロイ、HTTPS、自動デプロイ
