<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ARCHIVE_TYPES, galleryOf, linksForEntity } from '../data/archive.js'
import { lockScroll } from '../composables/useScrollLock.js'
import MondstadtArt from './MondstadtArt.vue'
import RegionArt from './RegionArt.vue'
import { tones } from '../utils/tones.js'

// 统一「档案详情层」面板：地标 / 人文志 / 文化条目共用一个只读详情视图。
// - 桌面端：右侧抽屉（宽 min(600px, 94vw)，满高）；≤820px：全屏底部面板（自下而上滑入）
// - 内容：封面主图（缺图回退 SVG 插画）、关键词、导语、分节介绍、相关角色 / 地点 / 文化、图集
// - 点相关角色 → emit('character', slug)（由上层复用 CharacterDetail）；点相关地点 / 文化 → emit('entity', id)
// - 面包屑 / 「返回 xx」 → emit('back', index)；关闭 → emit('close')
// - 角色弹窗或灯箱盖在上层时，上层传 suspended=true：面板不再抢 ESC / Tab / 遮罩点击
const props = defineProps({
  /** 解析后的档案实体（archive.js 的 resolveArchiveEntity 结果） */
  entity: { type: Object, required: true },
  /** 当前实体链（面包屑），从最早打开的根到当前实体 */
  trail: { type: Array, default: () => [] },
  /** 上层是否盖着别的弹层（角色档案 / 灯箱） */
  suspended: { type: Boolean, default: false },
  accent: { type: String, default: '#4fd1a5' },
  accent2: { type: String, default: '#e9c46a' },
})
const emit = defineEmits(['close', 'back', 'entity', 'character', 'gallery'])

const panelEl = ref(null)
const scrollEl = ref(null)
const closeBtn = ref(null)

const typeInfo = computed(
  () => ARCHIVE_TYPES[props.entity?.type] || { label: '档案', en: 'ARCHIVE' },
)
const titleId = computed(() => `ar-title-${props.entity?.slug || 'x'}`)
const prev = computed(() =>
  props.trail.length > 1 ? props.trail[props.trail.length - 2] : null,
)
const gallery = computed(() => galleryOf(props.entity))
// 主图加载失败（破图 / 404）时与缺图一样回退 SVG 插画；换实体时重置
const imgFailed = ref(false)
const heroOk = computed(() => Boolean(props.entity?.image) && !imgFailed.value)
const REGION_EN = {
  mondstadt: 'MONDSTADT',
  liyue: 'LIYUE',
  inazuma: 'INAZUMA',
  sumeru: 'SUMERU',
  fontaine: 'FONTAINE',
  natlan: 'NATLAN',
  snezhnaya: 'SNEZHNAYA',
}
const regionEn = computed(() => REGION_EN[props.entity?.region] || 'TIAVAT')
const links = computed(() => {
  const l = linksForEntity(props.entity)
  const self = props.entity.id
  return {
    characters: l.characters,
    spots: l.spots.filter((x) => x.id !== self),
    cultures: l.cultures.filter((x) => x.id !== self),
  }
})
const hasRelated = computed(
  () =>
    links.value.characters.length > 0 ||
    links.value.spots.length > 0 ||
    links.value.cultures.length > 0,
)

let prevFocus = null
let unlock = null

function onBackdrop() {
  if (!props.suspended) emit('close')
}

