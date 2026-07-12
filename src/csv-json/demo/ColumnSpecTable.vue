<script setup lang="ts">
// デモ用の列定義を一覧表示するテーブル（Vuetify）。
import type { ColumnSpec, ColumnUsage } from "../core/convert"
import { usageLabel } from "./demoColumns"

defineProps<{ columns: ColumnSpec[] }>()

const usageColor: Record<ColumnUsage, string> = {
  required: "error",
  optional: "grey",
  unused: "warning",
}

// 形式バリデーションは関数のため内容を覗けない。項目名から表示ラベルを決める。
const formatLabel = (label: string): string | null =>
  label === "メールアドレス"
    ? "メール形式"
    : label === "年齢"
      ? "数値"
      : label === "部署"
        ? "全角を含む"
        : null

// 文字数制約は spec から読み取れるのでそのまま表示する。
const lengthLabel = (c: ColumnSpec): string | null => {
  if (c.minLength !== undefined && c.maxLength !== undefined)
    return `${c.minLength}〜${c.maxLength}文字`
  if (c.maxLength !== undefined) return `${c.maxLength}文字以内`
  if (c.minLength !== undefined) return `${c.minLength}文字以上`
  return null
}

const validationHints = (c: ColumnSpec): string => {
  const hints = [formatLabel(c.label), lengthLabel(c)].filter((h): h is string => h !== null)
  return hints.length > 0 ? hints.join(" / ") : "—"
}
</script>

<template>
  <v-table density="comfortable" class="spec">
    <thead>
      <tr>
        <th>項目名</th>
        <th>JSON キー</th>
        <th>扱い</th>
        <th>バリデーション</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="c in columns" :key="c.key">
        <td>{{ c.label }}</td>
        <td>
          <code>{{ c.key }}</code>
        </td>
        <td>
          <v-chip :color="usageColor[c.usage]" size="small" variant="outlined">
            {{ usageLabel[c.usage] }}
          </v-chip>
        </td>
        <td>{{ validationHints(c) }}</td>
      </tr>
    </tbody>
  </v-table>
</template>

<style scoped>
.spec {
  margin: 8px 0 16px;
}
code {
  padding: 2px 6px;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 4px;
  font-size: 13px;
}
</style>
