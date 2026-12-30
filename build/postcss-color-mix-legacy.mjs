// 构建期把 `color-mix(in srgb, …)` 编译成 rgb()/rgba() + calc()。
//
// 为什么要编译掉，而不是“后面再补一条兜底声明”：
//   旧版 WebView（Chromium 105–110：已经支持容器查询 cqw 与独立 translate/scale，
//   但还没有 color-mix）遇到 **含 var() 的声明** 时不会在解析阶段丢弃，而是延迟到
//   计算值阶段；color-mix 在那时解析失败会让整条属性变成 unset（回到 initial / inherit），
//   前一条“兜底声明”根本轮不到。于是：
//     background: 渐变(color-mix + var)  →  background: none   → 渐变字整段消失
//     color: color-mix(var, …)           →  color: inherit     → 装饰大字变成实心白
//     background: radial(…)+linear(…)    →  none               → 卡片底板消失
//   只有把 color-mix 本身从产物里去掉，旧内核才会按现代内核的样子渲染。
//
// 动态颜色（--accent / --accent-2 / --c-accent …）随国家、角色在运行时变化，构建期拿不到
// 具体色值，所以由模板里的 tones() 同时给出 `--x-r/g/b` 三个通道变量，这里输出 calc 混色，
// 例如 color-mix(in srgb, var(--accent) 46%, #ffffff) →
//   rgb(calc(var(--accent-r)*0.46 + 137.7), …)。
// 固定色（--ink / --line 等）在构建期直接展开成常数。

const DYN = new Set([
  '--accent',
  '--accent-2',
  '--c-accent',
  '--c',
  '--chip',
  '--dock-accent',
  '--a',
  '--b',
  '--ra',
  '--ink-faint',
])

const STATIC = {
  '--ink': '#eef2f6',
  '--ink-dim': '#8c98a6',
  '--line': '#1d2530',
  '--line-2': '#26303c',
}

function fmtNum(n) {
  const r = Math.round(n * 1000) / 1000
  return String(r === 0 ? 0 : r)
}

function findClose(str, openIdx) {
  let depth = 0
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i]
    if (ch === '(') depth++
    else if (ch === ')') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function splitTop(str) {
  const parts = []
  let depth = 0
  let cur = ''
  for (const ch of str) {
    if (ch === '(') depth++
    else if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim())
      cur = ''
    } else cur += ch
  }
  parts.push(cur.trim())
  return parts
}

function parseConstColor(raw) {
  const s = raw.trim().toLowerCase()
  if (s === 'transparent') return [0, 0, 0, 0]
  if (s === 'currentcolor') return null
  if (s[0] === '#') {
    const h = s.slice(1)
    if (!/^[0-9a-f]+$/.test(h)) return null
    if (h.length === 3 || h.length === 4) {
      const v = [0, 1, 2].map((i) => parseInt(h[i] + h[i], 16))
      return [v[0], v[1], v[2], h.length === 4 ? parseInt(h[3] + h[3], 16) / 255 : 1]
    }
    if (h.length === 6 || h.length === 8) {
      const v = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16))
      return [v[0], v[1], v[2], h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1]
    }
    return null
  }
  const m = /^rgba?\(([^)]+)\)$/.exec(s)
  if (m) {
    const p = m[1]
      .split(/[\s,/]+/)
      .filter(Boolean)
      .map(Number)
    if (p.length < 3 || p.some((n) => !Number.isFinite(n))) return null
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]
  }
  return null
}

function splitWeight(arg) {
  const m = /\s+([\d.]+)%\s*$/.exec(arg)
  if (m) return { color: arg.slice(0, m.index).trim(), pct: Number(m[1]) }
  return { color: arg.trim(), pct: null }
}

