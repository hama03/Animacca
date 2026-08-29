# animecca_api

AnimeccaのRuby on Rails APIです。開発・テスト・現在の本番設定はSQLiteを使用します。

## 開発

```bash
bundle install
./bin/rails db:prepare
./bin/rails db:seed
./bin/rails server -p 3001
```

## テスト

```bash
./bin/rails db:test:prepare
./bin/rails test
```

## CORS

既定では `http://localhost:3000` を許可します。複数指定する場合はカンマで区切ります。

```bash
CORS_ORIGINS=http://localhost:3000,https://example.com
```

## 主な実装

- `app/models/mecca.rb`: 入力チェック、検索、タイムコード表示
- `app/controllers/meccas_controller.rb`: CRUD API
- `db/migrate/`: テーブル定義
- `test/`: モデル・APIテスト
