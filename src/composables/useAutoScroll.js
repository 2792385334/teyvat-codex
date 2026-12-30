import { reactive } from 'vue'

// 七国专题页的自动慢滚：进入页面后自动向下慢滚，右下角可关闭；手动滚动会短暂让路后再接着滚
const PREF_KEY = 'teyvat:autoscroll'
const HOLD_MS = 3800
const START_DELAY = 1300

export const autoScroll = reactive({
  available: false, // 当前是否在国家专题页
  on: true, // 用户开关（持久化）
  running: false, // 此刻正在自动滚动
  held: false, // 被手动滚动暂时挂起
  atEnd: false, // 已滚到页底
})

let raf = 0
let glideRaf = 0
let lastTs = 0
let carry = 0
let holdUntil = 0
let startTimer = 0
let glideTimer = 0
let listening = false

function readPref() {
  try {
    return localStorage.getItem(PREF_KEY) !== 'off'
  } catch {
    return true
  }
}

function savePref(on) {
  try {
    localStorage.setItem(PREF_KEY, on ? 'on' : 'off')
  } catch {
    /* 隐私模式下忽略 */
  }
}

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

// 慢速：约 16–26 px/s，随视口高度微调
function speed() {
  return Math.max(16, Math.min(26, window.innerHeight * 0.028))
}

function shouldRun() {
  return autoScroll.available && autoScroll.on && !autoScroll.atEnd
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(frame)
}

function stopLoop() {
  if (raf) {
    cancelAnimationFrame(raf)
    raf = 0
  }
  lastTs = 0
  carry = 0
}

function finish() {
  stopLoop()
  autoScroll.running = false
  autoScroll.held = false
  autoScroll.atEnd = true
}

function frame(ts) {
  raf = 0
  if (!shouldRun()) return
  if (document.hidden) {
    lastTs = 0
    schedule()
    return
  }
  const now = performance.now()
  if (now < holdUntil) {
    autoScroll.held = true
    autoScroll.running = false
    schedule()
    return
  }
  if (autoScroll.held) {
    autoScroll.held = false
    lastTs = 0
    carry = 0
  }
  autoScroll.running = true
  if (!lastTs) lastTs = ts
  // 低帧率（首屏加载、软件渲染）时也保持设定速度；上限 200ms 防止切回标签页时突跳
  const dt = Math.min(200, ts - lastTs)
  lastTs = ts
  carry += (speed() * dt) / 1000
  const px = Math.floor(carry)
  if (px > 0) {
    carry -= px
    const y = window.scrollY
    const max = maxScroll()
    if (y >= max - 0.5) {
      finish()
      return
    }
    window.scrollTo({ top: Math.min(max, y + px), left: window.scrollX, behavior: 'instant' })
    if (window.scrollY >= max - 0.5) {
      finish()
      return
    }
  }
  schedule()
}

const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Spacebar', 'Home', 'End'])

// 滚轮 / 触屏 / 方向键等手动滚动：自动慢滚先让路，停手一会儿再接着走
function onScrollIntent(e) {
  if (!shouldRun()) return
  if (e.type === 'keydown') {
    if (!SCROLL_KEYS.has(e.key) || e.ctrlKey || e.metaKey || e.altKey) return
  }
  lastTs = 0
  carry = 0
  holdUntil = performance.now() + HOLD_MS
  autoScroll.held = true
  autoScroll.running = false
  schedule()
}

function bindListeners() {
  if (listening || typeof window === 'undefined') return
  listening = true
  const passive = { passive: true }
  window.addEventListener('wheel', onScrollIntent, passive)
  window.addEventListener('touchstart', onScrollIntent, passive)
  window.addEventListener('touchmove', onScrollIntent, passive)
  window.addEventListener('keydown', onScrollIntent)
}

function unbindListeners() {
  if (!listening) return
  listening = false
  window.removeEventListener('wheel', onScrollIntent, { passive: true })
  window.removeEventListener('touchstart', onScrollIntent, { passive: true })
  window.removeEventListener('touchmove', onScrollIntent, { passive: true })
  window.removeEventListener('keydown', onScrollIntent)
}

