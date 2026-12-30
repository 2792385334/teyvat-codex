import { reactive } from 'vue'

// 官网「世界」概念页背景音乐（见 CREDITS.md「背景音乐」）
const STORAGE_KEY = 'teyvat:bgm'
const SOURCE = '/assets/audio/teyvat-world.mp3'
// 官网源文件母带较轻（峰值约 -22 dBFS），满音量播放才与官网听感一致
const TARGET_VOLUME = 1
const FADE_IN_MS = 1500
const FADE_OUT_MS = 450

// on：用户意图（是否开启）；playing：此刻是否真的在出声；waiting：已开启但被浏览器拦截，等首次手势
export const bgm = reactive({
  on: true,
  playing: false,
  waiting: false,
})

let audio = null
let starting = false
let queued = false
let gestureBound = false
let fadeRaf = 0
let fadeFrom = 0
let fadeTo = 0
let fadeStart = 0
let fadeDur = 0
let fadeAfter = null

function readPref() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

function savePref(on) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
  } catch {
    /* 隐私模式下忽略 */
  }
}

function cancelFade() {
  if (fadeRaf) {
    cancelAnimationFrame(fadeRaf)
    fadeRaf = 0
  }
  fadeAfter = null
}

function fade(target, ms, after) {
  cancelFade()
  const a = audio
  if (!a) return
  fadeFrom = a.volume
  fadeTo = target
  fadeStart = performance.now()
  fadeDur = Math.max(1, ms)
  fadeAfter = after || null
  const step = (now) => {
    const k = Math.min(1, (now - fadeStart) / fadeDur)
    const eased = 1 - Math.pow(1 - k, 2)
    a.volume = Math.min(1, Math.max(0, fadeFrom + (fadeTo - fadeFrom) * eased))
    if (k < 1) {
      fadeRaf = requestAnimationFrame(step)
    } else {
      fadeRaf = 0
      const fn = fadeAfter
      fadeAfter = null
      fn?.()
    }
  }
  fadeRaf = requestAnimationFrame(step)
}

async function startPlayback() {
  if (!audio || bgm.playing) return
  if (starting) {
    queued = true
    return
  }
  starting = true
  cancelFade()
  audio.volume = 0
  try {
    await audio.play()
    if (!bgm.on) {
      audio.pause()
      return
    }
    bgm.playing = true
    bgm.waiting = false
    fade(TARGET_VOLUME, FADE_IN_MS)
  } catch {
    bgm.playing = false
    bgm.waiting = bgm.on
    if (bgm.on) bindGesture()
  } finally {
    starting = false
    if (queued) {
      queued = false
      if (bgm.on && !bgm.playing) startPlayback()
    }
  }
}

function stopPlayback() {
  const a = audio
  bgm.playing = false
  bgm.waiting = false
  if (!a || a.paused) {
    cancelFade()
    return
  }
  fade(0, FADE_OUT_MS, () => {
    if (!bgm.playing) a.pause()
  })
}

// 自动播放被拦截时，任意一次真实点击 / 按键后补播
function onFirstGesture() {
  if (bgm.playing) {
    unbindGesture()
    return
  }
  if (bgm.on) startPlayback()
}

function bindGesture() {
  if (gestureBound || typeof window === 'undefined') return
  gestureBound = true
  window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true })
  window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true })
  window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true })
}

function unbindGesture() {
  if (!gestureBound) return
  gestureBound = false
  window.removeEventListener('pointerdown', onFirstGesture, { capture: true, passive: true })
  window.removeEventListener('keydown', onFirstGesture, { capture: true, passive: true })
  window.removeEventListener('touchstart', onFirstGesture, { capture: true, passive: true })
}

/** 在 App 挂载时调用一次：建好音频并尝试播放（不自动播放则等首次手势） */
export function initBgm() {
  if (audio || typeof window === 'undefined') return
  bgm.on = readPref()
  audio = new Audio(SOURCE)
  audio.loop = true
  audio.preload = 'auto'
  audio.volume = 0
  audio.addEventListener('error', () => {
    bgm.on = false
    bgm.playing = false
    bgm.waiting = false
    unbindGesture()
  })
  if (!bgm.on) return
  bgm.waiting = true
  startPlayback()
}

/** 右下角音乐按钮：播放中 → 静音；已开启待播 → 立即播；关闭 → 开启并播 */
export function toggleBgm() {
  if (!audio) return
  if (bgm.playing) {
    bgm.on = false
    savePref(false)
    unbindGesture()
    stopPlayback()
    return
  }
  if (bgm.on) {
    startPlayback()
    return
  }
  bgm.on = true
  savePref(true)
  bgm.waiting = true
  startPlayback()
}
