// Vuetify のインスタンス生成。デモアプリと vitest の両方から使う。
import "vuetify/styles"
import "@mdi/font/css/materialdesignicons.css"
import { createVuetify } from "vuetify"
import * as components from "vuetify/components"
import * as directives from "vuetify/directives"

export const vuetify = createVuetify({ components, directives })