function focusables() {
  const root = panelEl.value
  if (!root) return []
  return [...root.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter(
    (el) => el.getClientRects().length > 0,
  )
}

function onKeydown(e) {
  if (props.suspended) return
  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
    return
  }
  if (e.key !== 'Tab') return
  const list = focusables()
  if (!list.length) return
  const first = list[0]
  const last = list[list.length - 1]
  const active = document.activeElement
  if (e.shiftKey) {
    if (active === first || !panelEl.value?.contains(active)) {
      e.preventDefault()
      last.focus({ preventScroll: true })
    }
  } else if (active === last || !panelEl.value?.contains(active)) {
    e.preventDefault()
    first.focus({ preventScroll: true })
  }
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

// 面板内下钻（换实体）不销毁组件：滚回顶部、把焦点收回面板
watch(
  () => props.entity?.id,
  () => {
    imgFailed.value = false
    nextTick(() => {
      if (scrollEl.value) scrollEl.value.scrollTop = 0
      if (!props.suspended) panelEl.value?.focus({ preventScroll: true })
    })
  },
)
</script>

<template>
  <Teleport to="body">
    <div
      class="ar-layer"
      :class="{ 'is-suspended': suspended }"
      :style="tones({ '--accent': accent, '--accent-2': accent2 })"
      @click.self="onBackdrop"
    >
      <aside
        ref="panelEl"
        class="ar-panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
      >
        <header class="ar-head">
          <div class="ar-head-row">
            <p class="ar-kicker">
              <span class="ar-kicker-type">{{ typeInfo.label }}</span>
              <i aria-hidden="true"></i>
              <span class="ar-kicker-en">{{ typeInfo.en }} · {{ regionEn }}</span>
            </p>
            <button
              ref="closeBtn"
              type="button"
              class="ar-close"
              aria-label="关闭档案详情"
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
          </div>

          <div v-if="trail.length > 1" class="ar-trail">
            <button
              v-if="prev"
              type="button"
              class="ar-back"
              :aria-label="`返回 ${prev.name}`"
              @click="emit('back', trail.length - 2)"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M13 8H3m4-4L3 8l4 4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>返回 {{ prev.name }}</span>
            </button>
            <nav class="ar-crumbs" aria-label="档案层级">
              <template v-for="(t, i) in trail" :key="t.id">
                <button
                  v-if="i < trail.length - 1"
                  type="button"
                  class="ar-crumb"
                  :aria-label="`回到 ${t.name}`"
                  @click="emit('back', i)"
                >
                  {{ t.name }}
                </button>
                <span v-else class="ar-crumb is-current" aria-current="page">{{ t.name }}</span>
                <span v-if="i < trail.length - 1" class="ar-crumb-sep" aria-hidden="true">›</span>
              </template>
            </nav>
          </div>
        </header>

        <div ref="scrollEl" class="ar-scroll">
          <figure class="ar-hero" :class="{ 'is-fallback': !heroOk }">
            <img
              v-if="heroOk"
              class="ar-hero-img"
              :src="entity.image"
              :alt="entity.imageAlt || entity.name"
              :style="{ objectPosition: entity.focalPoint || '50% 50%' }"
              decoding="async"
              @error="imgFailed = true"
            />
            <div v-else class="ar-hero-fallback" aria-hidden="true">
              <MondstadtArt v-if="entity.region === 'mondstadt'" :symbol="entity.symbol || 'city'" />
              <RegionArt v-else :symbol="entity.symbol || 'city'" />
            </div>
            <span class="ar-hero-shade" aria-hidden="true"></span>
            <figcaption class="ar-hero-cap">
              <span class="ar-hero-glyph" aria-hidden="true">{{ entity.glyph }}</span>
              <span class="ar-hero-titles">
                <h2 :id="titleId">{{ entity.name }}</h2>
                <span class="ar-hero-en">{{ entity.en }}</span>
              </span>
            </figcaption>
            <button
              v-if="gallery.length"
              type="button"
              class="ar-hero-shot"
              :aria-label="`打开 ${entity.name} 实景图集，共 ${gallery.length} 张`"
              @click="emit('gallery', 0)"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect
                  x="2.6"
                  y="4.4"
                  width="14.8"
                  height="11.2"
                  rx="2"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.4"
                />
                <circle cx="7" cy="8.4" r="1.4" fill="currentColor" />
                <path
                  d="M3.4 14l4.2-4 3 2.8 2.6-2.4 3.4 3.4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span>查看实景 · {{ gallery.length }} 张</span>
            </button>
          </figure>

          <p v-if="entity.imageCredit" class="ar-credit">
            {{ entity.imageCredit
            }}<span v-if="entity.imageSource"> · 来源：{{ entity.imageSource }}</span>
          </p>

          <div class="ar-body">
            <ul v-if="entity.keywords?.length" class="ar-keys" aria-label="关键词">
              <li v-for="k in entity.keywords" :key="k">{{ k }}</li>
            </ul>

            <p v-if="entity.summary" class="ar-lead">{{ entity.summary }}</p>
            <p v-if="entity.description" class="ar-desc">{{ entity.description }}</p>

            <section v-if="entity.sections?.length" class="ar-secs" aria-label="分节介绍">
              <article v-for="(s, i) in entity.sections" :key="s.title" class="ar-sec">
                <header class="ar-sec-head">
                  <span class="ar-sec-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
                  <h3>{{ s.title }}</h3>
                  <span v-if="s.en" class="ar-sec-en">{{ s.en }}</span>
                </header>
                <p>{{ s.body }}</p>
              </article>
            </section>

            <section v-if="hasRelated" class="ar-rel-wrap" aria-label="相关档案">
              <h3 class="ar-block-title">相关档案 <span>RELATED</span></h3>

              <template v-if="links.characters.length">
                <h4 class="ar-sub">相关角色</h4>
                <div class="ar-chars">
                  <button
                    v-for="c in links.characters"
                    :key="c.id"
                    type="button"
                    class="ar-char"
                    :aria-label="`打开 ${c.name} 的角色档案`"
                    @click="emit('character', c.slug)"
                  >
                    <img
                      class="ar-char-art"
                      :src="c.character.art"
                      :alt="`${c.name} 立绘`"
                      loading="lazy"
                      decoding="async"
                    />
                    <span class="ar-char-shade" aria-hidden="true"></span>
                    <span class="ar-char-go" aria-hidden="true">角色档案 ↗</span>
                    <span class="ar-char-info">
                      <span class="ar-char-name">{{ c.name }}</span>
                      <span class="ar-char-sub">{{ c.sub }}</span>
                    </span>
                  </button>
                </div>
              </template>

              <template v-if="links.spots.length">
                <h4 class="ar-sub">相关地点</h4>
                <ul class="ar-links">
                  <li v-for="s in links.spots" :key="s.id">
                    <button
                      type="button"
                      class="ar-link"
                      :aria-label="`打开地标档案：${s.name}`"
                      @click="emit('entity', s.id)"
                    >
                      <span class="ar-link-thumb">
                        <img
                          v-if="s.image"
                          :src="s.image"
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                        <span v-else class="ar-link-glyph" aria-hidden="true">{{ s.glyph }}</span>
                      </span>
                      <span class="ar-link-text">
                        <span class="ar-link-name">{{ s.name }}</span>
                        <span class="ar-link-en">{{ s.en }}</span>
                      </span>
                      <span class="ar-link-go" aria-hidden="true">
                        查看档案
                        <svg viewBox="0 0 16 16">
                          <path
                            d="M3 8h9M8.6 4.2 12.4 8l-3.8 3.8"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.4"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </li>
                </ul>
              </template>

              <template v-if="links.cultures.length">
                <h4 class="ar-sub">相关文化</h4>
                <ul class="ar-links">
                  <li v-for="s in links.cultures" :key="s.id">
                    <button
                      type="button"
                      class="ar-link"
                      :aria-label="`打开人文志档案：${s.name}`"
                      @click="emit('entity', s.id)"
                    >
                      <span class="ar-link-thumb">
                        <img
                          v-if="s.image"
                          :src="s.image"
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                        <span v-else class="ar-link-glyph" aria-hidden="true">{{ s.glyph }}</span>
                      </span>
                      <span class="ar-link-text">
                        <span class="ar-link-name">{{ s.name }}</span>
                        <span class="ar-link-en">{{ s.en }}</span>
                      </span>
                      <span class="ar-link-go" aria-hidden="true">
                        查看档案
                        <svg viewBox="0 0 16 16">
                          <path
                            d="M3 8h9M8.6 4.2 12.4 8l-3.8 3.8"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.4"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                  </li>
                </ul>
              </template>
            </section>

            <section v-if="gallery.length" class="ar-gal-wrap" aria-label="实景图集">
              <h3 class="ar-block-title">
                实景图集 <span>GALLERY · {{ gallery.length }}</span>
              </h3>
              <ul class="ar-gal">
                <li v-for="(g, i) in gallery" :key="g.src + i">
                  <button
                    type="button"
                    class="ar-thumb"
                    :aria-label="`查看第 ${i + 1} 张实景：${g.caption || entity.name}`"
                    @click="emit('gallery', i)"
                  >
                    <span class="ar-thumb-frame">
                      <img
                        :src="g.src"
                        :alt="g.alt || g.caption || entity.name"
                        :style="{ objectPosition: g.focalPoint || '50% 50%' }"
                        loading="lazy"
                        decoding="async"
                      />
                      <span class="ar-thumb-zoom" aria-hidden="true">{{ i + 1 }}</span>
                    </span>
                    <span class="ar-thumb-cap">{{ g.caption }}</span>
                  </button>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.ar-layer {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  justify-content: flex-end;
  background: rgba(4, 8, 12, 0.62);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  font-family: var(--font-sans);
  color: var(--ink);
  animation: ar-fade 0.28s ease both;
}
.ar-layer.is-suspended {
  pointer-events: none;
}
@keyframes ar-fade {
  from {
    background: rgba(4, 8, 12, 0);
  }
}

.ar-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(600px, 94vw);
  height: 100vh;
  max-height: 100vh;
  height: 100dvh;
  max-height: 100dvh;
  background:
    radial-gradient(120% 56% at 100% 0%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 60%),
    radial-gradient(100% 46% at 0% 100%, color-mix(in srgb, var(--accent-2) 9%, transparent), transparent 62%),
    linear-gradient(180deg, #0e161d 0%, #090e13 100%);
  border-left: 1px solid color-mix(in srgb, var(--accent-2) 26%, var(--line-2));
  box-shadow:
    -30px 0 80px -40px rgba(0, 0, 0, 0.95),
    inset 1px 0 0 rgba(255, 255, 255, 0.04);
  outline: none;
  animation: ar-panel-in 0.36s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
@keyframes ar-panel-in {
  from {
    opacity: 0;
    translate: 32px 0;
  }
}

/* ── 头部：类型 / 标题层级 ── */
.ar-head {
  position: relative;
  z-index: 3;
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 20px 12px;
  border-bottom: 1px solid color-mix(in srgb, var(--accent-2) 16%, var(--line));
  background: linear-gradient(180deg, rgba(10, 15, 20, 0.92), rgba(10, 15, 20, 0.55));
}
.ar-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.ar-kicker {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  margin: 0;
}
.ar-kicker-type {
  flex: none;
  padding: 3px 8px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 46%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent-2) 10%, transparent);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.16em;
  color: color-mix(in srgb, var(--accent-2) 82%, #ffffff);
  white-space: nowrap;
}
.ar-kicker i {
  flex: none;
  width: 5px;
  height: 5px;
  transform: rotate(45deg);
  background: var(--accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent) 70%, transparent);
}
.ar-kicker-en {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-latin);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.22em;
  color: color-mix(in srgb, var(--accent) 52%, var(--ink-faint));
  white-space: nowrap;
}
.ar-close {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--accent-2) 28%, var(--line-2));
  border-radius: 50%;
  background: rgba(8, 13, 18, 0.6);
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}
.ar-close svg {
  width: 15px;
  height: 15px;
}
.ar-close:hover {
  border-color: color-mix(in srgb, var(--accent-2) 72%, transparent);
  background: color-mix(in srgb, var(--accent-2) 14%, rgba(8, 13, 18, 0.7));
  transform: rotate(90deg);
}
.ar-close:focus-visible,
.ar-back:focus-visible,
.ar-crumb:focus-visible,
.ar-char:focus-visible,
.ar-link:focus-visible,
.ar-thumb:focus-visible,
.ar-hero-shot:focus-visible {
  outline: 2px solid var(--accent-2);
  outline-offset: 2px;
}

