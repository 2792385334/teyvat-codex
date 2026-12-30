<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { lockScroll } from '../composables/useScrollLock.js'
import { tones } from '../utils/tones.js'

// 档案实景灯箱：点击卡片封面 / 「查看实景」/ 详情层图集缩略图打开。
// 支持左右按钮、键盘 ← →、Home / End、触屏左右滑动、ESC / 点遮罩 / 关闭按钮退出；
// 底部显示图注、署名与来源。层级高于角色档案弹层（z-index 300 > 200）。
const props = defineProps({
  /** 图集条目：{ src, alt, caption, credit, source, focalPoint } */
  items: { type: Array, required: true },
  /** 打开时显示第几张（0 起） */
  start: { type: Number, default: 0 },
  /** 所属实体的名字，作兜底图注与 aria-label */
  title: { type: String, default: '' },
  accent: { type: String, default: '#4fd1a5' },
  accent2: { type: String, default: '#e9c46a' },
})
const emit = defineEmits(['close'])

const clamp = (i) => Math.min(Math.max(0, i), Math.max(0, props.items.length - 1))
const index = ref(clamp(props.start))
const current = computed(() => props.items[index.value] || null)
const total = computed(() => props.items.length)
const closeBtn = ref(null)

watch(
  () => props.start,
  (v) => {
    index.value = clamp(v)
  },
)

function go(step) {
  if (total.value <= 1) return
  index.value = (index.value + step + total.value) % total.value
}
function jump(i) {
  index.value = clamp(i)
}

let prevFocus = null
let unlock = null

function onKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    go(-1)
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    go(1)
  } else if (e.key === 'Home') {
    e.preventDefault()
    jump(0)
  } else if (e.key === 'End') {
    e.preventDefault()
    jump(total.value - 1)
  } else if (e.key === 'Tab') {
    // 灯箱只有关闭、上一张、下一张（及缩略图）几个可聚焦点，Tab 不跑出灯箱
    const root = document.querySelector('.lb-layer')
    if (!root) return
    const list = [...root.querySelectorAll('button:not([disabled])')].filter(
      (el) => el.getClientRects().length > 0,
    )
    if (!list.length) return
    const first = list[0]
    const last = list[list.length - 1]
    const active = document.activeElement
    if (e.shiftKey && (active === first || !root.contains(active))) {
      e.preventDefault()
      last.focus({ preventScroll: true })
    } else if (!e.shiftKey && (active === last || !root.contains(active))) {
      e.preventDefault()
      first.focus({ preventScroll: true })
    }
  }
}

// 触屏左右滑动切换
let touchX = 0
let touchY = 0
let touching = false
function onTouchStart(e) {
  const t = e.changedTouches?.[0]
  if (!t) return
  touchX = t.clientX
  touchY = t.clientY
  touching = true
}
function onTouchEnd(e) {
  if (!touching) return
  touching = false
  const t = e.changedTouches?.[0]
  if (!t) return
  const dx = t.clientX - touchX
  const dy = t.clientY - touchY
  if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1)
}

onMounted(() => {
  prevFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null
  unlock = lockScroll()
  window.addEventListener('keydown', onKeydown)
  nextTick(() => closeBtn.value?.focus({ preventScroll: true }))
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  unlock?.()
  unlock = null
  if (prevFocus && prevFocus.isConnected && typeof prevFocus.focus === 'function') {
    prevFocus.focus({ preventScroll: true })
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="current"
      class="lb-layer"
      :style="tones({ '--accent': accent, '--accent-2': accent2 })"
      role="dialog"
      aria-modal="true"
      :aria-label="`${title || '实景'} 实景图集，第 ${index + 1} 张，共 ${total} 张`"
      @click.self="emit('close')"
    >
      <button
        ref="closeBtn"
        type="button"
        class="lb-close"
        aria-label="关闭图集"
        @click="emit('close')"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M5 5l10 10M15 5 5 15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <div
        class="lb-stage"
        @click.self="emit('close')"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <button
          v-if="total > 1"
          type="button"
          class="lb-nav lb-prev"
          aria-label="上一张"
          @click.stop="go(-1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M15 5l-7 7 7 7"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>

        <Transition name="lb-swap" mode="out-in">
          <img
            :key="index"
            class="lb-img"
            :src="current.src"
            :alt="current.alt || current.caption || title || '实景照片'"
            :style="{ objectPosition: current.focalPoint || '50% 50%' }"
            decoding="async"
            @click.stop
          />
        </Transition>

        <button
          v-if="total > 1"
          type="button"
          class="lb-nav lb-next"
          aria-label="下一张"
          @click.stop="go(1)"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M9 5l7 7-7 7"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>

      <footer class="lb-bar">
        <div class="lb-meta">
          <p class="lb-cap">{{ current.caption || title }}</p>
          <p class="lb-credit">
            <span v-if="current.credit" class="lb-credit-item">{{ current.credit }}</span>
            <span v-if="current.source" class="lb-credit-item lb-src">来源：{{ current.source }}</span>
          </p>
        </div>
        <span class="lb-count" aria-live="polite">{{ index + 1 }} / {{ total }}</span>
      </footer>

      <ul v-if="total > 1" class="lb-thumbs" aria-label="图集缩略图">
        <li v-for="(g, i) in items" :key="g.src + i">
          <button
            type="button"
            class="lb-dot"
            :class="{ 'is-on': i === index }"
            :aria-label="`查看第 ${i + 1} 张：${g.caption || title}`"
            :aria-current="i === index ? 'true' : undefined"
            @click="jump(i)"
          >
            <img :src="g.src" alt="" loading="lazy" decoding="async" />
          </button>
        </li>
      </ul>
    </div>
  </Teleport>
</template>

<style scoped>
.lb-layer {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px 18px 14px;
  background: rgba(3, 6, 9, 0.95);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  font-family: var(--font-sans);
  color: var(--ink);
  animation: lb-fade 0.22s ease both;
}
@keyframes lb-fade {
  from {
    opacity: 0;
  }
}

.lb-close {
  position: absolute;
  top: 14px;
  right: 16px;
  z-index: 4;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--accent-2) 34%, var(--line-2));
  border-radius: 50%;
  background: rgba(9, 14, 19, 0.72);
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}
.lb-close svg {
  width: 16px;
  height: 16px;
}
.lb-close:hover {
  border-color: color-mix(in srgb, var(--accent-2) 76%, transparent);
  background: color-mix(in srgb, var(--accent-2) 16%, rgba(9, 14, 19, 0.8));
  transform: rotate(90deg);
}

.lb-stage {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 1360px;
  min-height: 0;
}
.lb-img {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 22%, var(--line-2));
  background: #070b0f;
  box-shadow: 0 34px 90px -40px rgba(0, 0, 0, 0.95);
}
.lb-swap-enter-active,
.lb-swap-leave-active {
  transition: opacity 0.18s ease, scale 0.18s ease;
}
.lb-swap-enter-from {
  opacity: 0;
  scale: 0.985;
}
.lb-swap-leave-to {
  opacity: 0;
  scale: 1.01;
}

