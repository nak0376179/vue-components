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
