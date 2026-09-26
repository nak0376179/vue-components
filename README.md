# vue-components

> **アーカイブ済み (2026-09-27)**: [headless-components](https://github.com/nak0376179/headless-components) に統合した。React / Vue 両対応のヘッドレスコアを MUI / Vuetify で包む構成で、バックエンドは持たない。今後はそちらで開発する。

CSV / TSV を列定義に従って検証し、JSON / CSV に変換する Vue 3 コンポーネント。
[react-components](https://github.com/nak0376179/react-components) の CSV/TSV 変換機能を Vue 単体のリポジトリに移植したもの。

変換・検証ロジックは `src/csv-json/core/convert.ts` に集約されていて **React にも Vue にも依存しない**。
このリポジトリはそのコアを使う Vue 3 + **Vuetify** の SFC（`CsvJsonTextArea.vue`）と、動かして試せるデモを提供する。

変換・検証の詳細な仕様（トリム・ヘッダ検証・文字数・エラー上限・出力形式など）は
**[docs/spec.md](docs/spec.md)** を参照。

## できること

- 貼り付けた CSV / TSV（Excel からのコピペ＝タブ区切りも自動判別）を列定義に従って検証する。
- 検証を通れば **JSON** または **CSV** に変換して出力する。
- エラーは行番号・項目名つきで最大 10 件（`MAX_ERRORS`）まで表示する。超えた分は打ち切り「10件以上」と表示する。
- 列の扱いは 3 種類 — `required`（必須）/ `optional`（省略可・無ければ空文字）/ `unused`（出力から項目ごと削る）。
- 列ごとに **文字数**（`minLength` / `maxLength`）と任意の **形式バリデーション**（`validate`）を指定できる。文字数はコードポイント数で数える（絵文字も1文字）。
- よく使うバリデータは**ビルダー**で 1 行定義できる（`zenkaku()` / `hankaku()` / `numeric()` / `email()` / `zenkakuKatakana()` / `oneOf()` / `pattern()` / `combine()`）。`zenkaku()` は「全角を含めば通す（半角の混在は許可）」。文字数は `minLength` / `maxLength` と組み合わせる。
- 入力の列順が違っても、出力キーは列定義の順に組みなおす。

## 構成

```
src/
├── main.ts                       デモアプリのエントリ（Vuetify を use）
├── App.vue                       デモページ（Vuetify レイアウト）
├── plugins/
│   └── vuetify.ts               Vuetify インスタンス（デモと vitest で共有）
└── csv-json/
    ├── core/
    │   ├── convert.ts            変換・検証コア（papaparse ベース・フレームワーク非依存）
    │   └── convert.test.ts
    ├── components/
    │   ├── CsvJsonTextArea.vue   コアを使う Vue 3 + Vuetify SFC（ライブラリ本体）
    │   └── CsvJsonTextArea.test.ts
    ├── demo/
    │   ├── demoColumns.ts        デモ用の列定義とサンプルデータ
    │   └── ColumnSpecTable.vue   列定義の一覧表示（デモ専用）
    └── index.ts                  公開バレル
```

> UI は **Vuetify** コンポーネント（`v-textarea` / `v-btn` / `v-radio` / `v-alert` / `v-card` など）で構成している。
> 利用側は `createApp(App).use(vuetify)` のように Vuetify を有効にした上でマウントする（`src/main.ts` 参照）。

## 使い方

```vue
<script setup lang="ts">
import { CsvJsonTextArea, type ColumnSpec } from "./csv-json"

const columns: ColumnSpec[] = [
  { label: "氏名", key: "name", usage: "required" },
  {
    label: "メールアドレス",
    key: "email",
    usage: "required",
    validate: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "メールアドレスの形式ではありません",
  },
  { label: "年齢", key: "age", usage: "optional" },
]
</script>

<template>
  <CsvJsonTextArea :columns="columns" @convert="(result) => console.log(result)" />
</template>
```

> 上記コンポーネントは Vuetify に依存するため、アプリのルートで `app.use(vuetify)` を済ませておくこと。

コアだけを使うこともできる（UI 不要な場合）:

```ts
import { convertDelimitedText, type ColumnSpec } from "./csv-json"

const result = convertDelimitedText("氏名,年齢\n山田太郎,30", columns, "json")
if (result.ok) console.log(result.output)
else console.log(result.errors)
```

### Props / Events

| 種別 | 名前      | 型                        | 説明                                 |
| ---- | --------- | ------------------------- | ------------------------------------ |
| prop | `columns` | `ColumnSpec[]`            | 列定義（必須）。                     |
| prop | `rows`    | `number`（既定 8）        | テキストエリアの行数。               |
| emit | `convert` | `(result: ConvertResult)` | 「変換」押下時に変換結果を通知する。 |

## コマンド

```bash
pnpm install     # 依存インストール
pnpm dev         # Vite 開発サーバー（デモ）
pnpm build       # vue-tsc（型チェック）+ vite build
pnpm test        # vitest（jsdom）
pnpm lint        # eslint
pnpm format      # prettier --write
pnpm check       # lint → typecheck → test → build を順に実行
```

## 開発方針

- UI は **Vuetify 4**。Vuetify インスタンスは `src/plugins/vuetify.ts` に一元化し、デモ（`main.ts`）と vitest（コンポーネントテスト）で共有する。
- フォーマットは **Prettier**（`semi: false` / `printWidth: 100`）、lint は **ESLint**（flat config、`typescript-eslint` + `eslint-plugin-vue`）、テストは **vitest**（`@testing-library/dom` + jsdom）。
  - vitest では Vuetify のコンポーネント CSS を Vite に変換させるため `test.server.deps.inline` に `vuetify` を指定し、`src/test/setup.ts` で `matchMedia` / `ResizeObserver` を stub している。
- `.vue` の型チェックは **vue-tsc**（`pnpm build` / `pnpm typecheck` に内包）。
- コメント・UI 文字列は日本語で、移植元のトーンに合わせる。
