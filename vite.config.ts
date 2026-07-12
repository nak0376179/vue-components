/// <reference types="vitest/config" />
import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    // Vuetify のコンポーネントは各自 .css を import するため、Vite に変換させるよう inline 化する
    // （外部化されたままだと Node が .css を解釈できず失敗する）。
    server: { deps: { inline: ["vuetify"] } },
  },
})
