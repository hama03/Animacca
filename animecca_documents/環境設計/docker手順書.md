# Docker手順書

## 構成

現在は次の2コンテナです。

- `web`: Next.js（ポート3000）
- `api`: Rails API（ポート3001）

データベースはRails APIコンテナ内のSQLiteです。`animecca_api_storage` ボリュームへ保存するため、通常のコンテナ再作成ではデータが残ります。

## 初回起動

プロジェクトのルートで実行します。

```bash
docker compose build
docker compose up
```

API起動時に `db:prepare` が実行され、必要なデータベースとテーブルが作られます。

## サンプルデータ

起動中に別のターミナルで実行します。

```bash
docker compose exec api ./bin/rails db:seed
```

## よく使うコマンド

```bash
# 起動
docker compose up

# バックグラウンド起動
docker compose up -d

# ログ確認
docker compose logs -f

# Railsテスト
docker compose exec api ./bin/rails test

# Next.jsの静的解析
docker compose exec web npm run lint

# 終了
docker compose down
```

データベースを含むボリュームまで消す `docker compose down -v` は、ローカルデータが不要な場合だけ使用してください。

## PostgreSQLを削除した理由

以前のComposeにはPostgreSQLコンテナがありましたが、Railsの `Gemfile` と `database.yml` はSQLiteを使っていたため、Railsから接続されていませんでした。初期学習では構成を単純にするためSQLiteへ統一しています。

本番運用で複数コンテナや大きな同時アクセスが必要になった段階で、PostgreSQLへ移行します。