.ar-trail {
  display: flex;
  align-items: center;
  gap: 8px 12px;
  flex-wrap: wrap;
}
.ar-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px 5px 8px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 42%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent-2) 9%, transparent);
  color: #f6eedb;
  font: 700 11.5px/1 var(--font-sans);
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
.ar-back svg {
  width: 12px;
  height: 12px;
}
.ar-back:hover {
  border-color: color-mix(in srgb, var(--accent-2) 78%, transparent);
  background: color-mix(in srgb, var(--accent-2) 18%, transparent);
  box-shadow: 0 8px 20px -14px color-mix(in srgb, var(--accent-2) 85%, transparent);
}
.ar-crumbs {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  min-width: 0;
}
.ar-crumb {
  padding: 2px 5px;
  border: 0;
  border-radius: 4px;
  background: none;
  color: color-mix(in srgb, var(--ink) 62%, transparent);
  font: 600 11px/1.4 var(--font-sans);
  letter-spacing: 0.06em;
  cursor: pointer;
}
button.ar-crumb:hover {
  background: color-mix(in srgb, var(--accent-2) 14%, transparent);
  color: #ffffff;
}
.ar-crumb.is-current {
  color: color-mix(in srgb, var(--accent-2) 80%, #ffffff);
  cursor: default;
}
.ar-crumb-sep {
  color: var(--ink-faint);
  font-size: 11px;
}

/* ── 滚动内容 ── */
.ar-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--accent-2) 40%, transparent) transparent;
}
.ar-scroll::-webkit-scrollbar {
  width: 8px;
}
.ar-scroll::-webkit-scrollbar-thumb {
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent-2) 28%, transparent);
}

