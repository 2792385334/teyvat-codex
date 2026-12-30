<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { countries } from '../data/countries.js'
import { worldArt, worldIntro } from '../data/worldShowcase.js'
import { tones } from '../utils/tones.js'

const reduce =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 七国按总表顺序合并：国家主色 + 城景 / 纹章 / 区域志
const slides = computed(() =>
  countries.map((c) => ({ ...c, ...(worldArt[c.slug] ?? {}) })),
)
const total = computed(() => slides.value.length)

const track = ref(null)
const root = ref(null)
const active = ref(0) // 0 为序章，1..7 对应七国

let io = null
let scrollLock = 0
let wheelLock = 0

function slideTop(n) {
  const el = track.value?.querySelectorAll('.slide')[n]
  return el ? el.offsetTop : n * (track.value?.clientHeight || 0)
}

function go(target) {
  const n = Math.max(0, Math.min(total.value, Math.round(target)))
  if (!track.value || n === active.value) return
  active.value = n
  scrollLock = performance.now() + 780
  track.value.scrollTo({
    top: slideTop(n),
    behavior: reduce ? 'auto' : 'smooth',
  })
}

function onWheel(e) {
  e.preventDefault()
  const now = performance.now()
  if (now < wheelLock) return
  const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
  if (Math.abs(d) < 3) return
  wheelLock = now + 840
  go(active.value + (d > 0 ? 1 : -1))
}

function onKey(e) {
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault()
    go(active.value + 1)
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault()
    go(active.value - 1)
  } else if (e.key === 'Home') {
    e.preventDefault()
    go(0)
  } else if (e.key === 'End') {
    e.preventDefault()
    go(total.value)
  }
}

// 触屏滑动交给原生 scroll-snap，用 IntersectionObserver 反查当前屏
function onIntersect(entries) {
  if (performance.now() < scrollLock) return
  for (const en of entries) {
    if (en.isIntersecting && en.intersectionRatio >= 0.55) {
      active.value = Number(en.target.dataset.index)
      break
    }
  }
}

function onResize() {
  if (!track.value) return
  scrollLock = performance.now() + 300
  track.value.scrollTo({ top: slideTop(active.value), behavior: 'auto' })
}

onMounted(() => {
  const el = track.value
  if (!el) return
  el.scrollTop = 0
  io = new IntersectionObserver(onIntersect, { root: el, threshold: [0.55] })
  el.querySelectorAll('.slide').forEach((s) => io.observe(s))
  window.addEventListener('resize', onResize)
  root.value?.focus({ preventScroll: true })
})