function clearTimers() {
  if (startTimer) {
    clearTimeout(startTimer)
    startTimer = 0
  }
  if (glideTimer) {
    clearTimeout(glideTimer)
    glideTimer = 0
  }
  if (glideRaf) {
    cancelAnimationFrame(glideRaf)
    glideRaf = 0
  }
}

function begin(delay = 0) {
  if (!shouldRun()) return
  if (delay > 0) {
    if (startTimer) clearTimeout(startTimer)
    startTimer = setTimeout(() => {
      startTimer = 0
      if (shouldRun()) {
        lastTs = 0
        schedule()
      }
    }, delay)
    return
  }
  lastTs = 0
  schedule()
}

// 到底后点按钮：自己缓动回顶部再重新开始（不用原生 smooth，免得和逐帧滚动打架）
function restartFromTop() {
  clearTimers()
  stopLoop()
  autoScroll.atEnd = false
  autoScroll.running = false
  autoScroll.held = false
  holdUntil = 0
  const from = window.scrollY
  if (from <= 1) {
    begin()
    return
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    window.scrollTo(0, 0)
    begin()
    return
  }
  const ms = Math.max(360, Math.min(880, from / 12))
  const t0 = performance.now()
  const step = (now) => {
    const k = Math.min(1, (now - t0) / ms)
    const eased = 1 - Math.pow(1 - k, 3)
    window.scrollTo(0, Math.round(from * (1 - eased)))
    if (k < 1) {
      glideRaf = requestAnimationFrame(step)
    } else {
      glideRaf = 0
      if (shouldRun()) {
        lastTs = 0
        schedule()
      }
    }
  }
  glideRaf = requestAnimationFrame(step)
}

// 当前挂载持有者：页面切换采用「新旧页同帧挂载/卸载」时，新旧两页会短暂共存，
// 旧页延迟卸载若直接 detach 会把新页的自动慢滚关掉，所以用 token 只允许当前持有者卸载。
let activeToken = null

/** 国家专题页挂载时调用；返回本次挂载的 token，卸载时传回 detachAutoScroll(token) */
export function attachAutoScroll() {
  if (typeof window === 'undefined') return null
  clearTimers()
  stopLoop()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  autoScroll.available = true
  autoScroll.atEnd = false
  autoScroll.held = false
  autoScroll.running = false
  autoScroll.on = readPref() && !reduce
  holdUntil = 0
  bindListeners()
  if (autoScroll.on) begin(START_DELAY)
  const token = {}
  activeToken = token
  return token
}

/** 国家专题页卸载时调用（传 attachAutoScroll 返回的 token；被新页顶替的旧页调用会被忽略） */
export function detachAutoScroll(token) {
  if (token && activeToken && token !== activeToken) return
  if (!token || token === activeToken) activeToken = null
  clearTimers()
  stopLoop()
  unbindListeners()
  autoScroll.available = false
  autoScroll.running = false
  autoScroll.held = false
  autoScroll.atEnd = false
}

/**
 * 交互触发的程序化滚动（如点击地图节点滚到对应地标卡）前调用：
 * 让自动慢滚暂停一会儿，避免逐帧 scrollTo 把平滑滚动顶掉；停手后照常接续。
 */
export function holdAutoScroll(ms = HOLD_MS) {
  if (!shouldRun()) return
  holdUntil = performance.now() + ms
  lastTs = 0
  carry = 0
  autoScroll.held = true
  autoScroll.running = false
}

/** 右下角自动滚动按钮 */
export function toggleAutoScroll() {
  if (!autoScroll.available) return
  if (!autoScroll.on) {
    // 开启（若本来就在页底，则从头再滚）
    autoScroll.on = true
    savePref(true)
    if (autoScroll.atEnd) restartFromTop()
    else begin()
    return
  }
  if (autoScroll.atEnd) {
    // 已滚到底：从头再来
    restartFromTop()
    return
  }
  // 正在滚或被手动挂起：关闭，并记住选择
  autoScroll.on = false
  savePref(false)
  clearTimers()
  stopLoop()
  autoScroll.running = false
  autoScroll.held = false
}
