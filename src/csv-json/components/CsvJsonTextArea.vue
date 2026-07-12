<script setup lang="ts">
// フレームワーク非依存の変換コア（core/convert.ts）を使う Vue 3 + Vuetify 実装。
// 変換・検証のロジックはコアに委譲し、ここは入力と結果表示（Vuetify）だけを担う。
import { computed, ref, watch } from "vue"
import {
  convertDelimitedText,
  MAX_ERRORS,
  type ColumnSpec,
  type ConvertResult,
  type OutputFormat,
} from "../core/convert"

const props = withDefaults(defineProps<{ columns: ColumnSpec[]; rows?: number }>(), { rows: 8 })
const emit = defineEmits<{ convert: [result: ConvertResult] }>()

// 入力テキストは v-model で外から差し込める（デモのサンプル読み込みなどに使う）。
const text = defineModel<string>({ default: "" })
const format = ref<OutputFormat>("json")
const result = ref<ConvertResult | null>(null)

const placeholder = computed(
  () =>
    "ここに CSV / TSV を貼り付けてください（1行目はヘッダ）\n例: " +
    props.columns.map((c) => c.label).join(", "),
)

const handleConvert = () => {
  const next = convertDelimitedText(text.value, props.columns, format.value)
  result.value = next
  emit("convert", next)
}

// すでに変換済みなら、出力フォーマットの切り替えで表示を作りなおす。
watch(format, () => {
  if (result.value) handleConvert()
})

const copyOutput = () => {
  if (result.value?.ok) navigator.clipboard.writeText(result.value.output)
}

// デモからプログラム的に変換を実行できるように公開する。
defineExpose({ convert: handleConvert })
</script>

<template>
  <div class="csv-json">
    <v-textarea
      v-model="text"
      label="CSV/TSV 入力"
      :placeholder="placeholder"
      :rows="rows"
      variant="outlined"
      hide-details
      auto-grow
    />

    <div class="controls">
      <v-btn color="primary" @click="handleConvert">変換</v-btn>
      <v-radio-group v-model="format" inline hide-details>
        <v-radio label="JSON" value="json" />
        <v-radio label="CSV" value="csv" />
        <v-radio label="TSV" value="tsv" />
      </v-radio-group>
    </div>

    <v-alert v-if="result && !result.ok" type="error" variant="tonal" class="errors">
      <div class="errors-head">
        エラーが {{ result.errors.length
        }}{{ result.errors.length >= MAX_ERRORS ? "件以上" : "件" }} あります
      </div>
      <ul class="errors-list">
        <li v-for="(e, i) in result.errors" :key="i">{{ e.message }}</li>
      </ul>
    </v-alert>

    <v-card v-else-if="result?.ok" variant="outlined">
      <v-card-title class="result-head">
        <span>変換結果（{{ result.rows.length }}件・{{ format.toUpperCase() }}）</span>
        <v-btn size="small" variant="text" @click="copyOutput">コピー</v-btn>
      </v-card-title>
      <v-card-text>
        <pre aria-label="変換結果" class="output">{{ result.output }}</pre>
      </v-card-text>
    </v-card>
  </div>
</template>

<style scoped>
.csv-json {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.controls {
  display: flex;
  align-items: center;
  gap: 24px;
}
.errors-head {
  font-weight: 600;
}
.errors-list {
  margin: 8px 0 0;
  padding-left: 20px;
  max-height: 240px;
  overflow: auto;
}
.result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  font-size: 1rem;
}
.output {
  margin: 0;
  font-size: 13px;
  max-height: 320px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>
