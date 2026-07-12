<script setup lang="ts">
// CSV/TSV → JSON/CSV/TSV 変換のショーケース（Vuetify）。
// 変換・検証ロジックは csv-json/core/convert.ts に集約されていてフレームワーク非依存。
import { nextTick, ref } from "vue"
import CsvJsonTextArea from "./csv-json/components/CsvJsonTextArea.vue"
import ColumnSpecTable from "./csv-json/demo/ColumnSpecTable.vue"
import { demoColumns, demoSamples, type DemoSample } from "./csv-json/demo/demoColumns"
import vueSource from "./csv-json/components/CsvJsonTextArea.vue?raw"

const text = ref("")
const activeSample = ref<DemoSample | null>(null)
const areaRef = ref<InstanceType<typeof CsvJsonTextArea> | null>(null)

// サンプルをテキストエリアに流し込み、そのまま変換まで実行する。
const loadSample = async (sample: DemoSample) => {
  text.value = sample.text
  activeSample.value = sample
  await nextTick()
  areaRef.value?.convert()
}
</script>

<template>
  <v-app>
    <v-main>
      <v-container class="page">
        <h1 class="text-h5 mb-2">📋 CSV/TSV 変換</h1>
        <p class="text-body-2 text-medium-emphasis mb-4">
          CSV や TSV（Excel からのコピペ）を貼り付けて「変換」を押すと、列定義に従って検証し、JSON /
          CSV / TSV
          に変換します。ヘッダ・各セルの前後の空白（半角・全角スペース）は自動で取り除きます（trim）。
          エラーは行番号・項目名つきで最大 10 件まで表示します。
        </p>

        <ColumnSpecTable :columns="demoColumns" />

        <div class="text-body-2 text-medium-emphasis mb-2">
          サンプルを選ぶと、読み込んでそのまま変換します:
        </div>
        <div class="samples mb-2">
          <v-btn
            v-for="sample in demoSamples"
            :key="sample.label"
            size="small"
            variant="outlined"
            :color="activeSample?.label === sample.label ? 'primary' : undefined"
            @click="loadSample(sample)"
          >
            {{ sample.label }}
          </v-btn>
        </div>
        <v-alert v-if="activeSample" type="info" variant="tonal" density="compact" class="mb-4">
          <strong>{{ activeSample.label }}</strong> — {{ activeSample.description }}
        </v-alert>

        <CsvJsonTextArea ref="areaRef" v-model="text" :columns="demoColumns" />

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
.samples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
pre.source {
  margin: 0;
  font-size: 12px;
  overflow: auto;
}
</style>