onBeforeUnmount(() => {
  io?.disconnect()
  io = null
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    ref="root"
    class="world"
    tabindex="-1"
    role="region"
    aria-label="提瓦特世界巡礼"
    @keydown="onKey"
  >
    <header class="world-bar">
      <!-- 首页：站名只作标识，不再可点 -->
      <div class="bar-brand">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.6 14.3 9.7 21.4 12 14.3 14.3 12 21.4 9.7 14.3 2.6 12 9.7 9.7Z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.1"
            stroke-linejoin="round"
          />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
        <span>提瓦特 · 七国志</span>
      </div>

      <!-- 首页不需要「返回」按钮：右上只留栏目标识 -->
      <p class="bar-mid" aria-hidden="true">序章 · 七国总览</p>
    </header>

    <div ref="track" class="track" @wheel="onWheel">
      <!-- 序章：提瓦特大陆 -->
      <section
        class="slide intro"
        :class="{ 'is-active': active === 0 }"
        data-index="0"
        aria-label="序章：提瓦特大陆"
      >
        <span class="intro-sky" aria-hidden="true"></span>
        <span class="intro-veil" aria-hidden="true"></span>

        <div class="intro-body">
          <div class="orbit" aria-hidden="true">
            <span
              v-for="(r, i) in slides"
              :key="r.slug"
              class="orbit-crest"
              :style="
                tones({
                  '--i': i,
                  '--n': slides.length,
                  '--c': r.accent,
                  '--crest': `url(${r.emblem})`,
                })
              "
            ></span>
          </div>

          <p class="intro-kicker rv" :style="{ '--d': 0.05 }">{{ worldIntro.kicker }}</p>
          <h1 class="intro-title rv" :style="{ '--d': 0.14 }">{{ worldIntro.title }}</h1>
          <p class="intro-en rv" :style="{ '--d': 0.22 }">{{ worldIntro.en }}</p>
          <span class="intro-rule rv" :style="{ '--d': 0.26 }" aria-hidden="true">
            <i></i><b></b><i></i>
          </span>
          <div class="intro-lines rv" :style="{ '--d': 0.32 }">
            <p v-for="l in worldIntro.lines" :key="l">{{ l }}</p>
          </div>

          <button
            type="button"
            class="detail-btn rv"
            :style="tones({ '--d': 0.44, '--accent': '#e9c46a' })"
            @click="go(1)"
          >
            <span class="diamond" aria-hidden="true">
              <svg viewBox="0 0 56 56" fill="none">
                <path d="M28 4 52 28 28 52 4 28Z" stroke="currentColor" stroke-width="1.4" />
                <path d="M28 11 45 28 28 45 11 28Z" stroke="currentColor" stroke-width="1" opacity=".62" />
                <path d="M28 20 36 28 28 36 20 28Z" fill="currentColor" />
              </svg>
            </span>
            <span class="detail-label">{{ worldIntro.cta }}</span>
          </button>
        </div>

        <div class="scroll-hint" aria-hidden="true">
          <span class="hint-diamond"></span>
          <span class="hint-text">Scroll</span>
        </div>
      </section>

      <!-- 七国 -->
      <section
        v-for="(r, i) in slides"
        :key="r.slug"
        class="slide place"
        :class="{ 'is-active': active === i + 1 }"
        :data-index="i + 1"
        :style="
          tones({
            '--accent': r.accent,
            '--accent-2': r.accent2,
            '--pos': r.pos || '50% 50%',
            '--mpos': r.mpos || '50% 50%',
          })
        "
        :aria-label="`${r.name} · ${r.en}`"
      >
        <picture class="slide-pic">
          <source media="(max-width: 820px)" :srcset="r.mbg" />
          <img
            class="slide-bg"
            :src="r.bg"
            :alt="`${r.name} · 官方城景`"
            :loading="i === 0 ? 'eager' : 'lazy'"
            decoding="async"
          />
        </picture>
        <span class="slide-veil" aria-hidden="true"></span>

        <span class="place-rail-text" aria-hidden="true">{{ r.en }}</span>
        <span class="place-no" aria-hidden="true"><b>0{{ i + 1 }}</b> / 0{{ total }}</span>

        <div class="place-body">
          <span
            class="place-crest rv"
            :style="{ '--d': 0.05, '--crest': `url(${r.emblem})` }"
            aria-hidden="true"
          ></span>

          <div class="name-row">
            <span class="wing wing-l" aria-hidden="true">
              <span class="wing-in">
                <svg class="wing-svg" viewBox="0 0 300 16" fill="none">
                  <path d="M4 8H204" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
                  <path d="M213 4.2 216.8 8 213 11.8 209.2 8Z" fill="currentColor" />
                  <path d="M228 8H270" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
                  <path d="M282 3.4 286.6 8 282 12.6 277.4 8Z" fill="currentColor" />
                  <circle cx="293" cy="8" r="1.5" fill="currentColor" opacity=".75" />
                </svg>
              </span>
            </span>
            <h2 class="place-name rv" :style="{ '--d': 0.16 }">{{ r.name }}</h2>
            <span class="wing wing-r" aria-hidden="true">
              <span class="wing-in">
                <svg class="wing-svg" viewBox="0 0 300 16" fill="none">
                  <path d="M4 8H204" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
                  <path d="M213 4.2 216.8 8 213 11.8 209.2 8Z" fill="currentColor" />
                  <path d="M228 8H270" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
                  <path d="M282 3.4 286.6 8 282 12.6 277.4 8Z" fill="currentColor" />
                  <circle cx="293" cy="8" r="1.5" fill="currentColor" opacity=".75" />
                </svg>
              </span>
            </span>
          </div>

          <p class="place-meta rv" :style="{ '--d': 0.26 }">
            <span class="meta-en">{{ r.en }}</span>
            <i class="meta-dot" aria-hidden="true"></i>
            <span>{{ r.element }}元素</span>
            <i class="meta-dot" aria-hidden="true"></i>
            <span class="meta-en">{{ r.elementEn }}</span>
            <i class="meta-dot" aria-hidden="true"></i>
            <span>{{ r.epithet }}</span>
          </p>

          <p class="place-sub rv" :style="{ '--d': 0.34 }">{{ r.sub }}</p>
          <p class="place-text rv" :style="{ '--d': 0.42 }">{{ r.body }}</p>

          <RouterLink
            class="detail-btn rv"
            :style="{ '--d': 0.54 }"
            :to="`/${r.slug}`"
            :aria-label="`进入${r.name}专题页`"
          >
            <span class="diamond" aria-hidden="true">
              <svg viewBox="0 0 56 56" fill="none">
                <path d="M28 4 52 28 28 52 4 28Z" stroke="currentColor" stroke-width="1.4" />
                <path d="M28 11 45 28 28 45 11 28Z" stroke="currentColor" stroke-width="1" opacity=".62" />
                <path d="M28 20 36 28 28 36 20 28Z" fill="currentColor" />
              </svg>
            </span>
            <span class="detail-label">进入{{ r.name }}</span>
          </RouterLink>
        </div>
      </section>
    </div>

    <!-- 右侧进度轨 -->
    <nav class="rail" aria-label="巡礼进度">
      <button
        type="button"
        class="rail-item"
        :class="{ 'is-on': active === 0 }"
        :aria-current="active === 0 ? 'true' : undefined"
        aria-label="序章 · 提瓦特大陆"
        @click="go(0)"
      >
        <span class="rail-label">序章</span>
        <span class="rail-mark rail-mark--star" aria-hidden="true"></span>
      </button>
      <button
        v-for="(r, i) in slides"
        :key="r.slug"
        type="button"
        class="rail-item"
        :class="{ 'is-on': active === i + 1 }"
        :style="tones({ '--ra': r.accent })"
        :aria-current="active === i + 1 ? 'true' : undefined"
        :aria-label="`${r.name} · 第 ${i + 1} 站`"
        @click="go(i + 1)"
      >
        <span class="rail-label">{{ r.name }}</span>
        <span class="rail-mark" aria-hidden="true"></span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
.world {
  position: fixed;
  inset: 0;
  z-index: 40;
  overflow: hidden;
  background: #04070c;
  color: #f4f1ea;
  outline: none;
}

.track {
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-snap-type: y mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.track::-webkit-scrollbar {
  display: none;
}

.slide {
  position: relative;
  height: 100%;
  min-height: 100%;
  overflow: hidden;
  isolation: isolate;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: grid;
  place-items: center;
}

/* ── 入场（随当前屏激活） ── */
.rv {
  opacity: 0;
  translate: 0 24px;
  transition:
    opacity 0.95s ease,
    translate 1s cubic-bezier(0.2, 0.75, 0.2, 1);
  transition-delay: calc(var(--d, 0) * 1s);
}
.is-active .rv {
  opacity: 1;
  translate: 0 0;
}

/* ── 顶部条 ── */
.world-bar {
  position: absolute;
  z-index: 30;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px clamp(18px, 3vw, 38px) 34px;
  background: linear-gradient(180deg, rgba(3, 6, 11, 0.72) 0%, rgba(3, 6, 11, 0.28) 55%, transparent 100%);
  pointer-events: none;
}
.world-bar > * {
  pointer-events: auto;
}
.bar-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #f4f1ea;
  cursor: default;
  user-select: none;
}
.bar-brand svg {
  width: 20px;
  height: 20px;
  flex: none;
  color: #e0b25c;
  animation: mark-turn 60s linear infinite;
  filter: drop-shadow(0 0 8px rgba(224, 178, 92, 0.45));
}
.bar-brand span {
  font-family: var(--font-display);
  font-size: 16px;
  letter-spacing: 0.16em;
}
.bar-mid {
  margin: 0;
  font-family: var(--font-latin);
  font-size: 11px;
  letter-spacing: 0.28em;
  color: rgba(255, 255, 255, 0.72);
}
/* ── 序章 ── */
.intro {
  --ring: min(74vmin, 700px);
  --cs: clamp(30px, 5vmin, 48px);
  --accent: #e9c46a;
  --accent-r: 233;
  --accent-g: 196;
  --accent-b: 106;
}
.intro-sky {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(1.6px 1.6px at 12% 22%, rgba(255, 255, 255, 0.8), transparent 100%),
    radial-gradient(1.2px 1.2px at 24% 72%, rgba(255, 255, 255, 0.55), transparent 100%),
    radial-gradient(1.8px 1.8px at 33% 14%, rgba(214, 228, 255, 0.8), transparent 100%),
    radial-gradient(1.2px 1.2px at 44% 84%, rgba(255, 255, 255, 0.45), transparent 100%),
    radial-gradient(1.5px 1.5px at 58% 10%, rgba(255, 255, 255, 0.6), transparent 100%),
    radial-gradient(1.3px 1.3px at 66% 78%, rgba(214, 228, 255, 0.55), transparent 100%),
    radial-gradient(1.8px 1.8px at 78% 26%, rgba(255, 255, 255, 0.75), transparent 100%),
    radial-gradient(1.1px 1.1px at 86% 66%, rgba(255, 255, 255, 0.5), transparent 100%),
    radial-gradient(1.4px 1.4px at 92% 16%, rgba(255, 255, 255, 0.6), transparent 100%),
    radial-gradient(1px 1px at 8% 58%, rgba(255, 255, 255, 0.5), transparent 100%),
    radial-gradient(46% 38% at 20% 26%, rgba(64, 104, 170, 0.26), transparent 72%),
    radial-gradient(40% 34% at 82% 74%, rgba(124, 100, 190, 0.2), transparent 72%),
    radial-gradient(56% 46% at 50% 48%, rgba(36, 62, 104, 0.5), transparent 74%),
    linear-gradient(180deg, #050811 0%, #091322 46%, #060a12 100%);
}
.intro-veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    radial-gradient(72% 58% at 50% 50%, rgba(4, 8, 14, 0.42), transparent 74%),
    linear-gradient(180deg, rgba(3, 6, 11, 0.5) 0%, transparent 18%, transparent 80%, rgba(3, 6, 11, 0.72) 100%);
  pointer-events: none;
}

.intro-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(760px, 100% - 44px);
  padding: 70px 0 54px;
  text-align: center;
}

.orbit {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
}
.orbit::before {
  content: '';
  position: absolute;
  width: var(--ring);
  height: var(--ring);
  border-radius: 50%;
  border: 1px solid rgba(206, 220, 245, 0.1);
  box-shadow:
    inset 0 0 100px rgba(96, 140, 220, 0.08),
    0 0 80px rgba(80, 120, 200, 0.06);
}
.orbit::after {
  content: '';
  position: absolute;
  width: calc(var(--ring) - 64px);
  height: calc(var(--ring) - 64px);
  border-radius: 50%;
  border: 1px dashed rgba(206, 220, 245, 0.09);
  animation: orbit-spin 180s linear infinite;
}
.orbit-crest {
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--cs);
  height: var(--cs);
  margin: calc(var(--cs) / -2);
  background: linear-gradient(180deg, rgba(255, 252, 242, 0.95), rgba(204, 216, 240, 0.66));
  -webkit-mask: var(--crest) center / contain no-repeat;
  mask: var(--crest) center / contain no-repeat;
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--c) 55%, transparent));
  opacity: 0.8;
  transform: rotate(calc(var(--i) * 360deg / var(--n))) translateY(calc(var(--ring) / -2))
    rotate(calc(var(--i) * -360deg / var(--n)));
  animation: crest-bob 7s ease-in-out infinite;
  animation-delay: calc(var(--i) * -1.1s);
}
@keyframes orbit-spin {
  to {
    rotate: 360deg;
  }
}
@keyframes crest-bob {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -7px;
  }
}