.lb-nav {
  position: absolute;
  z-index: 3;
  top: 50%;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-top: -23px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--accent-2) 36%, var(--line-2));
  border-radius: 50%;
  background: rgba(9, 14, 19, 0.72);
  color: #f4efe2;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}
.lb-nav svg {
  width: 22px;
  height: 22px;
}
.lb-prev {
  left: 6px;
}
.lb-next {
  right: 6px;
}
.lb-nav:hover {
  border-color: color-mix(in srgb, var(--accent-2) 78%, transparent);
  background: color-mix(in srgb, var(--accent-2) 16%, rgba(9, 14, 19, 0.82));
  transform: scale(1.06);
}
.lb-close:focus-visible,
.lb-nav:focus-visible,
.lb-dot:focus-visible {
  outline: 2px solid var(--accent-2);
  outline-offset: 2px;
}

.lb-bar {
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  max-width: 1100px;
  padding: 0 4px;
}
.lb-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.lb-cap {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 19px;
  line-height: 1.35;
  letter-spacing: 0.06em;
  color: #f8ecd2;
}
.lb-credit {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 12px;
  margin: 0;
  font-size: 11px;
  line-height: 1.6;
  letter-spacing: 0.03em;
  color: var(--ink-dim);
}
.lb-src {
  color: var(--ink-faint);
}
.lb-count {
  flex: none;
  padding: 4px 11px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 34%, transparent);
  border-radius: 999px;
  background: rgba(9, 14, 19, 0.66);
  font-family: var(--font-latin);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: color-mix(in srgb, var(--accent-2) 82%, #ffffff);
  white-space: nowrap;
}

.lb-thumbs {
  flex: none;
  display: flex;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
  margin: 0;
  padding: 2px 2px 0;
  overflow-x: auto;
  list-style: none;
  scrollbar-width: none;
}
.lb-thumbs::-webkit-scrollbar {
  display: none;
}
.lb-dot {
  display: block;
  width: 74px;
  aspect-ratio: 16 / 9;
  padding: 0;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent-2) 18%, var(--line-2));
  border-radius: 6px;
  background: #0b141a;
  opacity: 0.52;
  cursor: pointer;
  transition: opacity 0.2s, border-color 0.2s, transform 0.2s;
}
.lb-dot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.lb-dot:hover {
  opacity: 0.86;
}
.lb-dot.is-on {
  border-color: color-mix(in srgb, var(--accent-2) 82%, transparent);
  opacity: 1;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -12px color-mix(in srgb, var(--accent-2) 80%, transparent);
}

@media (max-width: 820px) {
  .lb-layer {
    padding: 54px 0 12px;
    gap: 8px;
  }
  .lb-stage {
    padding: 0 8px;
  }
  .lb-img {
    border-radius: 8px;
  }
  .lb-nav {
    width: 38px;
    height: 38px;
    margin-top: -19px;
  }
  .lb-nav svg {
    width: 18px;
    height: 18px;
  }
  .lb-prev {
    left: 10px;
  }
  .lb-next {
    right: 10px;
  }
  .lb-bar {
    padding: 0 14px;
    align-items: center;
  }
  .lb-cap {
    font-size: 16px;
  }
  .lb-credit {
    font-size: 10.5px;
  }
  .lb-dot {
    width: 58px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lb-layer,
  .lb-close,
  .lb-nav,
  .lb-dot {
    animation: none;
    transition: none;
  }
  .lb-swap-enter-active,
  .lb-swap-leave-active {
    transition: none;
  }
}
</style>