// 返回 { ch: [r, g, b] 或 [expr, expr, expr], a: 0..1 }
function resolveColor(raw) {
  const s = raw.trim()
  if (/^color-mix\(/i.test(s)) {
    const open = s.indexOf('(')
    const close = findClose(s, open)
    if (close < 0 || close !== s.length - 1) throw new Error(`无法解析嵌套 color-mix: ${s}`)
    const c = parseConstColor(compileMix(s.slice(open + 1, close)))
    if (!c) throw new Error(`嵌套 color-mix 结果无法解析: ${s}`)
    return { ch: [c[0], c[1], c[2]], a: c[3] }
  }
  // var(--x) 或 var(--x, 回退值)：动态变量忽略回退值（:root 里已给 --x-r/g/b 默认通道），
  // 其余变量优先查 STATIC 表，查不到才用回退值当常数。
  const vm = /^var\(\s*(--[a-z0-9-]+)\s*(?:,\s*([\s\S]+))?\)$/i.exec(s)
  if (vm) {
    const name = vm[1].toLowerCase()
    if (DYN.has(name)) return { ch: [`var(${name}-r)`, `var(${name}-g)`, `var(${name}-b)`], a: 1 }
    if (STATIC[name]) {
      const c = parseConstColor(STATIC[name])
      if (!c) throw new Error(`STATIC 色值非法: ${name}`)
      return { ch: [c[0], c[1], c[2]], a: c[3] }
    }
    if (vm[2]) return resolveColor(vm[2])
    throw new Error(`颜色变量不在白名单: ${name}`)
  }
  const c = parseConstColor(s)
  if (c) return { ch: [c[0], c[1], c[2]], a: c[3] }
  if (/^currentcolor$/i.test(s)) throw new Error('currentColor')
  throw new Error(`无法解析颜色: ${s}`)
}

function compileMix(inner) {
  const args = splitTop(inner)
  if (args.length !== 3) throw new Error(`color-mix 参数数量异常: ${inner}`)
  const space = args[0].replace(/\s+/g, ' ').trim().toLowerCase()
  if (space !== 'in srgb') throw new Error(`不支持的色彩空间: ${space}`)

  const A = splitWeight(args[1])
  const B = splitWeight(args[2])
  let w1
  let w2
  if (A.pct == null && B.pct == null) {
    w1 = 0.5
    w2 = 0.5
  } else if (A.pct == null) {
    w2 = B.pct / 100
    w1 = 1 - w2
  } else if (B.pct == null) {
    w1 = A.pct / 100
    w2 = 1 - w1
  } else {
    const sum = A.pct + B.pct
    w1 = A.pct / sum
    w2 = B.pct / sum
  }

  const ca = resolveColor(A.color)
  const cb = resolveColor(B.color)
  const k1 = ca.a * w1
  const k2 = cb.a * w2
  const alpha = k1 + k2
  if (alpha <= 1e-6) return 'rgba(0, 0, 0, 0)'

  const channel = (i) => {
    const terms = []
    const add = (c, k) => {
      if (k === 0) return
      if (typeof c === 'number') terms.push({ num: c * k, coef: 0, v: null })
      else terms.push({ num: 0, coef: k, v: c })
    }
    add(ca.ch[i], k1)
    add(cb.ch[i], k2)
    const vars = terms.filter((t) => t.v)
    let num = terms.filter((t) => !t.v).reduce((s, t) => s + t.num, 0) / alpha
    num = Math.min(255, Math.max(0, num))
    if (!vars.length) return fmtNum(num)
    const pieces = vars.map((t) => {
      const c = fmtNum(t.coef / alpha)
      return c === '1' ? t.v : `${t.v}*${c}`
    })
    if (vars.length === 1 && pieces[0] === vars[0].v && num === 0) return pieces[0]
    let expr = pieces.join(' + ')
    if (num > 0.0005) expr += ` + ${fmtNum(num)}`
    return `calc(${expr})`
  }

  const r = channel(0)
  const g = channel(1)
  const b = channel(2)
  const a = Math.min(1, Math.max(0, alpha))
  if (a >= 0.999) return `rgb(${r}, ${g}, ${b})`
  return `rgba(${r}, ${g}, ${b}, ${fmtNum(a)})`
}

function rewriteValue(value, onSkip) {
  let out = ''
  let i = 0
  for (;;) {
    const idx = value.indexOf('color-mix(', i)
    if (idx < 0) {
      out += value.slice(i)
      return out
    }
    out += value.slice(i, idx)
    const open = idx + 'color-mix'.length
    const close = findClose(value, open)
    if (close < 0) {
      onSkip('括号不配对')
      return value
    }
    try {
      out += compileMix(value.slice(open + 1, close))
    } catch (e) {
      onSkip(e.message)
      return value
    }
    i = close + 1
  }
}

export default function legacyColorMix() {
  const skipped = new Map()
  return {
    postcssPlugin: 'legacy-color-mix',
    Declaration(decl) {
      if (!decl.value || !decl.value.includes('color-mix(')) return
      decl.value = rewriteValue(decl.value, (reason) => {
        const key = `${reason} · ${decl.prop}`
        skipped.set(key, (skipped.get(key) || 0) + 1)
      })
    },
    OnceExit(root, { result }) {
      for (const [k, n] of skipped) {
        result.warn(`legacy-color-mix 未改写（${n} 处）：${k}`)
      }
    },
  }
}
legacyColorMix.postcss = true