.intro-kicker {
  margin: 0;
  font-family: var(--font-latin);
  font-size: 11px;
  letter-spacing: 0.42em;
  color: #e9c46a;
  text-shadow: 0 0 18px rgba(233, 196, 106, 0.45);
}
.intro-title {
  margin: 14px 0 0;
  padding-left: 0.12em;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(54px, 9.4vmin, 104px);
  letter-spacing: 0.12em;
  line-height: 1.04;
  color: transparent;
  background: linear-gradient(180deg, #ffffff 14%, #f6e7c4 58%, #e2b96a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 0 34px rgba(226, 185, 106, 0.34)) drop-shadow(0 4px 0 rgba(3, 6, 10, 0.5));
}
.intro-en {
  margin: 10px 0 0;
  font-family: var(--font-latin);
  font-size: 11px;
  letter-spacing: 0.62em;
  text-transform: uppercase;
  color: rgba(236, 226, 204, 0.62);
}
.intro-rule {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  color: rgba(233, 196, 106, 0.7);
}
.intro-rule i {
  width: clamp(46px, 9vw, 96px);
  height: 1px;
  background: linear-gradient(90deg, transparent, currentColor);
}
.intro-rule i:last-child {
  background: linear-gradient(90deg, currentColor, transparent);
}
.intro-rule b {
  width: 7px;
  height: 7px;
  rotate: 45deg;
  background: currentColor;
  box-shadow: 0 0 10px rgba(233, 196, 106, 0.7);
}
.intro-lines {
  margin-top: clamp(14px, 2.6vh, 24px);
  max-width: 680px;
}
.intro-lines p {
  margin: 0;
  font-size: clamp(13px, 1.5vmin + 6px, 15px);
  line-height: 2;
  letter-spacing: 0.05em;
  color: rgba(240, 240, 245, 0.84);
  text-shadow: 0 1px 12px rgba(3, 8, 14, 0.9);
  text-wrap: pretty;
}

/* 底部滚动提示 */
.scroll-hint {
  position: absolute;
  z-index: 5;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  pointer-events: none;
  transition: opacity 0.5s ease;
}
.intro:not(.is-active) .scroll-hint {
  opacity: 0;
}
.hint-diamond {
  position: relative;
  width: 15px;
  height: 15px;
  border: 1px solid rgba(255, 244, 220, 0.85);
  rotate: 45deg;
  animation: hint-bounce 2.6s ease-in-out infinite;
}
.hint-diamond::after {
  content: '';
  position: absolute;
  inset: 3.5px;
  background: #e9c46a;
  box-shadow: 0 0 10px rgba(233, 196, 106, 0.8);
}
.hint-text {
  font-family: var(--font-latin);
  font-size: 9px;
  letter-spacing: 0.5em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}
@keyframes hint-bounce {
  0%,
  100% {
    translate: 0 0;
    opacity: 0.6;
  }
  50% {
    translate: 0 8px;
    opacity: 1;
  }
}

/* ── 七国整屏 ── */
.slide-pic {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
}
.slide-bg {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: var(--pos, 50% 50%);
  scale: 1.06;
  will-change: scale;
}
.slide.is-active .slide-bg {
  animation: world-kb 12s cubic-bezier(0.25, 0.5, 0.2, 1) both;
}
@keyframes world-kb {
  from {
    scale: 1.15;
  }
  to {
    scale: 1.045;
  }
}
.slide-veil {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    radial-gradient(56% 60% at 50% 50%, rgba(3, 7, 12, 0.62) 0%, rgba(3, 7, 12, 0.36) 46%, rgba(3, 7, 12, 0.06) 74%, transparent 100%),
    linear-gradient(180deg, rgba(3, 7, 12, 0.55) 0%, rgba(3, 7, 12, 0.12) 22%, transparent 40%, rgba(3, 7, 12, 0.3) 76%, rgba(3, 7, 12, 0.72) 100%);
  pointer-events: none;
}

.place-rail-text {
  position: absolute;
  z-index: 3;
  left: clamp(16px, 2.2vw, 32px);
  top: 50%;
  translate: 0 -50%;
  writing-mode: vertical-rl;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.52em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.44);
  text-shadow: 0 1px 10px rgba(3, 7, 12, 0.8);
  pointer-events: none;
}
.place-no {
  position: absolute;
  z-index: 3;
  left: clamp(18px, 2.4vw, 34px);
  bottom: 24px;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.24em;
  color: rgba(255, 255, 255, 0.5);
  text-shadow: 0 1px 8px rgba(3, 7, 12, 0.8);
}
.place-no b {
  font-size: 15px;
  font-weight: 600;
  color: #fff;
}