.ar-hero {
  position: relative;
  margin: 14px 20px 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent-2) 22%, var(--line-2));
  border-radius: 14px;
  background:
    radial-gradient(90% 90% at 50% 30%, color-mix(in srgb, var(--accent) 15%, transparent), transparent 70%),
    linear-gradient(180deg, #10212a, #0a1218);
  isolation: isolate;
}
.ar-hero-img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ar-hero-fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: color-mix(in srgb, var(--accent-2) 70%, #ffffff);
}
.ar-hero-fallback > svg {
  max-width: 58%;
  max-height: 74%;
}
.ar-hero-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(5, 9, 13, 0.08) 0%,
    rgba(5, 9, 13, 0) 32%,
    rgba(5, 9, 13, 0.6) 72%,
    rgba(5, 9, 13, 0.94) 100%
  );
}
.ar-hero-cap {
  position: absolute;
  z-index: 2;
  left: 16px;
  right: 16px;
  bottom: 13px;
  display: flex;
  align-items: flex-end;
  gap: 11px;
  margin: 0;
}
.ar-hero-glyph {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 54%, transparent);
  border-radius: 9px;
  background: rgba(7, 11, 15, 0.62);
  font-family: var(--font-serif);
  font-size: 20px;
  line-height: 1;
  color: color-mix(in srgb, var(--accent-2) 86%, #ffffff);
  backdrop-filter: blur(4px);
}
.ar-hero-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.ar-hero-titles h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(27px, 4.2vw, 36px);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: 0.08em;
  color: #ffffff;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.7);
}
.ar-hero-en {
  font-family: var(--font-latin);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--accent-2) 76%, #ffffff);
}
.ar-hero-shot {
  position: absolute;
  z-index: 3;
  top: 11px;
  right: 11px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  background: rgba(7, 12, 16, 0.62);
  backdrop-filter: blur(8px);
  color: #f6f0e2;
  font: 600 11px/1 var(--font-sans);
  letter-spacing: 0.08em;
  cursor: zoom-in;
  transition: background 0.2s, border-color 0.2s;
}
.ar-hero-shot svg {
  width: 13px;
  height: 13px;
}
.ar-hero-shot:hover {
  border-color: color-mix(in srgb, var(--accent-2) 74%, transparent);
  background: rgba(7, 12, 16, 0.84);
}
.ar-credit {
  margin: 8px 22px 0;
  font-size: 10.5px;
  line-height: 1.6;
  letter-spacing: 0.03em;
  color: var(--ink-faint);
}

