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

const validationLabel = (label: string): string =>
  label === "メールアドレス" ? "メール形式" : label === "年齢" ? "数値" : "—"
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
        <td>{{ validationLabel(c.label) }}</td>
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
