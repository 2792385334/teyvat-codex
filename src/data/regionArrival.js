// 地区入场转场（从「世界巡礼」首页或其它地区进入某国专题页时播放）
// ─────────────────────────────────────────────────────────────────────────────
// 数据驱动：每个地区只描述「用哪个主题 + 一句题记」，画面全部由 CSS 变量驱动
// （样式与关键帧统一在 src/styles/region-arrival.css）。
//
// 新增一个地区怎么做：
//   1. 在 data/countries.js 里加一条（务必带 element，如 '风' / '岩' …）；
//      不写 theme 时，会自动按 element 套用 ELEMENT_THEME 里对应的元素主题；
//   2. 想给它专属文案，在下面 REGION_ARRIVAL 里加一条 { theme?, motto }；
//   3. 想换成全新视觉，再到 ARRIVAL_THEMES 里加一条（particles 配置），
//      并在 region-arrival.css 里写 .ra--<theme> 的幕布 / 光效即可，组件无需改动。
//   4. 连元素都对不上（或没写 element）时退回通用 'veil' 星幕主题，不会白屏或报错。
// ─────────────────────────────────────────────────────────────────────────────

export const ARRIVAL_DURATION = 1700 // 幕布 + 标题主段时长(ms)，残粒自然收尾，不清场阻塞

// 元素 → 默认主题
export const ELEMENT_THEME = {
  风: 'wind',
  岩: 'geo',
  雷: 'electro',
  草: 'dendro',
  水: 'hydro',
  火: 'pyro',
  冰: 'cryo',
}

// 粒子运动模式：返回起点(%)与位移(vw / vh)、旋转(deg)。同一地区每次生成结果固定（种子随机）。
const MOVES = {
  // 左 → 右被风带走（蒲公英絮 / 风尘）
  sweepR(r) {
    return {
      x: between(r, -8, 4),
      y: between(r, 4, 94),
      dx: between(r, 60, 98),
      dy: between(r, -24, 4),
      rot: between(r, -240, 280),
    }
  },
  // 右 → 左斜掠（绯樱花瓣 / 雷尘）
  sweepL(r) {
    return {
      x: between(r, 102, 114),
      y: between(r, -8, 62),
      dx: -between(r, 62, 102),
      dy: between(r, 14, 52),
      rot: -between(r, 150, 340),
    }
  },
  // 自上而下飘落（雪花 / 星屑）
  fall(r) {
    return {
      x: between(r, 0, 100),
      y: between(r, -12, -2),
      dx: between(r, -10, 8),
      dy: between(r, 72, 110),
      rot: between(r, -140, 320),
    }
  },
  // 自下而上浮升（泡泡 / 余烬 / 光点）
  rise(r) {
    return {
      x: between(r, 2, 98),
      y: between(r, 102, 114),
      dx: between(r, -8, 8),
      dy: -between(r, 56, 98),
      rot: between(r, -90, 90),
    }
  },
  // 从画面中心迸散（岩晶）
  burst(r) {
    const a = between(r, 0, Math.PI * 2)
    const d = between(r, 26, 54)
    return {
      x: 50 + between(r, -3, 3),
      y: 54 + between(r, -3, 3),
      dx: Math.cos(a) * d * 1.2,
      dy: Math.sin(a) * d,
      rot: between(r, -260, 320),
    }
  },
  // 从中心外旋（草叶）
  spiral(r) {
    const a = between(r, 0, Math.PI * 2)
    const d = between(r, 24, 52)
    const r0 = between(r, 3, 12)
    return {
      x: 50 + Math.cos(a) * r0,
      y: 50 + Math.sin(a) * r0 * 0.8,
      dx: Math.cos(a) * d * 1.18 + Math.cos(a + 1.25) * 9,
      dy: Math.sin(a) * d * 0.92 + Math.sin(a + 1.25) * 7,
      rot: between(r, 170, 470) * (r() > 0.5 ? 1 : -1),
    }
  },
  // 原地闪烁微移（通用星幕）
  twinkle(r) {
    return {
      x: between(r, 4, 96),
      y: between(r, 6, 94),
      dx: between(r, -4, 4),
      dy: -between(r, 4, 12),
      rot: between(r, -45, 45),
    }
  },
}

