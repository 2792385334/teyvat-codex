<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

// 七国共用的「签名路线」骨架（原蒙德风之旅线）：
// - 桌面端：地图容器 + 各国 SVG 场景（默认插槽）+ 共享路线层（光晕/流动光点/光尘/罗盘/印记）+ 绝对定位节点
// - 窄屏（≤820px）：隐藏地图，改为横向路线节点条
// - 地图 / 节点条与下方地标卡通过 active、hover 两个索引双向联动（状态由 RegionView 持有）
// - 节点 id 直接复用档案实体 id（spot:<landmark id>）；点击节点打开对应档案
const props = defineProps({
  slug: { type: String, required: true },
  /** 路线英文眉题：SIGNATURE ROUTE · LIYUE */
  kicker: { type: String, required: true },
  /** 路线中文名 */
  title: { type: String, required: true },
  /** 路线英文名 */
  en: { type: String, default: '' },
  /** 地图左下角印记文案 */
  stamp: { type: String, default: '' },
  mapLabel: { type: String, required: true },
  stripLabel: { type: String, required: true },
  swipe: { type: String, default: '' },
  /** 路线 path（960×520 坐标系） */
  path: { type: String, required: true },
  /** 节点坐标：{ 'spot:liyue-harbor': { x, y } } */
  positions: { type: Object, required: true },
  /** 地标列表（regionDetails[slug].landmarks，含 id / glyph / name / en） */
  spots: { type: Array, required: true },
  /** 当前选中的地标索引，-1 为未选 */
  active: { type: Number, default: -1 },
  /** 当前悬停 / 聚焦预览的地标索引，-1 为无 */
  hover: { type: Number, default: -1 },
})
const emit = defineEmits(['hover', 'select'])

const MAP_W = 960
const MAP_H = 520

const gradId = computed(() => `rt-${props.slug}-grad`)
const blurId = computed(() => `rt-${props.slug}-blur`)
const pathId = computed(() => `rt-${props.slug}-path`)

const nodes = computed(() =>
  props.spots.map((s, i) => {
    const entityId = `spot:${s.id}`
    const pos = props.positions[entityId] ?? props.positions[s.id] ?? { x: 130 + i * 130, y: 300 }
    return {
      ...s,
      entityId,
      i,
      no: String(i + 1).padStart(2, '0'),
      left: `${((pos.x / MAP_W) * 100).toFixed(3)}%`,
      top: `${((pos.y / MAP_H) * 100).toFixed(3)}%`,
    }
  }),
)

// 悬停优先、否则选中：顶部状态条显示的名字 / 高亮节点
const linked = computed(() => {
  if (props.hover >= 0 && props.hover < props.spots.length) return props.hover
  return props.active >= 0 && props.active < props.spots.length ? props.active : -1
})

const pad = (n) => String(n + 1).padStart(2, '0')

// 窄屏节点条：选中项自动滚到中间
const stripRef = ref(null)
let reduceMotion = false
function centerChip(i) {
  const wrap = stripRef.value
  if (!wrap || i < 0) return
  const chip = wrap.querySelector(`[data-chip="${i}"]`)
  if (!chip) return
  const target = chip.offsetLeft - (wrap.clientWidth - chip.offsetWidth) / 2
  wrap.scrollTo({
    left: Math.max(0, target),
    behavior: reduceMotion ? 'auto' : 'smooth',
  })
}
watch(
  () => props.active,
  (i) => {
    nextTick(() => centerChip(i))
  },
)

function onEnter(i) {
  emit('hover', i)
}
function onLeave() {
  emit('hover', -1)
}
// 第二参数把触发按钮带出去：档案层关闭时要把焦点还给它
function onPick(i, e) {
  emit('select', i, e?.currentTarget || null)
}