.ar-body {
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding: 15px 20px 30px;
}
.ar-keys {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ar-keys li {
  padding: 3px 10px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 34%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent-2) 8%, transparent);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--accent-2) 66%, var(--ink));
}
.ar-lead {
  position: relative;
  margin: 0;
  padding-left: 13px;
  font-family: var(--font-serif);
  font-size: 19px;
  line-height: 1.6;
  letter-spacing: 0.05em;
  color: #f8ecd2;
  text-shadow: 0 0 18px color-mix(in srgb, var(--accent-2) 20%, transparent);
}
.ar-lead::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.52em;
  width: 5px;
  height: 5px;
  transform: rotate(45deg);
  background: var(--accent-2);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent-2) 72%, transparent);
}
.ar-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.9;
  color: var(--ink-dim);
}

.ar-secs {
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  border-top: 1px solid color-mix(in srgb, var(--accent-2) 16%, var(--line));
}
.ar-sec {
  padding: 13px 0 2px;
}
.ar-sec + .ar-sec {
  margin-top: 10px;
  border-top: 1px dashed color-mix(in srgb, var(--accent-2) 15%, var(--line));
}
.ar-sec-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 5px 9px;
  margin-bottom: 5px;
}
.ar-sec-no {
  font-family: var(--font-latin);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: color-mix(in srgb, var(--accent-2) 78%, #ffffff);
}
.ar-sec-head h3 {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #ffffff;
}
.ar-sec-en {
  font-family: var(--font-latin);
  font-size: 9.5px;
  letter-spacing: 0.2em;
  color: var(--ink-faint);
}
.ar-sec p {
  margin: 0;
  font-size: 13px;
  line-height: 1.9;
  color: color-mix(in srgb, var(--ink-dim) 96%, transparent);
}

/* ── 相关档案 ── */
.ar-rel-wrap,
.ar-gal-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 7px;
  padding-top: 15px;
  border-top: 1px solid color-mix(in srgb, var(--accent-2) 16%, var(--line));
}
.ar-block-title {
  display: flex;
  align-items: baseline;
  gap: 9px;
  margin: 0;
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #ffffff;
}
.ar-block-title span {
  font-family: var(--font-latin);
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.22em;
  color: var(--ink-faint);
}
.ar-sub {
  margin: 3px 0 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: color-mix(in srgb, var(--accent) 62%, var(--ink-dim));
}
.ar-sub::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 4px;
  margin-right: 7px;
  transform: rotate(45deg);
  background: var(--accent);
  vertical-align: 2px;
}
.ar-chars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.ar-char {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  padding: 0;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent-2) 22%, var(--line-2));
  border-radius: 12px;
  background:
    radial-gradient(110% 70% at 50% 24%, color-mix(in srgb, var(--accent) 24%, transparent), transparent 66%),
    linear-gradient(180deg, #111c24 0%, #080d12 100%);
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  isolation: isolate;
  transition: border-color 0.2s, transform 0.2s, box-shadow 0.25s;
}
.ar-char:hover {
  border-color: color-mix(in srgb, var(--accent-2) 64%, transparent);
  transform: translateY(-2px);
  box-shadow: 0 16px 28px -20px color-mix(in srgb, var(--accent-2) 75%, transparent);
}
.ar-char-art {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 52% 22%;
  transition: scale 0.4s ease;
}
.ar-char:hover .ar-char-art {
  scale: 1.06;
}
.ar-char-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(180deg, rgba(5, 9, 13, 0) 42%, rgba(5, 9, 13, 0.86) 78%, #05090d 100%);
  pointer-events: none;
}
.ar-char-go {
  position: absolute;
  z-index: 3;
  top: 7px;
  right: 7px;
  padding: 3px 7px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 44%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, #0a1015 72%, transparent);
  font-size: 9.5px;
  line-height: 1.3;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--accent-2) 76%, #ffffff);
  backdrop-filter: blur(6px);
  white-space: nowrap;
  opacity: 0;
  translate: 0 -3px;
  transition: opacity 0.2s ease, translate 0.2s ease;
}
.ar-char:hover .ar-char-go,
.ar-char:focus-visible .ar-char-go {
  opacity: 1;
  translate: 0 0;
}
@media (hover: none) {
  .ar-char-go {
    opacity: 1;
    translate: 0 0;
  }
}
.ar-char-info {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 18px 10px 9px;
}
.ar-char-name {
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.15;
  letter-spacing: 0.08em;
  color: #ffffff;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.6);
}
.ar-char-sub {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 10px;
  letter-spacing: 0.04em;
  color: color-mix(in srgb, var(--accent-2) 60%, var(--ink-dim));
  white-space: nowrap;
}

