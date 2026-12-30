// 从同一套矢量图形生成桌面端与 Android 端图标 / 启动图。
// 用法：node scripts/make-icons.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const res = path.join(root, 'android/app/src/main/res')

const GOLD = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#fbe6b4"/><stop offset=".45" stop-color="#e6b964"/><stop offset="1" stop-color="#b98432"/>
</linearGradient>`

const STAR = 'M32 18.6 36.7 28.3 47.4 29.4 39.3 37 41.5 47.7 32 42.2 22.5 47.7 24.7 37 16.6 29.4 27.3 28.3Z'

/** 徽记：金环 + 五芒星 + 两点星屑，坐标基于 64×64 */
function emblem(scale = 1, { ring = true, ringWidth = 3.2 } = {}) {
  const t = `translate(32 32) scale(${scale}) translate(-32 -32)`
  return `<g transform="${t}">
    ${ring ? `<circle cx="32" cy="32" r="18.6" fill="none" stroke="url(#g)" stroke-width="${ringWidth}"/>` : ''}
    <path d="${STAR}" fill="url(#g)" transform="translate(32 32) scale(0.88) translate(-32 -32)"/>
    <circle cx="47.5" cy="19" r="1.5" fill="#f7d996"/>
    <circle cx="17.2" cy="45.5" r="1.1" fill="#e6b964" opacity=".85"/>
  </g>`
}

const BG_RECT = `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#141c27"/><stop offset="1" stop-color="#090c11"/>
</linearGradient><radialGradient id="glow" cx="50%" cy="46%" r="55%">
  <stop offset="0" stop-color="#e0b25c" stop-opacity=".22"/><stop offset="1" stop-color="#e0b25c" stop-opacity="0"/>
</radialGradient>`

/** 桌面图标 / 传统方形图标：圆角底板 + 徽记 */
function tileIconSvg(size = 1024, radius = 236) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
    <defs>${GOLD}${BG_RECT}</defs>
    <rect width="64" height="64" rx="${(radius / size) * 64}" fill="url(#bg)"/>
    <rect width="64" height="64" rx="${(radius / size) * 64}" fill="url(#glow)"/>
    <rect x="1.2" y="1.2" width="61.6" height="61.6" rx="${(radius / size) * 64 - 1.2}" fill="none" stroke="#e0b25c" stroke-opacity=".28" stroke-width="1.1"/>
    ${emblem(1.16, { ringWidth: 2.6 })}
  </svg>`
}

/** 圆形图标 */
function roundIconSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
    <defs>${GOLD}${BG_RECT}</defs>
    <circle cx="32" cy="32" r="32" fill="url(#bg)"/>
    <circle cx="32" cy="32" r="32" fill="url(#glow)"/>
    <circle cx="32" cy="32" r="30.6" fill="none" stroke="#e0b25c" stroke-opacity=".3" stroke-width="1.1"/>
    ${emblem(1.02, { ringWidth: 2.8 })}
  </svg>`
}

/** 自适应前景：108dp 透明底，徽记收在安全区（中心 66dp）内 */
function adaptiveForegroundSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 108 108">
    <defs>${GOLD}</defs>
    ${emblem(1.34, { ringWidth: 2.5 })}
  </svg>`
}

/** 启动图：深色底 + 中心微光 + 徽记（不带动画，避免闪白） */
function splashSvg(w, h) {
  const s = Math.min(w, h) * 0.26
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>${GOLD}
      <radialGradient id="sglow" cx="50%" cy="47%" r="46%">
        <stop offset="0" stop-color="#e0b25c" stop-opacity=".2"/><stop offset="1" stop-color="#e0b25c" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="vig" cx="50%" cy="47%" r="75%">
        <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="#0a0e13"/>
    <rect width="${w}" height="${h}" fill="url(#sglow)"/>
    <rect width="${w}" height="${h}" fill="url(#vig)"/>
    <g transform="translate(${w / 2} ${h * 0.47}) scale(${s / 64}) translate(-32 -32)">
      <circle cx="32" cy="32" r="18.6" fill="none" stroke="url(#g)" stroke-width="2.6"/>
      <path d="${STAR}" fill="url(#g)" transform="translate(32 32) scale(0.88) translate(-32 -32)"/>
    </g>
  </svg>`
}

async function png(svg, out, size) {
  await sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toFile(out)
}

// ── 桌面端 ──
const buildDir = path.join(root, 'build')
fs.mkdirSync(buildDir, { recursive: true })
fs.writeFileSync(path.join(buildDir, 'icon.svg'), tileIconSvg(1024))
await png(tileIconSvg(1024), path.join(buildDir, 'icon.png'), 1024)

// ── Android 启动图标 ──
const mip = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 }
for (const [d, k] of Object.entries(mip)) {
  const folder = path.join(res, `mipmap-${d}`)
  await png(tileIconSvg(1024), path.join(folder, 'ic_launcher.png'), Math.round(48 * k))
  await png(roundIconSvg(1024), path.join(folder, 'ic_launcher_round.png'), Math.round(48 * k))
  await png(adaptiveForegroundSvg(1024), path.join(folder, 'ic_launcher_foreground.png'), Math.round(108 * k))
}

// ── Android 启动图（保持模板里各密度的原始画布尺寸）──
const splashes = [
  ['drawable/splash.png', 480, 320],
  ['drawable-land-mdpi/splash.png', 480, 320],
  ['drawable-land-hdpi/splash.png', 800, 480],
  ['drawable-land-xhdpi/splash.png', 1280, 720],
  ['drawable-land-xxhdpi/splash.png', 1600, 960],
  ['drawable-land-xxxhdpi/splash.png', 1920, 1280],
  ['drawable-port-mdpi/splash.png', 320, 480],
  ['drawable-port-hdpi/splash.png', 480, 800],
  ['drawable-port-xhdpi/splash.png', 720, 1280],
  ['drawable-port-xxhdpi/splash.png', 960, 1600],
  ['drawable-port-xxxhdpi/splash.png', 1280, 1920],
]
for (const [rel, w, h] of splashes) {
  const out = path.join(res, rel)
  await sharp(Buffer.from(splashSvg(w, h))).png({ compressionLevel: 9 }).toFile(out)
}

console.log('icons + splash generated')
console.log('desktop icon:', path.join(buildDir, 'icon.png'), fs.statSync(path.join(buildDir, 'icon.png')).size, 'bytes')