let mq = null
function syncReduce() {
  reduceMotion = !!mq?.matches
}
// 窄屏 / 触屏没有悬停：状态条不显示「悬停点亮」这类桌面提示
const compactMq = typeof window !== 'undefined' ? window.matchMedia('(max-width: 820px), (hover: none)') : null
const compact = ref(!!compactMq?.matches)
function syncCompact(e) {
  compact.value = !!e?.matches
}
if (typeof window !== 'undefined') {
  mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncReduce()
  mq.addEventListener?.('change', syncReduce)
  compactMq?.addEventListener?.('change', syncCompact)
}
onBeforeUnmount(() => {
  mq?.removeEventListener?.('change', syncReduce)
  compactMq?.removeEventListener?.('change', syncCompact)
})
</script>

<template>
  <div class="trail" :data-route="slug">
    <div class="trail-head">
      <div class="trail-cap">
        <span class="trail-kicker">{{ kicker }}</span>
        <h3 class="trail-title">{{ title }}</h3>
        <span v-if="en" class="trail-en">{{ en }}</span>
      </div>
      <span class="trail-state" aria-live="polite">
        <i aria-hidden="true"></i>
        <template v-if="linked >= 0">
          <b>{{ pad(linked) }}</b> {{ spots[linked].name }} · {{ spots[linked].en }}
        </template>
        <template v-else-if="compact">点选节点 · 打开风物档案</template>
        <template v-else>悬停点亮地标 · 点击查看档案</template>
      </span>
    </div>

    <!-- 桌面 / 平板：路线地图（各国 SVG 场景由插槽提供） -->
    <div class="trail-map" role="group" :aria-label="mapLabel">
      <slot />

      <!-- 共享路线层：光晕 → 细线 → 流动光点 → 沿线光尘 + 罗盘 + 印记 -->
      <svg
        class="trail-overlay"
        viewBox="0 0 960 520"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient :id="gradId" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" class="rt-stop-a" />
            <stop offset="55%" class="rt-stop-b" />
            <stop offset="100%" class="rt-stop-c" />
          </linearGradient>
          <filter :id="blurId" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <g class="rt-route">
          <path class="rt-glow" :d="path" :filter="`url(#${blurId})`" />
          <path :id="pathId" class="rt-base" :d="path" :stroke="`url(#${gradId})`" />
          <path class="rt-flow" :d="path" />
          <g class="rt-seeds">
            <g class="rt-seed">
              <circle r="6" class="rt-seed-halo" />
              <circle r="2.1" />
              <animateMotion dur="27s" begin="-3s" repeatCount="indefinite">
                <mpath :href="`#${pathId}`" />
              </animateMotion>
            </g>
            <g class="rt-seed rt-s2">
              <circle r="5" class="rt-seed-halo" />
              <circle r="1.8" />
              <animateMotion dur="33s" begin="-14s" repeatCount="indefinite">
                <mpath :href="`#${pathId}`" />
              </animateMotion>
            </g>
            <g class="rt-seed rt-s3">
              <circle r="4" class="rt-seed-halo" />
              <circle r="1.5" />
              <animateMotion dur="24s" begin="-9s" repeatCount="indefinite">
                <mpath :href="`#${pathId}`" />
              </animateMotion>
            </g>
            <g class="rt-seed rt-s4">
              <circle r="5.6" class="rt-seed-halo" />
              <circle r="2" />
              <animateMotion dur="37s" begin="-24s" repeatCount="indefinite">
                <mpath :href="`#${pathId}`" />
              </animateMotion>
            </g>
          </g>
        </g>

        <!-- 罗盘 -->
        <g class="rt-compass" transform="translate(902 74)">
          <circle r="24" fill="none" />
          <circle r="16" fill="none" stroke-dasharray="1 5" />
          <path d="M0 -19 L4 0 L0 19 L-4 0 Z" fill="currentColor" opacity=".5" />
          <path d="M-19 0 L0 -4 L19 0 L0 4 Z" fill="none" />
          <circle r="1.6" fill="currentColor" />
          <text y="-30" text-anchor="middle">N</text>
        </g>

        <!-- 左下印记 -->
        <text v-if="stamp" class="rt-stamp" x="18" y="504">{{ stamp }}</text>
      </svg>

      <!-- 地图节点（真实按钮，可聚焦 / 键盘触发）；data-spot 直接复用档案实体 id -->
      <button
        v-for="n in nodes"
        :key="n.entityId"
        type="button"
        class="tnode"
        :class="{
          'is-hover': hover === n.i,
          'is-active': active === n.i,
          'is-passed': active > n.i || (hover >= 0 && hover > n.i),
        }"
        :style="{ left: n.left, top: n.top }"
        :data-spot="n.entityId"
        :aria-pressed="active === n.i"
        :aria-label="`${n.no} ${n.name} ${n.en}`"
        @mouseenter="onEnter(n.i)"
        @mouseleave="onLeave"
        @focus="onEnter(n.i)"
        @blur="onLeave"
        @click="onPick(n.i, $event)"
      >
        <span class="tnode-dot">
          <span class="tnode-badge" aria-hidden="true">{{ n.no }}</span>
          <span class="tnode-glyph" aria-hidden="true">{{ n.glyph }}</span>
        </span>
        <span class="tnode-label">
          <span class="tnode-name">{{ n.name }}</span>
          <span class="tnode-en">{{ n.en }}</span>
        </span>
      </button>
    </div>

    <!-- 窄屏：横向「路线节点条」（不渲染复杂地图，交互与联动保持一致） -->
    <div ref="stripRef" class="trail-strip" role="group" :aria-label="stripLabel">
      <button
        v-for="n in nodes"
        :key="n.entityId"
        type="button"
        class="tchip"
        :data-chip="n.i"
        :data-spot="n.entityId"
        :class="{
          'is-hover': hover === n.i,
          'is-active': active === n.i,
          'is-passed': active > n.i,
        }"
        :aria-pressed="active === n.i"
        :aria-label="`${n.no} ${n.name} ${n.en}`"
        @click="onPick(n.i, $event)"
      >
        <span class="tchip-dot">
          <span class="tchip-badge" aria-hidden="true">{{ n.no }}</span>
          <span class="tchip-glyph" aria-hidden="true">{{ n.glyph }}</span>
        </span>
        <span class="tchip-name">{{ n.name }}</span>
      </button>
    </div>
    <p v-if="swipe" class="trail-swipe" aria-hidden="true">{{ swipe }}</p>
  </div>