.ar-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ar-link {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  padding: 8px 10px 8px 8px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 18%, var(--line-2));
  border-radius: 11px;
  background: linear-gradient(180deg, rgba(17, 28, 36, 0.86), rgba(10, 17, 23, 0.86));
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.2s;
}
.ar-link:hover {
  border-color: color-mix(in srgb, var(--accent-2) 58%, transparent);
  background: linear-gradient(180deg, rgba(22, 36, 46, 0.92), rgba(11, 19, 26, 0.92));
  transform: translateX(2px);
}
.ar-link-thumb {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 68px;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 7px;
  background: color-mix(in srgb, var(--accent) 12%, #0b141a);
}
.ar-link-thumb img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ar-link-glyph {
  font-family: var(--font-serif);
  font-size: 20px;
  color: color-mix(in srgb, var(--accent-2) 82%, #ffffff);
}
.ar-link-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}
.ar-link-name {
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #ffffff;
  white-space: nowrap;
}
.ar-link-en {
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-latin);
  font-size: 9.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--accent-2) 46%, var(--ink-faint));
  white-space: nowrap;
}
.ar-link-go {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--accent-2) 58%, var(--ink-dim));
  white-space: nowrap;
}
.ar-link-go svg {
  width: 12px;
  height: 12px;
  transition: transform 0.2s;
}
.ar-link:hover .ar-link-go {
  color: color-mix(in srgb, var(--accent-2) 84%, #ffffff);
}
.ar-link:hover .ar-link-go svg {
  transform: translateX(2px);
}

/* ── 图集缩略图 ── */
.ar-gal {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ar-thumb {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.ar-thumb-frame {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent-2) 20%, var(--line-2));
  border-radius: 9px;
  background: #0b141a;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.ar-thumb-frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: scale 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ar-thumb:hover .ar-thumb-frame {
  border-color: color-mix(in srgb, var(--accent-2) 66%, transparent);
  box-shadow: 0 12px 24px -18px color-mix(in srgb, var(--accent-2) 80%, transparent);
}
.ar-thumb:hover .ar-thumb-frame img {
  scale: 1.06;
}
.ar-thumb-zoom {
  position: absolute;
  right: 7px;
  bottom: 7px;
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  background: rgba(7, 12, 16, 0.66);
  font-family: var(--font-latin);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #f6f0e2;
}
.ar-thumb-cap {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 11px;
  line-height: 1.4;
  letter-spacing: 0.03em;
  color: var(--ink-dim);
  white-space: nowrap;
}

/* ── 移动端：全屏底部面板 ── */
@media (max-width: 820px) {
  .ar-layer {
    align-items: flex-end;
  }
  .ar-panel {
    width: 100%;
    max-width: 100%;
    height: 100vh;
    height: 100dvh;
    border-left: 0;
    border-top: 1px solid color-mix(in srgb, var(--accent-2) 30%, var(--line-2));
    border-radius: 18px 18px 0 0;
    box-shadow: 0 -24px 60px -30px rgba(0, 0, 0, 0.95);
    animation-name: ar-sheet-in;
  }
  @keyframes ar-sheet-in {
    from {
      opacity: 0;
      translate: 0 40px;
    }
  }
  .ar-head {
    padding: 14px 16px 10px;
  }
  .ar-hero {
    margin: 12px 16px 0;
  }
  .ar-credit {
    margin: 8px 18px 0;
  }
  .ar-body {
    padding: 14px 16px 32px;
  }
  .ar-hero-titles h2 {
    font-size: 28px;
  }
  .ar-lead {
    font-size: 17.5px;
  }
  .ar-link-go {
    display: none;
  }
}

@media (max-width: 420px) {
  .ar-chars {
    gap: 8px;
  }
  .ar-char-name {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ar-layer,
  .ar-panel {
    animation: none;
  }
  .ar-char,
  .ar-char-art,
  .ar-link,
  .ar-thumb-frame img,
  .ar-close {
    transition: none;
  }
  .ar-close:hover {
    transform: none;
  }
  .ar-char:hover {
    transform: none;
  }
  .ar-link:hover {
    transform: none;
  }
}
</style>