.place-body {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(760px, 100% - 56px);
  padding: 74px 0 44px;
  text-align: center;
}

.place-crest {
  width: clamp(54px, 9.6vh, 92px);
  height: clamp(54px, 9.6vh, 92px);
  margin-bottom: clamp(12px, 2vh, 20px);
  background: linear-gradient(180deg, #fffdf6 10%, color-mix(in srgb, var(--accent) 26%, #ffffff) 100%);
  -webkit-mask: var(--crest) center / contain no-repeat;
  mask: var(--crest) center / contain no-repeat;
  filter: drop-shadow(0 3px 14px rgba(3, 8, 14, 0.72))
    drop-shadow(0 0 26px color-mix(in srgb, var(--accent) 55%, transparent));
}

.name-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 1.6vw, 22px);
  width: 100%;
}
.place-name {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(48px, 7.6vh, 80px);
  letter-spacing: 0.16em;
  padding-left: 0.16em;
  line-height: 1;
  color: transparent;
  /* 旧版 WebView 不支持 color-mix：保留一条纯色渐变兜底，避免国名整条 background 失效后隐身 */
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 26%, rgba(255, 255, 255, 0.7) 70%, rgba(255, 255, 255, 0) 108%),
    linear-gradient(180deg, #ffffff 26%, var(--accent-2) 108%);
  background: linear-gradient(180deg, #ffffff 26%, color-mix(in srgb, var(--accent-2) 30%, #ffffff) 70%, var(--accent-2) 108%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 3px 0 rgba(4, 8, 12, 0.45)) drop-shadow(0 0 30px color-mix(in srgb, var(--accent) 48%, transparent));
  white-space: nowrap;
}

.wing {
  display: block;
  flex: 0 1 clamp(70px, 21vw, 300px);
  min-width: 0;
  color: color-mix(in srgb, var(--accent-2) 58%, #fff6e4);
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 60%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 60%);
  filter: drop-shadow(0 0 8px color-mix(in srgb, var(--accent) 45%, transparent));
}
.wing-r {
  transform: scaleX(-1);
}
.wing-in {
  display: block;
  transform-origin: right center;
  scale: 1 1;
  transform: scaleX(0.3);
  opacity: 0;
  transition:
    transform 1.15s cubic-bezier(0.16, 0.8, 0.2, 1) 0.22s,
    opacity 0.7s ease 0.22s;
}
.is-active .wing-in {
  transform: scaleX(1);
  opacity: 1;
}
.wing-svg {
  display: block;
  width: 100%;
  height: auto;
}

.place-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 9px;
  margin: clamp(10px, 1.8vh, 16px) 0 0;
  font-size: 11.5px;
  letter-spacing: 0.24em;
  color: rgba(255, 246, 232, 0.82);
  text-shadow: 0 1px 10px rgba(3, 8, 14, 0.9);
}
.meta-en {
  font-family: var(--font-latin);
  font-size: 11.5px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--accent-2) 66%, #ffffff);
}
.meta-dot {
  width: 4px;
  height: 4px;
  rotate: 45deg;
  background: color-mix(in srgb, var(--accent-2) 78%, #ffffff);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent-2) 70%, transparent);
}

.place-sub {
  margin: clamp(12px, 2.4vh, 22px) 0 0;
  font-family: var(--font-sans);
  font-size: clamp(14px, 1.3vw, 16px);
  font-weight: 500;
  letter-spacing: 0.12em;
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(3, 8, 14, 0.9);
}
.place-text {
  margin: 9px 0 0;
  max-width: 580px;
  font-size: clamp(13px, 1.05vw, 14.5px);
  line-height: 1.95;
  letter-spacing: 0.04em;
  color: rgba(242, 244, 248, 0.86);
  text-shadow: 0 1px 10px rgba(3, 8, 14, 0.92), 0 0 22px rgba(3, 8, 14, 0.6);
  text-wrap: pretty;
}

/* ── 菱形按钮（取自官网「查看详情」） ── */
.detail-btn {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  margin-top: clamp(14px, 3vh, 28px);
  padding: 0;
  border: 0;
  background: none;
  color: #fff;
  text-decoration: none;
  cursor: pointer;
}
.diamond {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(44px, 6.4vh, 56px);
  height: clamp(44px, 6.4vh, 56px);
  color: color-mix(in srgb, var(--accent) 44%, #ffffff);
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), color 0.3s ease;
}
.diamond svg {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 62%, transparent));
}
.diamond::before {
  content: '';
  position: absolute;
  inset: -30%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 36%, transparent), transparent 72%);
  opacity: 0.75;
  animation: halo-breathe 3.4s ease-in-out infinite;
  pointer-events: none;
}
.diamond::after {
  content: '';
  position: absolute;
  inset: 15%;
  border: 1px solid color-mix(in srgb, var(--accent) 78%, #ffffff);
  rotate: 45deg;
  opacity: 0;
  animation: cta-ring 3s ease-out infinite;
  pointer-events: none;
}
@keyframes halo-breathe {
  0%,
  100% {
    opacity: 0.55;
    scale: 0.94;
  }
  50% {
    opacity: 0.95;
    scale: 1.06;
  }
}
@keyframes cta-ring {
  0% {
    scale: 0.78;
    opacity: 0;
  }
  22% {
    opacity: 0.65;
  }
  100% {
    scale: 1.75;
    opacity: 0;
  }
}
.detail-label {
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.3em;
  padding-left: 0.3em;
  color: #fff;
  text-shadow: 0 2px 12px rgba(3, 8, 14, 0.9);
  transition: color 0.25s ease, letter-spacing 0.35s ease;
}
.detail-btn:hover .diamond,
.detail-btn:focus-visible .diamond {
  transform: scale(1.1) translateY(-2px);
  color: #ffffff;
}
.detail-btn:hover .diamond::after,
.detail-btn:focus-visible .diamond::after {
  animation-duration: 1.5s;
}
.detail-btn:hover .detail-label,
.detail-btn:focus-visible .detail-label {
  color: color-mix(in srgb, var(--accent) 40%, #ffffff);
}
.detail-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 80%, #ffffff);
  outline-offset: 6px;
  border-radius: 10px;
}

/* ── 右侧进度轨 ── */
.rail {
  position: absolute;
  z-index: 31;
  right: clamp(14px, 2.4vw, 34px);
  top: 50%;
  translate: 0 -50%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 15px;
  padding: 4px 0;
}
.rail::before {
  content: '';
  position: absolute;
  right: 4.5px;
  top: 12px;
  bottom: 12px;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.22), transparent);
  pointer-events: none;
}
.rail-item {
  --ra: #e9c46a;
  --ra-r: 233;
  --ra-g: 196;
  --ra-b: 106;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 3px 0;
  border: 0;
  background: none;
  color: #fff;
  cursor: pointer;
}
.rail-item:focus-visible {
  outline: 2px solid var(--ra);
  outline-offset: 4px;
  border-radius: 6px;
}
.rail-mark {
  width: 9px;
  height: 9px;
  flex: none;
  rotate: 45deg;
  border: 1px solid rgba(255, 255, 255, 0.52);
  background: rgba(4, 8, 14, 0.35);
  transition: background 0.25s ease, border-color 0.25s ease, scale 0.25s ease, box-shadow 0.25s ease;
}
.rail-mark--star {
  border-radius: 1px;
}
.rail-label {
  font-family: var(--font-sans);
  font-size: 11.5px;
  letter-spacing: 0.24em;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 8px rgba(3, 7, 12, 0.9);
  opacity: 0;
  translate: 8px 0;
  transition: opacity 0.3s ease, translate 0.3s ease;
  pointer-events: none;
}
.rail-item:hover .rail-label {
  opacity: 0.75;
  translate: 0 0;
}
.rail-item:hover .rail-mark {
  border-color: #fff;
}
.rail-item.is-on .rail-mark {
  border-color: color-mix(in srgb, var(--ra) 74%, #ffffff);
  background: var(--ra);
  scale: 1.38;
  box-shadow: 0 0 14px color-mix(in srgb, var(--ra) 80%, transparent);
}
.rail-item.is-on .rail-label {
  opacity: 1;
  translate: 0 0;
  color: color-mix(in srgb, var(--ra) 42%, #ffffff);
}

/* ── 响应式 ── */
@media (max-width: 1100px) {
  .bar-mid {
    display: none;
  }
}

@media (max-width: 820px) {
  .world-bar {
    padding: 14px 16px 26px;
  }
  .bar-brand span {
    font-size: 14px;
  }
  .rail {
    display: none;
  }

  .intro-body {
    width: calc(100% - 34px);
    padding: 76px 0 64px;
  }
  .orbit {
    position: static;
    inset: auto;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px 12px;
    margin-bottom: 20px;
    max-width: 280px;
  }
  .orbit::before,
  .orbit::after {
    display: none;
  }
  .orbit-crest {
    position: static;
    margin: 0;
    width: 27px;
    height: 27px;
    transform: none;
    animation: none;
    opacity: 0.92;
  }
  .intro-title {
    font-size: clamp(46px, 14.6vw, 64px);
  }
  .intro-en {
    letter-spacing: 0.5em;
  }
  .intro-lines p {
    font-size: 13.5px;
    line-height: 1.95;
  }

  .place-body {
    width: calc(100% - 32px);
    padding: 80px 0 56px;
  }
  .place-rail-text {
    display: none;
  }
  .place-no {
    left: 50%;
    bottom: 16px;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .place-crest {
    width: 62px;
    height: 62px;
    margin-bottom: 14px;
  }
  .name-row {
    gap: 10px;
  }
  .place-name {
    font-size: clamp(44px, 13.4vw, 58px);
  }
  .wing {
    flex: 1 1 0;
    max-width: 100px;
  }
  .place-meta {
    gap: 7px;
    font-size: 10.5px;
    letter-spacing: 0.18em;
  }
  .meta-dot {
    width: 3px;
    height: 3px;
  }
  .place-text {
    font-size: 13px;
    line-height: 1.9;
    max-width: 30em;
  }
}

/* 横屏手机 / 极矮视口：放开整屏高度，允许逐屏贴近滚动 */
@media (max-height: 560px) and (orientation: landscape), (max-height: 600px) and (max-width: 900px) {
  .track {
    scroll-snap-type: y proximity;
  }
  .slide {
    height: auto;
    min-height: 100%;
  }
  .place-body,
  .intro-body {
    padding: 78px 0 52px;
  }
  .orbit {
    display: none;
  }
  .place-crest {
    width: 44px;
    height: 44px;
    margin-bottom: 10px;
  }
  .place-name {
    font-size: 40px;
  }
  .place-sub {
    margin-top: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rv,
  .is-active .rv {
    opacity: 1;
    translate: 0 0;
    transition: none;
  }
  .slide-bg,
  .slide.is-active .slide-bg {
    animation: none;
    scale: 1.02;
  }
  .wing-in,
  .is-active .wing-in {
    transition: none;
    transform: none;
    opacity: 1;
  }
  .orbit::after,
  .orbit-crest,
  .scroll-hint .hint-diamond,
  .hint-diamond,
  .diamond::before,
  .diamond::after,
  .bar-brand svg {
    animation: none;
  }
  .track {
    scroll-behavior: auto;
  }
  .rail-mark,
  .rail-label,
  .detail-btn .diamond,
  .detail-label {
    transition: none;
  }
}

@keyframes mark-turn {
  to {
    transform: rotate(360deg);
  }
}
</style>
