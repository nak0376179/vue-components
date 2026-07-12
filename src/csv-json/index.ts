// CSV/TSV 変換機能の公開バレル。ライブラリとして使う場合はここから import する。
export { default as CsvJsonTextArea } from "./components/CsvJsonTextArea.vue"
export { convertDelimitedText, MAX_ERRORS } from "./core/convert"
export type {
  ColumnSpec,
  ColumnUsage,
  ColumnValidator,
  ConvertError,
  ConvertResult,
  OutputFormat,
} from "./core/convert"
// よく使うバリデータのビルダー（全角 / 半角 / 数値 / メール形式 など）。
export {
  pattern,
  zenkaku,
  hankaku,
  zenkakuKatakana,
  hiragana,
  numeric,
  email,
  oneOf,
  combine,
} from "./core/validators"
