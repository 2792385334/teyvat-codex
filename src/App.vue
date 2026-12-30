<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { countries } from './data/countries.js'
import { regionCrest } from './data/worldShowcase.js'
import { buildArrival } from './data/regionArrival.js'
import RegionBackdrop from './components/RegionBackdrop.vue'
import CornerDock from './components/CornerDock.vue'
import RegionArrival from './components/RegionArrival.vue'
import { initBgm } from './composables/useBgm.js'
import { tones } from './utils/tones.js'

const route = useRoute()
const router = useRouter()
const current = computed(
  () => countries.find((c) => c.slug === route.params.slug) ?? countries[0],
)
// 世界巡礼（/world）是全屏整屏叙事，不套侧栏与区域背景
const isWorld = computed(() => route.name === 'world')

// ── 地区入场转场：从首页（或另一地区）进入某国专题页时，叠一层主题转场（风 / 岩 / 雷 / 草 / 水 / 火 / 冰）──
// 只是盖在最上层的装饰层（pointer-events:none）：路由一变更新页立刻挂载、资源照常加载，不等待动画结束。
const arrival = ref(null)
let arrivalSeq = 0
let arrivalTimer = 0
const stopArrivalWatch = router.afterEach((to, from) => {
  if (to.name !== 'region' || !from.matched.length) return // 首次直接打开不播，避免拖慢首屏
  if (from.name === 'region' && from.params.slug === to.params.slug) return // 同国页内跳 hash / query 不重播
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const country = countries.find((c) => c.slug === to.params.slug)
  const fx = buildArrival(country, regionCrest)
  if (!fx) return
  if (arrivalTimer) window.clearTimeout(arrivalTimer)
  arrivalSeq += 1
  // 每次给新 id，组件按 key 重新挂载 → 动画从头播放（连点切换也不会卡住）
  arrival.value = { ...fx, id: arrivalSeq, from: from.name === 'world' ? 'world' : from.name || 'other' }
  arrivalTimer = window.setTimeout(
    () => {
      arrival.value = null
      arrivalTimer = 0
    },
    fx.duration + 420,
  )
})

onBeforeUnmount(() => {
  stopArrivalWatch?.()
  if (arrivalTimer) window.clearTimeout(arrivalTimer)
})

onMounted(() => {
  initBgm()
})
</script>

<template>
  <div class="shell" :class="{ 'is-bare': isWorld }">
    <aside v-if="!isWorld" class="side">
      <!-- 站名只作标识：改版后「世界巡礼」是站点首页，这里不再承担跳转 -->
      <div class="brand">
        <svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2.6 14.3 9.7 21.4 12 14.3 14.3 12 21.4 9.7 14.3 2.6 12 9.7 9.7Z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.1"
            stroke-linejoin="round"
          />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
        <div class="brand-text">
          <span class="brand-cn">提瓦特 · 七国志</span>
          <span class="brand-en">Teyvat · Seven Nations</span>
        </div>
      </div>

      <!-- 移动端顶栏右侧的「首页」快捷入口（桌面端用下面的 side-home） -->
      <RouterLink to="/world" class="brand-world" aria-label="回到世界巡礼首页">
        <span>首页</span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </RouterLink>

      <!-- 唯一指回首页「世界巡礼」的出口：层级出口，不占国家列表 -->
      <RouterLink to="/world" class="side-home">
        <span class="side-home-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 1.8 14.5 9.5 22.2 12 14.5 14.5 12 22.2 9.5 14.5 1.8 12 9.5 9.5Z"
              stroke="currentColor"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
            <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          </svg>
        </span>
        <span class="side-home-txt">↑ 世界巡礼</span>
        <span class="side-home-tag">首页</span>
      </RouterLink>

      <p class="side-cap" aria-hidden="true">七国</p>

      <nav class="nav" aria-label="国家切换">
        <RouterLink
          v-for="c in countries"
          :key="c.slug"
          :to="`/${c.slug}`"
          class="nav-item"
          :style="tones({ '--accent': c.accent })"
          :aria-label="`${c.name} · ${c.en}`"
        >
          <span
            class="crest"
            aria-hidden="true"
            :style="{ '--crest': `url(${regionCrest[c.slug]})` }"
          ></span>
          <span class="nm">{{ c.name }}</span>
          <span class="en">{{ c.en }}</span>
        </RouterLink>
      </nav>

      <p class="side-foot">游戏素材版权归 miHoYo 所有</p>
    </aside>

    <main class="main" :class="{ 'is-bare': isWorld }">
      <RegionBackdrop
        v-if="!isWorld"
        :slug="current.slug"
        :element="current.element"
        :accent="current.accent"
      />
      <RouterView v-slot="{ Component }">
        <Transition name="page">
          <component :is="Component" :key="$route.params.slug || $route.name" />
        </Transition>
      </RouterView>
    </main>

    <CornerDock :accent="isWorld ? '#e9c46a' : current.accent" />

    <!-- 地区入场转场：全屏装饰层，不拦点击、不参与布局 -->
    <RegionArrival v-if="arrival" :key="arrival.id" :fx="arrival" />
  </div>
