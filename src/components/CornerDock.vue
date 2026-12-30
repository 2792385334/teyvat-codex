<script setup>
import { computed } from 'vue'
import { autoScroll, toggleAutoScroll } from '../composables/useAutoScroll.js'
import { bgm, toggleBgm } from '../composables/useBgm.js'
import { tones } from '../utils/tones.js'

defineProps({
  accent: { type: String, default: '#e0b25c' },
})

const scrollTip = computed(() => {
  if (!autoScroll.on) return '开启自动慢滚'
  if (autoScroll.atEnd) return '已滚到底 · 从头再来'
  if (autoScroll.held) return '手动滚动中 · 点击关闭自动滚动'
  return '自动慢滚中 · 点击关闭'
})
const scrollAction = computed(() => {
  if (!autoScroll.on) return '开启自动慢滚'
  if (autoScroll.atEnd) return '回到顶部并重新开始自动慢滚'
  return '关闭自动慢滚'
})

const musicTip = computed(() => (bgm.playing ? '官网音乐 · 点击静音' : '官网音乐 · 点击播放'))
const musicAction = computed(() => (bgm.playing ? '静音官网背景音乐' : '播放官网背景音乐'))
</script>

<template>
  <div
    class="dock"
    role="group"
    aria-label="自动滚动与背景音乐"
    :style="tones({ '--dock-accent': accent })"
  >
    <button
      v-if="autoScroll.available"
      type="button"
      class="dock-btn dock-scroll"
      :class="{
        'is-on': autoScroll.on && !autoScroll.atEnd,
        'is-held': autoScroll.held && autoScroll.on && !autoScroll.atEnd,
        'is-off': !autoScroll.on,
        'is-end': autoScroll.atEnd,
      }"
      :aria-pressed="autoScroll.on && !autoScroll.atEnd"
      :aria-label="scrollAction"
      :data-tip="scrollTip"
      @click="toggleAutoScroll"
    >
      <svg v-if="autoScroll.atEnd" class="ico" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5.6 12.2a6.5 6.5 0 1 1 1.9 4.6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
        />
        <path
          d="M5.6 8.6v3.8h3.8"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <svg v-else class="ico" viewBox="0 0 24 24" aria-hidden="true">
        <rect
          x="7.4"
          y="3.4"
          width="9.2"
          height="17.2"
          rx="4.6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.35"
        />
        <circle class="wheel-dot" cx="12" cy="8" r="1.35" fill="currentColor" />
        <path
          v-if="!autoScroll.on"
          d="M4.8 4.4 19.2 19.6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
    </button>

    <button
      type="button"
      class="dock-btn dock-music"
      :class="{ 'is-on': bgm.playing, 'is-wait': bgm.on && !bgm.playing }"
      :aria-pressed="bgm.playing"
      :aria-label="musicAction"
      :data-tip="musicTip"
      @click="toggleBgm"
    >
      <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4.2 9.6h3.1L11.6 6v12l-4.3-3.6H4.2z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
        <g v-if="bgm.playing" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path class="wave w1" d="M14.4 9.2a4 4 0 0 1 0 5.6" />
          <path class="wave w2" d="M16.9 6.9a7.4 7.4 0 0 1 0 10.2" />
        </g>
        <path
          v-else
          d="M4.4 4.2 19.6 19.8"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
/* 右下角小控件：平时低对比、贴近边缘，悬停或键盘聚焦时才清晰起来 */
.dock {
  position: fixed;
  z-index: 80;
  right: clamp(10px, 2vw, 22px);
  bottom: clamp(10px, 2.4vh, 22px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0.52;
  transition: opacity 0.3s ease;
}
.dock:hover,
.dock:focus-within {
  opacity: 1;
}
@media (hover: none) {
  .dock {
    opacity: 0.78;
  }
}

.dock-btn {
  position: relative;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 50%;
  background: rgba(9, 13, 18, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: rgba(233, 238, 244, 0.56);
  cursor: pointer;
  transition:
    color 0.25s ease,
    border-color 0.25s ease,
    background-color 0.25s ease,
    box-shadow 0.25s ease;
}
.dock-btn:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.2);
  background: rgba(12, 17, 24, 0.62);
}
.dock-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--dock-accent) 80%, #ffffff);
  outline-offset: 3px;
  color: #fff;
}
.dock-btn.is-on {
  color: color-mix(in srgb, var(--dock-accent) 72%, #ffffff);
  border-color: color-mix(in srgb, var(--dock-accent) 36%, transparent);
  background: color-mix(in srgb, var(--dock-accent) 9%, rgba(9, 13, 18, 0.5));
  box-shadow: 0 0 16px -7px color-mix(in srgb, var(--dock-accent) 80%, transparent);
}
.dock-btn.is-held.is-on {
  color: color-mix(in srgb, var(--dock-accent) 48%, rgba(233, 238, 244, 0.72));
  box-shadow: none;
}

.ico {
  display: block;
  width: 16px;
  height: 16px;
  overflow: visible;
}

/* 自动慢滚：滚轮小点的下滑动画；挂起时定格，关闭时静止 */
.wheel-dot {
  animation: dock-wheel 1.9s cubic-bezier(0.45, 0, 0.2, 1) infinite;
}
.is-held .wheel-dot {
  animation: none;
  opacity: 0.7;
  transform: translateY(2.6px);
}
.is-off .wheel-dot {
  animation: none;
  opacity: 0.55;
}
@keyframes dock-wheel {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.45;
  }
  20% {
    opacity: 1;
  }
  58% {
    transform: translateY(5.2px);
    opacity: 1;
  }
  78% {
    transform: translateY(5.2px);
    opacity: 0;
  }
}

/* 音乐：出声时声波交替呼吸；等待首次手势时图标轻轻闪动 */
.wave {
  animation: dock-wave 2.2s ease-in-out infinite;
}
.w2 {
  animation-delay: 0.32s;
}
@keyframes dock-wave {
  0%,
  100% {
    opacity: 0.25;
  }
  50% {
    opacity: 1;
  }
}
.is-wait .ico {
  animation: dock-wait 2.2s ease-in-out infinite;
}
@keyframes dock-wait {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}

/* 悬停/聚焦时在按钮左侧浮出小字提示 */
.dock-btn::after {
  content: attr(data-tip);
  position: absolute;
  top: 50%;
  right: calc(100% + 9px);
  transform: translate(4px, -50%);
  padding: 4px 9px;
  border-radius: 6px;
  background: rgba(8, 12, 17, 0.74);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  font-size: 11px;
  line-height: 1.5;
  letter-spacing: 0.1em;
  white-space: nowrap;
  color: rgba(238, 242, 246, 0.86);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.dock-btn:hover::after,
.dock-btn:focus-visible::after {
  opacity: 1;
  transform: translate(0, -50%);
}
@media (hover: none) {
  .dock-btn::after {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dock,
  .dock-btn,
  .dock-btn::after {
    transition: none;
  }
  .wheel-dot,
  .wave,
  .is-wait .ico {
    animation: none;
  }
}
</style>
