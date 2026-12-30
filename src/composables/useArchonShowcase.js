import { computed, onBeforeUnmount, onMounted, ref, unref, watch } from 'vue'

// 七神「动态 Spine 立绘 ↔ 静态七神立绘」自动交替的节奏（毫秒）
// fade 必须与 archon-showcase.css 里的 --archon-xfade 保持一致（过渡时长）。
export const ARCHON_TIMING = {
  /** Spine 就绪后，静态立绘再停留多久才切到动态（先让玩家看清官方立绘） */
  intro: 1600,
  /** 动态立绘完整停留（动作更多，给得更长） */
  spine: 7200,
  /** 静态七神立绘停留 */
  splash: 5200,
  /** 交叉溶解时长，与 CSS 变量 --archon-xfade 相同 */
  fade: 1100,
}

const reducedMotion = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

/**
 * 神卡代表卡 / 角色档案详情层共用的「双立绘自动交替」状态机。
 * - 起步永远先显示静态七神立绘：Spine 加载期间不空白，加载失败或减弱动态时停在静态图；
 * - Spine 就绪后停留 intro，再循环 动态 spine ↔ 静态 splash；
 * - 页面切到后台、或卡片滚出视口时暂停计时，回来后在当前画面上继续停留；
 * - swapping 只在真正发生切换的过渡窗口内置真，用来触发一次元素辉光（archon-bloom）。
 */
export function useArchonShowcase({ enabled, target } = {}) {
  const spineReady = ref(false)
  const phase = ref('splash') // 'splash' | 'spine'
  const swapping = ref(false)

  let timer = 0
  let pulseTimer = 0
  let io = null
  let observed = null
  let disposed = false
  let inView = true
  let pageVisible = typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'

  const canSwap = computed(() => Boolean(unref(enabled)) && spineReady.value && !reducedMotion())
  const isSpine = computed(() => canSwap.value && phase.value === 'spine')
  const isSwapping = computed(() => swapping.value && canSwap.value)

  function clearTimer() {
    if (timer) clearTimeout(timer)
    timer = 0
  }

  function clearPulse() {
    if (pulseTimer) clearTimeout(pulseTimer)
    pulseTimer = 0
    swapping.value = false
  }

  function arm(delay) {
    clearTimer()
    if (!canSwap.value || !inView || !pageVisible) return
    timer = window.setTimeout(tick, delay)
  }

  function pulse() {
    if (pulseTimer) clearTimeout(pulseTimer)
    swapping.value = false
    // 隔一帧再点亮：确保上一次的动画类已经摘下，同一次过渡能重新播放光晕
    requestAnimationFrame(() => {
      if (disposed || !canSwap.value) return
      swapping.value = true
      pulseTimer = window.setTimeout(() => {
        swapping.value = false
        pulseTimer = 0
      }, ARCHON_TIMING.fade + 500)
    })
  }

  function tick() {
    timer = 0
    if (!canSwap.value) return
    phase.value = phase.value === 'spine' ? 'splash' : 'spine'
    pulse()
    arm(phase.value === 'spine' ? ARCHON_TIMING.spine : ARCHON_TIMING.splash)
  }

  function settle() {
    clearTimer()
    if (!canSwap.value) return
    arm(phase.value === 'spine' ? ARCHON_TIMING.spine : ARCHON_TIMING.intro)
  }

  watch(canSwap, (ok) => {
    if (!ok) {
      phase.value = 'splash'
      clearTimer()
      clearPulse()
      return
    }
    settle()
  })

  function onReady() {
    spineReady.value = true
  }
  function onFail() {
    spineReady.value = false
  }

  function onVisibility() {
    pageVisible = document.visibilityState !== 'hidden'
    if (pageVisible) settle()
    else clearTimer()
  }

  function observe(el) {
    if (observed === el) return
    io?.disconnect()
    io = null
    observed = el || null
    if (!el || typeof IntersectionObserver === 'undefined') {
      inView = true
      return
    }
    io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        inView = entry ? entry.isIntersecting : true
        if (inView) settle()
        else clearTimer()
      },
      { threshold: 0.12 },
    )
    io.observe(el)
  }

  onMounted(() => {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibility)
      pageVisible = document.visibilityState !== 'hidden'
    }
    const el = target && typeof target === 'object' && 'value' in target ? target.value : target
    if (el) observe(el)
  })

  onBeforeUnmount(() => {
    disposed = true
    clearTimer()
    clearPulse()
    io?.disconnect()
    io = null
    if (typeof document !== 'undefined') document.removeEventListener('visibilitychange', onVisibility)
  })

  return {
    spineReady,
    canSwap,
    isSpine,
    isSwapping,
    onReady,
    onFail,
  }
}
