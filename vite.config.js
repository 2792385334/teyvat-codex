import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import legacyColorMix from './build/postcss-color-mix-legacy.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  css: {
    postcss: {
      // 旧版 WebView（Chromium 105–110）没有 color-mix()：在构建期把 srgb 混色编译成
      // rgba()/calc()，配合模板里 tones() 给出的 --x-r/g/b 通道变量。详见插件注释。
      plugins: [legacyColorMix()],
    },
  },
  build: {
    // Android WebView on older phones (common on Android 7–10) can be older
    // than Chrome 104. Vite 8's default "baseline-widely-available" target
    // lowers `@media (max-width: 820px)` to the Level 4 range form
    // `@media (width <= 820px)`, which those WebViews silently ignore — the
    // page then keeps the desktop sidebar layout on a 390px phone. Target
    // Chrome 87 so Lightning CSS emits legacy media queries and transforms.
    target: ['chrome87', 'safari14', 'firefox78', 'edge88'],
    cssTarget: ['chrome87', 'safari14', 'firefox78', 'edge88'],
  },
})