</template>

<style scoped>
.trail {
  position: relative;
  margin-bottom: 18px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent-2) 22%, var(--line-2));
  border-radius: 18px;
  background:
    radial-gradient(110% 90% at 14% 4%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 56%),
    radial-gradient(90% 90% at 90% 98%, color-mix(in srgb, var(--accent-2) 9%, transparent), transparent 60%),
    linear-gradient(165deg, #0d1b23 0%, #0a1319 48%, #080e13 100%);
  box-shadow:
    0 34px 64px -44px rgba(0, 0, 0, 0.95),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* 顶部标题条 */
.trail-head {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 18px;
  flex-wrap: wrap;
  padding: 16px 20px 10px;
}
.trail-cap {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}
.trail-kicker {
  font-family: var(--font-latin);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.26em;
  color: color-mix(in srgb, var(--accent-2) 74%, var(--ink-faint));
}
.trail-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1;
  background: linear-gradient(180deg, #ffffff 14%, #ffeec4 56%, var(--accent-2) 114%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.55));
}
.trail-en {
  font-family: var(--font-latin);
  font-size: 9px;
  letter-spacing: 0.24em;
  color: color-mix(in srgb, var(--accent) 52%, var(--ink-faint));
  white-space: nowrap;
}
.trail-state {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 26px;
  padding: 4px 12px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 24%, transparent);
  border-radius: 999px;
  background: rgba(8, 14, 18, 0.58);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--ink) 72%, transparent);
  white-space: nowrap;
}
.trail-state i {
  flex: none;
  width: 5px;
  height: 5px;
  rotate: 45deg;
  background: var(--accent-2);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent-2) 75%, transparent);
}
.trail-state b {
  margin-right: 1px;
  font-family: var(--font-latin);
  font-weight: 700;
  letter-spacing: 0.12em;
  color: color-mix(in srgb, var(--accent-2) 86%, #ffffff);
}

/* 地图容器 */
.trail-map {
  position: relative;
  margin: 4px 14px 14px;
  aspect-ratio: 960 / 520;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent) 15%, var(--line));
  border-radius: 14px;
  background: radial-gradient(115% 100% at 48% 44%, #11252e 0%, #0b161d 60%, #081015 100%);
  box-shadow: inset 0 0 70px rgba(0, 0, 0, 0.6);
  isolation: isolate;
}
.trail-map::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  border-radius: inherit;
  background: radial-gradient(96% 92% at 50% 46%, transparent 58%, rgba(3, 7, 10, 0.55) 100%);
  box-shadow: inset 0 0 46px 8px rgba(3, 7, 10, 0.6);
}
/* 各国场景 SVG（默认插槽）铺满地图，压在路线层与节点之下 */
.trail-map :slotted(.trail-svg) {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
}
.trail-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* ── 共享路线层 ── */
.rt-stop-a {
  stop-color: color-mix(in srgb, var(--accent) 72%, #ffffff);
}
.rt-stop-b {
  stop-color: var(--accent-2);
}
.rt-stop-c {
  stop-color: #fff7e4;
}
.rt-glow {
  fill: none;
  stroke: var(--accent-2);
  stroke-width: 9;
  opacity: 0.27;
  stroke-linecap: round;
}
.rt-base {
  fill: none;
  stroke-width: 1.8;
  opacity: 0.76;
  stroke-linecap: round;
}
.rt-flow {
  fill: none;
  stroke: #fff6dc;
  stroke-width: 2.8;
  stroke-linecap: round;
  stroke-dasharray: 0.5 17;
  opacity: 0.95;
  animation: rt-flow 2.4s linear infinite;
}
@keyframes rt-flow {
  to {
    stroke-dashoffset: -17.5;
  }
}
.rt-seed {
  fill: #fff7e2;
}
.rt-seed-halo {
  fill: none;
  stroke: color-mix(in srgb, var(--accent-2) 70%, transparent);
  stroke-width: 0.8;
  opacity: 0.55;
}
.rt-seed.rt-s3 {
  opacity: 0.75;
}
.rt-seed.rt-s4 {
  opacity: 0.85;
}
.rt-compass {
  color: color-mix(in srgb, var(--accent-2) 52%, transparent);
  stroke: currentColor;
  stroke-width: 1;
  opacity: 0.75;
}
.rt-compass text {
  fill: currentColor;
  stroke: none;
  font-family: var(--font-latin);
  font-size: 9px;
  letter-spacing: 0.1em;
}
.rt-stamp {
  fill: color-mix(in srgb, var(--accent-2) 40%, transparent);
  font-family: var(--font-latin);
  font-size: 8.5px;
  letter-spacing: 0.28em;
}

/* ── 地图节点 ── */
.tnode {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  transform: translate(-50%, -50%);
  -webkit-tap-highlight-color: transparent;
}
.tnode:focus-visible {
  outline: none;
}
.tnode:focus-visible .tnode-dot {
  outline: 2px solid var(--accent-2);
  outline-offset: 4px;
}
.tnode-dot {
  position: relative;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 52%, transparent);
  border-radius: 50%;
  background: radial-gradient(circle at 34% 28%, #1b333d 0%, #0e1b22 58%, #080f14 100%);
  box-shadow:
    inset 0 0 0 3px rgba(7, 12, 16, 0.72),
    0 8px 18px -8px rgba(0, 0, 0, 0.9),
    0 0 0 5px rgba(8, 15, 20, 0.42);
  transition:
    transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 0.25s,
    box-shadow 0.28s,
    background 0.25s;
}
.tnode-badge {
  position: absolute;
  top: -6px;
  left: -7px;
  z-index: 2;
  display: grid;
  place-items: center;
  min-width: 21px;
  height: 17px;
  padding: 0 4px;
  border-radius: 5px;
  background: linear-gradient(180deg, #ffe9b8, var(--accent-2));
  color: #1b1408;
  font-family: var(--font-latin);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.04em;
  box-shadow: 0 3px 8px -3px rgba(0, 0, 0, 0.75);
}
.tnode-glyph {
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1;
  color: #e8f5ef;
  text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 55%, transparent);
  transition: color 0.25s, text-shadow 0.25s;
}
.tnode-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  padding: 3px 9px 4px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 7px;
  background: rgba(6, 12, 16, 0.78);
  backdrop-filter: blur(4px);
  white-space: nowrap;
  transition: border-color 0.25s, background 0.25s, box-shadow 0.25s;
}
.tnode-name {
  font-family: var(--font-serif);
  font-size: 15.5px;
  letter-spacing: 0.12em;
  line-height: 1.2;
  color: color-mix(in srgb, #ecf5f0 84%, transparent);
  transition: color 0.25s;
}
.tnode-en {
  font-family: var(--font-latin);
  font-size: 8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  line-height: 1.2;
  color: color-mix(in srgb, var(--accent-2) 46%, var(--ink-faint));
  transition: color 0.25s;
}
.tnode.is-hover .tnode-dot,
.tnode:hover .tnode-dot {
  transform: scale(1.1);
  border-color: #ffe6ad;
}
.tnode.is-hover .tnode-label,
.tnode:hover .tnode-label {
  border-color: color-mix(in srgb, var(--accent-2) 46%, transparent);
  background: rgba(12, 20, 24, 0.92);
}
.tnode.is-hover .tnode-name,
.tnode:hover .tnode-name {
  color: #fff7e2;
}
.tnode.is-hover .tnode-en,
.tnode:hover .tnode-en {
  color: color-mix(in srgb, var(--accent-2) 78%, #ffffff);
}
.tnode.is-active .tnode-dot {
  transform: scale(1.14);
  border-color: #ffe8b5;
  background: radial-gradient(circle at 34% 28%, #2a4b4a 0%, #12262c 58%, #081216 100%);
  box-shadow:
    inset 0 0 0 3px rgba(7, 12, 16, 0.7),
    0 0 0 5px color-mix(in srgb, var(--accent-2) 16%, transparent),
    0 0 28px -2px color-mix(in srgb, var(--accent-2) 62%, transparent);
}
.tnode.is-active .tnode-glyph {
  color: #ffe8b5;
  text-shadow: 0 0 12px color-mix(in srgb, var(--accent-2) 78%, transparent);
}
.tnode.is-active .tnode-label {
  border-color: color-mix(in srgb, var(--accent-2) 62%, transparent);
  background: linear-gradient(180deg, rgba(40, 34, 18, 0.92), rgba(12, 18, 20, 0.94));
  box-shadow: 0 8px 20px -12px var(--accent-2);
}
.tnode.is-active .tnode-name {
  color: #ffefc9;
}
.tnode.is-passed .tnode-dot {
  border-color: color-mix(in srgb, var(--accent) 56%, transparent);
}
.tnode-dot::after {
  content: '';
  position: absolute;
  inset: -1px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 70%, transparent);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
}
.tnode.is-active .tnode-dot::after {
  animation: rt-ping 2.4s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
}
@keyframes rt-ping {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  70%,
  100% {
    transform: scale(1.95);
    opacity: 0;
  }
}

/* 窄屏节点条（桌面隐藏） */
.trail-strip {
  display: none;
}
.trail-swipe {
  display: none;
}

@media (max-width: 820px) {
  .trail {
    margin-bottom: 14px;
    border-radius: 16px;
  }
  .trail-head {
    gap: 8px;
    padding: 13px 14px 6px;
  }
  .trail-kicker {
    font-size: 8.5px;
    letter-spacing: 0.2em;
  }
  .trail-title {
    font-size: 21px;
  }
  .trail-en {
    display: none;
  }
  .trail-state {
    min-height: 24px;
    padding: 3px 10px;
    font-size: 10px;
    gap: 5px;
  }
  .trail-map {
    display: none;
  }
  .trail-strip {
    position: relative;
    display: flex;
    /* 右侧留出半条空白，让最后一个节点也能滚到正中 */
    padding: 14px calc(50% - 38px) 8px 4px;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 14px, #000 calc(100% - 14px), transparent 100%);
    mask-image: linear-gradient(90deg, transparent 0, #000 14px, #000 calc(100% - 14px), transparent 100%);
  }
  .trail-strip::-webkit-scrollbar {
    display: none;
  }
  .tchip {
    position: relative;
    flex: 0 0 76px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    scroll-snap-align: center;
    -webkit-tap-highlight-color: transparent;
  }
  .tchip::after {
    content: '';
    position: absolute;
    top: 21px;
    left: calc(50% + 22px);
    width: 32px;
    height: 1px;
    background: repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--accent-2) 58%, transparent) 0 5px,
      transparent 5px 9px
    );
    opacity: 0.7;
  }
  .tchip:last-child::after {
    display: none;
  }
  .tchip.is-passed::after {
    background: color-mix(in srgb, var(--accent) 58%, transparent);
    opacity: 0.85;
  }
  .tchip:focus-visible {
    outline: none;
  }
  .tchip:focus-visible .tchip-dot {
    outline: 2px solid var(--accent-2);
    outline-offset: 3px;
  }
  .tchip-dot {
    position: relative;
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border: 1px solid color-mix(in srgb, var(--accent-2) 50%, transparent);
    border-radius: 50%;
    background: radial-gradient(circle at 34% 28%, #1b333d 0%, #0e1b22 58%, #080f14 100%);
    box-shadow:
      inset 0 0 0 3px rgba(7, 12, 16, 0.72),
      0 6px 14px -8px rgba(0, 0, 0, 0.9);
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  }
  .tchip-badge {
    position: absolute;
    top: -6px;
    left: -6px;
    display: grid;
    place-items: center;
    min-width: 19px;
    height: 15px;
    padding: 0 3px;
    border-radius: 4px;
    background: linear-gradient(180deg, #ffe9b8, var(--accent-2));
    color: #1b1408;
    font-family: var(--font-latin);
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1;
  }
  .tchip-glyph {
    font-family: var(--font-display);
    font-size: 18px;
    line-height: 1;
    color: #e8f5ef;
  }
  .tchip-name {
    font-family: var(--font-serif);
    font-size: 13px;
    letter-spacing: 0.08em;
    line-height: 1.2;
    color: color-mix(in srgb, #ecf5f0 78%, transparent);
    white-space: nowrap;
    transition: color 0.2s;
  }
  .tchip.is-passed .tchip-dot {
    border-color: color-mix(in srgb, var(--accent) 56%, transparent);
  }
  .tchip.is-active .tchip-dot {
    border-color: #ffe8b5;
    background: radial-gradient(circle at 34% 28%, #2a4b4a 0%, #12262c 58%, #081216 100%);
    box-shadow:
      inset 0 0 0 3px rgba(7, 12, 16, 0.7),
      0 0 0 4px color-mix(in srgb, var(--accent-2) 16%, transparent),
      0 0 20px -2px color-mix(in srgb, var(--accent-2) 65%, transparent);
  }
  .tchip.is-active .tchip-glyph {
    color: #ffe8b5;
  }
  .tchip.is-active .tchip-name {
    color: #ffefc9;
  }
  .trail-swipe {
    display: block;
    margin: 0 0 10px;
    text-align: center;
    font-family: var(--font-sans);
    font-size: 10px;
    letter-spacing: 0.16em;
    color: var(--ink-faint);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rt-seeds {
    display: none;
  }
  .rt-flow {
    animation: none !important;
  }
  .tnode-dot,
  .tnode-label,
  .tchip-dot {
    transition: none;
  }
  .tnode.is-active .tnode-dot::after {
    animation: none;
    opacity: 0.5;
  }
}
</style>