// 各主题：题记兜底 + 粒子编排（kind 对应组件里的图形，n 数量，move 运动模式，size(px) / op / dur(ms) / delay(ms) 取值区间）
export const ARRIVAL_THEMES = {
  wind: {
    motto: '听，风带来了自由',
    moves: [
      { kind: 'seed', move: 'sweepR', n: 22, size: [20, 44], op: [0.55, 0.95], dur: [820, 1240], delay: [40, 400] },
      { kind: 'spark', move: 'sweepR', n: 14, size: [2.5, 6], op: [0.35, 0.75], dur: [560, 860], delay: [60, 360] },
    ],
  },
  geo: {
    motto: '契约既成，千岩不移',
    moves: [
      { kind: 'shard', move: 'burst', n: 16, size: [12, 30], op: [0.6, 0.95], dur: [760, 1060], delay: [40, 140] },
      { kind: 'spark', move: 'rise', n: 22, size: [2.5, 7], op: [0.4, 0.85], dur: [820, 1180], delay: [160, 520] },
    ],
  },
  electro: {
    motto: '于雷光中，寻一份永恒',
    moves: [
      { kind: 'petal', move: 'sweepL', n: 24, size: [12, 28], op: [0.6, 0.95], dur: [800, 1220], delay: [40, 460] },
      { kind: 'spark', move: 'sweepL', n: 10, size: [2.5, 6], op: [0.5, 0.9], dur: [420, 700], delay: [60, 400] },
    ],
  },
  dendro: {
    motto: '智慧如林，生生不息',
    moves: [
      { kind: 'leaf', move: 'spiral', n: 22, size: [14, 32], op: [0.6, 0.95], dur: [860, 1220], delay: [60, 360] },
      { kind: 'spark', move: 'rise', n: 16, size: [2.5, 6], op: [0.4, 0.85], dur: [760, 1060], delay: [120, 480] },
    ],
  },
  hydro: {
    motto: '潮汐起落，公正如初',
    moves: [
      { kind: 'bubble', move: 'rise', n: 22, size: [8, 28], op: [0.4, 0.85], dur: [860, 1280], delay: [50, 480] },
      { kind: 'spark', move: 'rise', n: 12, size: [2.5, 5.5], op: [0.4, 0.8], dur: [700, 1000], delay: [100, 520] },
    ],
  },
  pyro: {
    motto: '燃尽长夜，向火而行',
    moves: [
      { kind: 'ember', move: 'rise', n: 26, size: [5, 15], op: [0.6, 0.95], dur: [680, 1120], delay: [20, 400] },
      { kind: 'spark', move: 'rise', n: 16, size: [2.5, 5.5], op: [0.5, 0.9], dur: [560, 900], delay: [60, 460] },
    ],
  },
  cryo: {
    motto: '霜雪之下，永冬长存',
    moves: [
      { kind: 'snow', move: 'fall', n: 24, size: [10, 28], op: [0.55, 0.95], dur: [940, 1380], delay: [0, 380] },
      { kind: 'spark', move: 'fall', n: 12, size: [2.5, 5.5], op: [0.5, 0.9], dur: [760, 1040], delay: [80, 420] },
    ],
  },
  // 通用兜底（新地区未指定主题、或元素不在 ELEMENT_THEME 里）
  veil: {
    motto: '风与星图，皆为你引路',
    moves: [
      { kind: 'star', move: 'twinkle', n: 22, size: [10, 24], op: [0.45, 0.9], dur: [760, 1180], delay: [40, 380] },
      { kind: 'spark', move: 'rise', n: 14, size: [2.5, 5.5], op: [0.4, 0.8], dur: [720, 1020], delay: [100, 460] },
    ],
  },
}

// 国家专属配置（只写与默认不同的部分；可只给 motto，theme 可省略按元素推导）
export const REGION_ARRIVAL = {
  mondstadt: { theme: 'wind', motto: '听，风带来了自由' },
  liyue: { theme: 'geo', motto: '契约既成，千岩不移' },
  inazuma: { theme: 'electro', motto: '于雷光中，寻一份永恒' },
  sumeru: { theme: 'dendro', motto: '智慧如林，生生不息' },
  fontaine: { theme: 'hydro', motto: '潮汐起落，公正如初' },
  natlan: { theme: 'pyro', motto: '燃尽长夜，向火而行' },
  snezhnaya: { theme: 'cryo', motto: '霜雪之下，永冬长存' },
}

// ── 种子随机：同一地区每次得到同一组粒子（截图校验可复现） ──
function hashStr(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
function seeded(seed) {
  let s = seed || 1
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
function between(r, a, b) {
  return a + r() * (b - a)
}

/**
 * 为一个地区生成入场转场描述（纯数据，无 DOM 依赖，可在 Node 里单测）。
 * @param {object} country countries.js 里的一条（至少含 slug / name / en / element）
 * @param {object} [crestMap] slug → 纹章图片地址
 * @returns {object|null}
 */
export function buildArrival(country, crestMap = {}) {
  if (!country || !country.slug) return null
  const slug = country.slug
  const preset = REGION_ARRIVAL[slug] ?? {}
  const theme = preset.theme ?? ELEMENT_THEME[country.element] ?? 'veil'
  const def = ARRIVAL_THEMES[theme] ?? ARRIVAL_THEMES.veil
  const r = seeded(hashStr(`${slug}:${theme}`))
  const particles = []
  for (const m of def.moves) {
    for (let i = 0; i < m.n; i++) {
      const mv = MOVES[m.move](r)
      const size = +between(r, m.size[0], m.size[1]).toFixed(1)
      const dur = Math.round(between(r, m.dur[0], m.dur[1]))
      const delay = Math.round(between(r, m.delay[0], m.delay[1]))
      const op = +between(r, m.op[0], m.op[1]).toFixed(2)
      particles.push({
        kind: m.kind,
        style: {
          '--x': mv.x.toFixed(2) + '%',
          '--y': mv.y.toFixed(2) + '%',
          '--dx': mv.dx.toFixed(2) + 'vw',
          '--dy': mv.dy.toFixed(2) + 'vh',
          '--rot': mv.rot.toFixed(0) + 'deg',
          '--s': size + 'px',
          '--o': op,
          '--pd': dur + 'ms',
          '--pdl': delay + 'ms',
        },
      })
    }
  }
  const motto = preset.motto ?? def.motto ?? `${country.element ?? ''}元素 · ${country.elementEn ?? ''}`
  return {
    slug,
    theme,
    name: country.name || slug,
    en: (country.en || slug).toUpperCase(),
    element: country.element ?? '',
    elementEn: country.elementEn ?? '',
    epithet: country.epithet ?? '',
    motto,
    crest: crestMap[slug] ?? '',
    accent: country.accent ?? '#e9c46a',
    accent2: country.accent2 ?? '#f4f1ea',
    duration: ARRIVAL_DURATION,
    particles,
  }
}
