// 动态主题色的“通道变量”工具。
//
// 旧版 WebView（Chromium 105–110）没有 color-mix()，构建期由
// build/postcss-color-mix-legacy.mjs 把所有 srgb 混色编译成 rgba()/calc()，
// 而这些 calc 需要 `--x-r / --x-g / --x-b` 三个 0–255 的数值通道：
//   color-mix(in srgb, var(--accent) 46%, #ffffff) → rgb(calc(var(--accent-r)*0.46 + 137.7), …)
// 所以凡是往元素上写 `--accent` / `--accent-2` / `--c-accent` 这类会被混色的变量时，
// 请用 tones() 代替手写对象，它会顺带补上三个通道变量（十六进制、rgb() 都认）。

const HEX = /^#([0-9a-f]{3,8})$/i

export function toRgb(color) {
  if (typeof color !== 'string') return null
  const s = color.trim()
  const m = HEX.exec(s)
  if (m) {
    const h = m[1]
    if (h.length === 3 || h.length === 4) {
      return [0, 1, 2].map((i) => parseInt(h[i] + h[i], 16))
    }
    if (h.length === 6 || h.length === 8) {
      return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
    }
    return null
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(s)
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null
}

export function tones(map) {
  const out = {}
  for (const key of Object.keys(map)) {
    const value = map[key]
    out[key] = value
    const rgb = toRgb(value)
    if (!rgb) continue
    out[`${key}-r`] = rgb[0]
    out[`${key}-g`] = rgb[1]
    out[`${key}-b`] = rgb[2]
  }
  return out
}