</template>

<style scoped>
.shell {
  display: flex;
  min-height: 100vh;
}

.side {
  width: 228px;
  flex: 0 0 228px;
  position: sticky;
  top: 0;
  height: 100vh;
  /* 叠在固定背景插画之上；侧栏本身不铺实心底，左缘的渐变压暗由 RegionBackdrop 的 .side-wash 负责 */
  z-index: 20;
  display: flex;
  flex-direction: column;
  padding: 22px 15px 18px;
  background: transparent;
}

/* 站名：只作标识，不可点击 */
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 10px 16px;
  margin-bottom: 10px;
  color: inherit;
  cursor: default;
  user-select: none;
}
.brand-mark {
  width: 22px;
  height: 22px;
  flex: none;
  color: #e0b25c;
  animation: mark-turn 60s linear infinite;
  filter: drop-shadow(0 0 8px rgba(224, 178, 92, 0.45));
}
@keyframes mark-turn {
  to {
    transform: rotate(360deg);
  }
}
.brand-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.brand-cn {
  font-family: var(--font-serif);
  font-size: 16.5px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: var(--ink);
  line-height: 1.2;
}
.brand-en {
  font-family: var(--font-latin);
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

/* 层级出口：指回首页「世界巡礼」，与下方国家列表分开 */
.side-home {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  margin-bottom: 2px;
  border: 0.5px solid rgba(233, 196, 106, 0.28);
  border-radius: 7px;
  background: rgba(233, 196, 106, 0.075);
  color: #ecd39a;
  text-decoration: none;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.side-home:hover {
  background: rgba(233, 196, 106, 0.12);
  border-color: rgba(233, 196, 106, 0.5);
  color: #ffe9b8;
}
.side-home:focus-visible {
  outline: 2px solid #e9c46a;
  outline-offset: 2px;
}
.side-home-ico {
  flex: none;
  display: grid;
  place-items: center;
  width: 17px;
  height: 17px;
  color: #e9c46a;
}
.side-home-ico svg {
  width: 100%;
  height: 100%;
  display: block;
}
.side-home-txt {
  font-size: 14.5px;
  font-weight: 500;
  letter-spacing: 0.16em;
  line-height: 1;
  white-space: nowrap;
}
.side-home-tag {
  margin-left: auto;
  font-size: 10px;
  letter-spacing: 0.22em;
  line-height: 1;
  color: rgba(236, 211, 154, 0.62);
  white-space: nowrap;
}

.side-cap {
  margin: 0;
  padding: 16px 10px 7px;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.3em;
  color: var(--ink-faint);
}

.nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}
.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 13px;
  min-height: 58px;
  padding: 15px 12px 15px 16px;
  border-radius: 7px;
  text-decoration: none;
  color: var(--ink-dim);
  transition: background 0.16s, color 0.16s;
}
.nav-item .nm {
  transition: color 0.16s;
}
.nav-item:hover {
  background: rgba(255, 255, 255, 0.035);
  color: var(--ink);
}
.nav-item:focus-visible {
  outline: 2px solid var(--accent, #e0b25c);
  outline-offset: 1px;
}

/* 七国纹章：取官网白色纹章作 mask，用 currentColor 着色 */
.crest {
  flex: none;
  width: 27px;
  height: 27px;
  background: currentColor;
  opacity: 0.52;
  -webkit-mask: var(--crest) center / contain no-repeat;
  mask: var(--crest) center / contain no-repeat;
  transition:
    opacity 0.2s ease,
    background-color 0.2s ease,
    scale 0.28s ease,
    filter 0.28s ease;
}
.nav-item:hover .crest {
  opacity: 0.82;
}
.nav-item.router-link-active .crest {
  background: var(--accent, #e0b25c);
  opacity: 1;
  scale: 1.08;
  filter: drop-shadow(0 0 7px color-mix(in srgb, var(--accent, #e0b25c) 55%, transparent));
}

.nm {
  font-family: var(--font-serif);
  font-size: 17.5px;
  font-weight: 500;
  letter-spacing: 0.2em;
  line-height: 1;
}
.en {
  margin-left: auto;
  font-family: var(--font-latin);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

.nav-item.router-link-active {
  background: transparent;
  color: var(--ink);
}
.nav-item.router-link-active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 2.5px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--accent, #e0b25c), color-mix(in srgb, var(--accent, #e0b25c) 45%, transparent));
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent, #e0b25c) 50%, transparent);
  transform-origin: center;
  animation: nav-bar 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes nav-bar {
  from {
    scale: 1 0.2;
    opacity: 0;
  }
  to {
    scale: 1 1;
    opacity: 1;
  }
}
.nav-item.router-link-active .en {
  color: color-mix(in srgb, var(--accent, #e0b25c) 62%, var(--ink-dim));
}

.side-foot {
  margin: 14px 10px 0;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: var(--ink-faint);
  opacity: 0.5;
}
/* 移动端品牌行右侧的快捷入口（桌面端用上方的 .side-home） */
.brand-world {
  display: none;
}

.main {
  position: relative;
  isolation: isolate;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  padding: 46px 56px 170px;
}
.main.is-bare {
  padding: 0;
}

/* ── 页面切换：新旧页同帧完成挂载 / 卸载（不用 out-in，点击后新页立即渲染、开始加载图片）──
   进入：只用透明度渐显（叠加在入场转场幕布之下，随主题退场逐步显出，不动 transform 以免影响页内 fixed 层）
   离开：快速淡出；非首页（地区页）改为绝对定位叠在新页上方淡出，避免两页同时占流把新页顶下去 */
.page-enter-active {
  transition: opacity 0.82s ease 0.06s;
}
.page-enter-from {
  opacity: 0;
}
.page-leave-active {
  transition: opacity 0.22s ease;
  pointer-events: none;
}
.page-leave-to {
  opacity: 0;
}
.page-leave-active:not(.world) {
  position: absolute;
  inset: 0;
  z-index: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
  .page-enter-from,
  .page-leave-to {
    opacity: 1;
  }
  .brand-mark,
  .nav-item.router-link-active::before {
    animation: none;
  }
  .nav-item .nm,
  .crest,
  .side-home,
  .nav-item {
    transition: none;
  }
}

@media (max-width: 820px) {
  .shell {
    flex-direction: column;
  }
  .side {
    position: relative;
    width: auto;
    flex: none;
    height: auto;
    padding: 14px 14px 10px;
    background: linear-gradient(180deg, rgba(7, 11, 17, 0.9) 0%, rgba(7, 11, 17, 0.68) 100%);
  }
  .brand {
    padding: 2px 4px 12px;
    margin-bottom: 10px;
  }
  .brand-cn {
    font-size: 15px;
  }
  .brand-world {
    position: absolute;
    top: 13px;
    right: 14px;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 5px 9px 5px 11px;
    border: 1px solid color-mix(in srgb, #e9c46a 40%, transparent);
    border-radius: 999px;
    background: color-mix(in srgb, #e9c46a 8%, transparent);
    font-size: 11.5px;
    letter-spacing: 0.12em;
    line-height: 1;
    color: #f1d58f;
    text-decoration: none;
  }
  .brand-world svg {
    width: 11px;
    height: 11px;
  }
  .brand-world:focus-visible {
    outline: 2px solid #e9c46a;
    outline-offset: 2px;
  }
  .side-home,
  .side-cap {
    display: none;
  }
  .nav {
    flex-direction: row;
    gap: 4px;
    overflow-x: auto;
    padding-bottom: 4px;
  }
  .nav-item {
    flex: none;
    gap: 7px;
    min-height: 0;
    white-space: nowrap;
    padding: 8px 12px;
  }
  .crest {
    width: 17px;
    height: 17px;
  }
  .nm {
    font-size: 14px;
    letter-spacing: 0.12em;
  }
  .nav-item.router-link-active::before {
    display: none;
  }
  .nav-item.router-link-active::after {
    content: '';
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 0;
    height: 2px;
    border-radius: 2px;
    background: var(--accent, #e0b25c);
    box-shadow: 0 0 8px color-mix(in srgb, var(--accent, #e0b25c) 60%, transparent);
  }
  .en,
  .side-foot {
    display: none;
  }
  .main {
    padding: 24px 18px 130px;
  }
  .main.is-bare {
    padding: 0;
  }
}

/* 旧版 WebView 兜底（Chromium < 111，不支持 color-mix）：ZCOOL 展示体只有 400 字重，
   600 会被合成粗体挤成重叠字块，这里退回 400 并用细描边补一点厚度。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .brand-cn {
    font-weight: 400;
    -webkit-text-stroke: 0.03em currentColor;
  }
}
</style>
