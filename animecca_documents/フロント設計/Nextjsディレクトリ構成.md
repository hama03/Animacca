# Next.js ディレクトリ構成

機能が少ない第1段階では、必要なものだけを分けます。

```text
src/
├── app/
│   ├── globals.css          # 全体デザイン
│   ├── layout.tsx           # HTML、メタデータ
│   └── page.tsx             # トップページ
├── components/
│   └── mecca-explorer.tsx   # 検索、一覧、登録フォーム
└── lib/
    └── api.ts               # Rails API通信、型定義
```

## 分け方

- `app`: URLに対応するページと共通レイアウト
- `components`: 複数の表示や操作をまとめたReactコンポーネント
- `lib`: API通信や型など、画面そのものではない共通処理

地図、お気に入り、コメントなどが大きくなった時点で、`features/map` や `features/favorites` を追加します。最初から空のフォルダを増やさず、必要になってから分けます。
