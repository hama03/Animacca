# Animecca API設計

ベースURL（開発環境）: `http://localhost:3001`

## 共通形式

聖地情報は次の形式で返します。

```json
{
  "id": 1,
  "anime_title": "ゆるキャン△",
  "episode": 1,
  "scene_minutes": 8,
  "scene_seconds": 42,
  "scene_time": "08:42",
  "name": "本栖湖 浩庵キャンプ場",
  "description": "湖越しに富士山を望める場所です。",
  "address": "山梨県南巨摩郡身延町中ノ倉2926",
  "prefecture": "山梨県",
  "latitude": "35.4599160",
  "longitude": "138.5744180",
  "image_url": null,
  "created_at": "2026-08-29T00:00:00.000Z",
  "updated_at": "2026-08-29T00:00:00.000Z"
}
```

## GET `/meccas`

聖地を新しい順に取得します。

### クエリ

- `q`: 作品名または聖地名の部分一致
- `prefecture`: 都道府県名の完全一致

```json
{
  "meccas": []
}
```

## GET `/meccas/:id`

1件の聖地を取得します。存在しない場合は `404 Not Found` です。

```json
{
  "mecca": {}
}
```

## POST `/meccas`

聖地を登録します。

```json
{
  "mecca": {
    "anime_title": "ゆるキャン△",
    "episode": 1,
    "scene_minutes": 8,
    "scene_seconds": 42,
    "name": "本栖湖 浩庵キャンプ場",
    "description": "湖越しに富士山を望める場所です。",
    "address": "山梨県南巨摩郡身延町中ノ倉2926",
    "prefecture": "山梨県",
    "latitude": 35.459916,
    "longitude": 138.574418,
    "image_url": "https://example.com/photo.jpg"
  }
}
```

成功時は `201 Created`、入力エラー時は `422 Unprocessable Entity` を返します。

```json
{
  "errors": ["Anime title can't be blank"]
}
```

## PATCH / PUT `/meccas/:id`

指定した項目だけを更新できます。

```json
{
  "mecca": {
    "description": "更新後の説明"
  }
}
```

## DELETE `/meccas/:id`

削除成功時は `204 No Content` を返します。

## GET `/up`

Railsが正常に起動していれば `200 OK` を返します。

## 今後追加するAPI

- ユーザー登録、ログイン
- 画像アップロード
- お気に入り登録・解除・一覧
- コメント登録・削除
- Anict作品検索
