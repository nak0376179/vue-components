<script setup lang="ts">
// CSV/TSV → JSON 変換テキストエリアのショーケース（Vuetify）。
// 変換・検証ロジックは csv-json/core/convert.ts に集約されていてフレームワーク非依存。
import { ref } from "vue"
import CsvJsonTextArea from "./csv-json/components/CsvJsonTextArea.vue"
import ColumnSpecTable from "./csv-json/demo/ColumnSpecTable.vue"
import { demoColumns, sampleCsv } from "./csv-json/demo/demoColumns"
import vueSource from "./csv-json/components/CsvJsonTextArea.vue?raw"

const copied = ref(false)

const copySample = async () => {
  await navigator.clipboard.writeText(sampleCsv)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <v-app>
    <v-main>
      <v-container class="page">
        <h1 class="text-h5 mb-2">📋 CSV/TSV → JSON 変換</h1>
        <p class="text-body-2 text-medium-emphasis mb-4">
          CSV や TSV（Excel からのコピペ）を貼り付けて「変換」を押すと、列定義に従って検証し、JSON
          または CSV に変換します。エラーは行番号・項目名つきで最大 100 件まで表示します。
        </p>

        <ColumnSpecTable :columns="demoColumns" />

        <div class="sample-head">
          <span class="text-body-2 text-medium-emphasis">
            サンプル（コピーして貼り付けてみてください）:
          </span>
          <v-btn size="small" variant="outlined" @click="copySample">
            {{ copied ? "コピーしました" : "コピー" }}
          </v-btn>
        </div>
        <v-sheet color="grey-lighten-4" rounded class="sample-sheet">
          <pre class="sample">{{ sampleCsv }}</pre>
        </v-sheet>

        <CsvJsonTextArea :columns="demoColumns" />

        <v-expansion-panels class="mt-8" variant="accordion">
          <v-expansion-panel title="Vue SFC のソースコードを見る（CsvJsonTextArea.vue）">
            <template #text>
              <pre class="source">{{ vueSource }}</pre>
            </template>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.page {
  max-width: 820px;
}
.sample-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
}
.sample-sheet {
  margin: 8px 0 24px;
  padding: 12px;
  overflow: auto;
}
pre.sample {
  margin: 0;
  font-size: 13px;
}
pre.source {
  margin: 0;
  font-size: 12px;
  overflow: auto;
}
</style>
