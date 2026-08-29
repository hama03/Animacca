# animecca_web

AnimeccaのNext.jsフロントエンドです。Rails API（既定では `http://localhost:3001`）から聖地情報を取得します。

## 開発

```bash
npm ci
npm run dev
```

環境変数は `.env.example` を参考に `.env.local` へ設定します。

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

## チェック

```bash
npm run lint
npm run typecheck
npm run build
```

## 主なファイル

- `src/app/page.tsx`: ページ全体の構成
- `src/components/mecca-explorer.tsx`: 検索、一覧、登録フォーム
- `src/lib/api.ts`: Rails APIとの通信と型定義
- `src/app/globals.css`: 共通デザインとレスポンシブ対応
