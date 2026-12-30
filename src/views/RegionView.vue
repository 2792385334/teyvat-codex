<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { countries } from '../data/countries.js'
import { characters, elementAccentMap } from '../data/characters.js'
import { regionDetails } from '../data/regionDetails.js'
import { regionHeroes } from '../data/heroes.js'
import { archonSpines } from '../data/archonSpines.js'
import { regionCrest } from '../data/worldShowcase.js'
import { archiveEntities, galleryOf } from '../data/archive.js'
import { attachAutoScroll, detachAutoScroll, holdAutoScroll } from '../composables/useAutoScroll.js'
import { useArchonShowcase } from '../composables/useArchonShowcase.js'
import { useArchiveLayer } from '../composables/useArchiveLayer.js'
import { tones } from '../utils/tones.js'
import MondstadtHero from '../components/MondstadtHero.vue'
import WallpaperHero from '../components/WallpaperHero.vue'
import MondstadtArt from '../components/MondstadtArt.vue'
import MondstadtRoute from '../components/routes/MondstadtRoute.vue'
import LiyueRoute from '../components/routes/LiyueRoute.vue'
import InazumaRoute from '../components/routes/InazumaRoute.vue'
import SumeruRoute from '../components/routes/SumeruRoute.vue'
import FontaineRoute from '../components/routes/FontaineRoute.vue'
import NatlanRoute from '../components/routes/NatlanRoute.vue'
import SnezhnayaRoute from '../components/routes/SnezhnayaRoute.vue'
import RegionArt from '../components/RegionArt.vue'
import SpineStage from '../components/SpineStage.vue'
import CharacterDetail from '../components/CharacterDetail.vue'
import ArchivePanel from '../components/ArchivePanel.vue'
import ArchiveLightbox from '../components/ArchiveLightbox.vue'

// 滚动进入视口时显现；对有 CSS transform/动画的元素不冲突（只动 opacity 与 translate）
const vReveal = {
  mounted(el, binding) {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.style.setProperty('--reveal-delay', `${binding.value || 0}ms`)
    el.classList.add('reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-in')
            io.disconnect()
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    )
    io.observe(el)
    el._revealIo = io
  },
  unmounted(el) {
    el._revealIo?.disconnect()
  },
}

const route = useRoute()
const index = computed(() => countries.findIndex((c) => c.slug === route.params.slug))
const country = computed(() => (index.value >= 0 ? countries[index.value] : null))
const no = computed(() => String(index.value + 1).padStart(2, '0'))
const cast = computed(() =>
  country.value ? characters.filter((c) => c.region === country.value.slug) : [],
)
const details = computed(() =>
  country.value ? (regionDetails[country.value.slug] ?? null) : null,
)
const featured = computed(() => cast.value.find((c) => c.role === '神') ?? null)
// 其余角色保留原始编号（No.02 起），按元素筛选时编号不重排
const restAll = computed(() =>
  cast.value
    .filter((c) => c !== featured.value)
    .map((c, i) => ({ ...c, no: i + 2 })),
)
const activeElement = ref('全部')
const filterChips = computed(() => {
  const rest = restAll.value
  if (rest.length <= 5) return []
  const order = ['风', '岩', '雷', '草', '水', '火', '冰']
  return [
    { key: '全部', count: rest.length, color: country.value?.accent2 ?? '#e9c46a' },
    ...order
      .filter((e) => rest.some((c) => c.element === e))
      .map((e) => ({
        key: e,
        count: rest.filter((c) => c.element === e).length,
        color: elementAccentMap[e] || 'var(--accent-2)',
      })),
  ]
})
// 角色列表默认只展示「神卡 + 6 位核心」；其余以「查看全部 N 位」展开，减少页面后半段的篇幅
// 切国家或切换元素筛选时收起回默认，避免展开态跨页面沿用
const INITIAL_REST_COUNT = 6
const showAllCast = ref(false)
const canCollapseCast = computed(() => restAll.value.length > INITIAL_REST_COUNT)
const castCollapsed = computed(
  () => activeElement.value === '全部' && canCollapseCast.value && !showAllCast.value,
)
const visibleRest = computed(() =>
  castCollapsed.value ? restCast.value.slice(0, INITIAL_REST_COUNT) : restCast.value,
)
const hiddenRestCount = computed(() => Math.max(0, restCast.value.length - visibleRest.value.length))
watch(activeElement, () => {
  showAllCast.value = false
})
const restCast = computed(() =>
  activeElement.value === '全部'
    ? restAll.value
    : restAll.value.filter((c) => c.element === activeElement.value),
)
const hero = computed(() => (country.value ? (regionHeroes[country.value.slug] ?? null) : null))
const crest = computed(() => (country.value ? (regionCrest[country.value.slug] ?? '') : ''))
const spine = computed(() => (country.value ? (archonSpines[country.value.slug] ?? null) : null))
// 代表神卡：七神静态立绘（官方抽卡插画）与 Spine 动态立绘自动交替展示
const featuredEl = ref(null)
const {
  canSwap: archonCanSwap,
  isSpine: archonSpine,
  isSwapping: archonSwapping,
  onReady: onArchonReady,
  onFail: onArchonFail,
} = useArchonShowcase({
  enabled: computed(() => Boolean(spine.value && featured.value)),
  target: featuredEl,
})

// ── 角色档案详情层：点任意角色卡（含代表神卡）打开，关闭后焦点归还触发卡片 ──
const detailChar = ref(null)
// 神卡在详情层里继续用 Spine 动态立绘（仅已启用动态立绘的五国）；其余角色走静态立绘
const detailSpine = computed(() =>
  detailChar.value && detailChar.value.role === '神' ? (archonSpines[detailChar.value.region] ?? null) : null,
)
// 角色在本国名册里的序号（与卡片左上角 No. 一致）
const detailNo = computed(() => {
  if (!detailChar.value) return 0
  const i = cast.value.findIndex((c) => c.slug === detailChar.value.slug)
  return i >= 0 ? i + 1 : 0
})

function openDetail(c, e) {
  if (!c) return
  // 先把焦点落到触发的卡片上（程序化 click 不一定聚焦），关闭弹层时才能把焦点还回去
  const trigger = e?.currentTarget
  if (trigger && typeof trigger.focus === 'function' && document.activeElement !== trigger) {
    trigger.focus({ preventScroll: true })
  }
  // 弹层打开期间先停住自动慢滚，避免背景页面偷偷下滑
  holdAutoScroll(3600000)
  detailChar.value = c
}

function closeDetail() {
  if (!detailChar.value) return
  detailChar.value = null
  // 让自动慢滚在下一帧接着走（原本关掉或已到底时此调用无副作用）
  holdAutoScroll(1)
}

function onDetailKey(e, c) {
  if (e.target !== e.currentTarget) return
  e.preventDefault()
  openDetail(c, e)
}

watch(
  () => route.params.slug,
  () => {
    activeElement.value = '全部'
    showAllCast.value = false
    detailChar.value = null
    trailHover.value = -1
    lightbox.value = null
  },
)

// ── 「档案网络」：地标卡 / 人文志卡 / 地图节点 → 统一档案详情层 ──
// 七国全部启用：只要该国有档案实体（6 地标 + 3 人文志）就渲染封面并挂 role / data-archive-id。
// 七国各自有签名路线地图（公共骨架 RegionRoute + 各国场景 XxxRoute + data/routes/<slug>.js）；
// 详情层栈、hash 深链（#spot-city / #culture-knights / #character-jean）与浏览器返回由 useArchiveLayer 负责。
const isMondstadt = computed(() => country.value?.slug === 'mondstadt')
const supportsArchive = computed(() => {
  const slug = country.value?.slug
  if (!slug) return false
  if (slug === 'mondstadt') return true
  return Object.values(archiveEntities).some((e) => e.region === slug)
})
// 各国路线地图组件（每个组件只提供自己的 SVG 场景，其余交互全部复用 RegionRoute）
const routeComponents = {
  mondstadt: MondstadtRoute,
  liyue: LiyueRoute,
  inazuma: InazumaRoute,
  sumeru: SumeruRoute,
  fontaine: FontaineRoute,
  natlan: NatlanRoute,
  snezhnaya: SnezhnayaRoute,
}
const routeComp = computed(() => (country.value ? routeComponents[country.value.slug] ?? null : null))
const hasRoute = computed(() => Boolean(routeComp.value))
// 图片加载失败（破图 / 404）时回退到 SVG 插画：按 src 记录失败项，缺图回退逻辑对七国一致
const failedArt = reactive(new Set())
const artOk = (entity) => Boolean(entity?.image) && !failedArt.has(entity.image)
const onArtError = (entity) => {
  if (entity?.image) failedArt.add(entity.image)
}
const {
  isOpen: archiveOpen,
  currentEntity: archiveEntity,
  currentChar: archiveChar,
  entityTrail: archiveTrail,
  openEntity,
  openCharacter,
  closeCharacter,
  closeAll: closeArchive,
  backToEntityIndex,
  attach: attachArchive,
  detach: detachArchive,
} = useArchiveLayer()

// 「选中」不再是独立状态：直接跟随档案层当前查看的地标 / 人文志，关闭后自然回到无选中
const activeSpotIndex = computed(() => {
  if (!hasRoute.value || !archiveOpen.value) return -1
  const list = details.value?.landmarks ?? []
  const trail = archiveTrail.value
  for (let i = trail.length - 1; i >= 0; i--) {
    if (trail[i].type !== 'spot') continue
    const idx = list.findIndex((l) => l.id === trail[i].slug)
    if (idx >= 0) return idx
  }
  return -1
})
const activeCultureId = computed(() => {
  if (!supportsArchive.value || !archiveOpen.value) return ''
  const trail = archiveTrail.value
  for (let i = trail.length - 1; i >= 0; i--) {
    if (trail[i].type === 'culture') return trail[i].slug
  }
  return ''
})

// 七国路线地图：悬停预览由地图节点（桌面）驱动；未悬停时高亮当前查看的地标
const trailHover = ref(-1)
const linkedSpot = computed(() => (trailHover.value >= 0 ? trailHover.value : activeSpotIndex.value))

const spotList = () => details.value?.landmarks ?? []
// 卡片 → 注册表实体（未知 id 安全返回 null，模板据此回退到 SVG 插画）
const spotEntity = (l) => (supportsArchive.value && l?.id ? archiveEntities[`spot:${l.id}`] || null : null)
const cultureEntity = (c) => (supportsArchive.value && c?.id ? archiveEntities[`culture:${c.id}`] || null : null)
const galleryCount = (entity) => (entity ? galleryOf(entity).length : 0)

function openSpot(l, trigger) {
  if (!spotEntity(l)) return
  openEntity(`spot:${l.id}`, { trigger: trigger || null })
}
function openCulture(c, trigger) {
  if (!cultureEntity(c)) return
  openEntity(`culture:${c.id}`, { trigger: trigger || null })
}

// 整卡可点：Enter / Space 等价于点击（卡片内的「查看实景」按钮自己处理按键，不冒泡到这里）
function onArchiveKey(e, opener, arg) {
  if (e.target !== e.currentTarget) return
  if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return
  e.preventDefault()
  opener(arg, e.currentTarget)
}

// 地图节点 / 手机节点条：打开对应风物档案，不滚动页面；关闭后回到原滚动位置并把焦点还给节点
// 节点 data-spot 直接用档案实体 id（spot:<landmark id>），与 archiveEntities 的 key 一致
function onTrailPick(i, trigger) {
  const l = spotList()[i]
  if (!l) return
  const el = trigger || document.querySelector(`.tnode[data-spot="spot:${l.id}"], .tchip[data-spot="spot:${l.id}"]`)
  openSpot(l, el)
}

// 实景灯箱：卡片封面 / 「查看实景」/ 详情层图集缩略图共用
const lightbox = ref(null) // { entityId, items, index, title }
function openGallery(entity, index = 0) {
  const items = entity ? galleryOf(entity) : []
  if (!items.length) return
  lightbox.value = {
    entityId: entity.id,
    items,
    index: Math.min(Math.max(0, index), items.length - 1),
    title: entity.name,
  }
}
function closeLightbox() {
  lightbox.value = null
}
function openSpotGallery(l, e) {
  e?.stopPropagation?.()
  openGallery(spotEntity(l), 0)
}
function openCultureGallery(c, e) {
  e?.stopPropagation?.()
  openGallery(cultureEntity(c), 0)
}
function onPanelGallery(i) {
  if (archiveEntity.value) openGallery(archiveEntity.value, i)
}

// 档案层里复用的角色档案弹窗：编号与代表神卡沿用本国名册
const archiveCharNo = computed(() => {
  const slug = archiveChar.value?.slug
  if (!slug) return 0
  const i = cast.value.findIndex((c) => c.slug === slug)
  return i >= 0 ? i + 1 : 0
})
const archiveCharSpine = computed(() =>
  archiveChar.value && archiveChar.value.character.role === '神'
    ? (archonSpines[archiveChar.value.character.region] ?? null)
    : null,
)

// 进入国家专题页后自动慢速向下滚动（右下角小控件可关闭；设置会记住）
// 记下本次挂载的 token：切换地区时旧页延迟卸载不会误关新页的自动慢滚
let autoScrollToken = null
onMounted(() => {
  if (country.value) autoScrollToken = attachAutoScroll()
  // 七国：接管 #spot-xxx / #culture-xxx / #character-xxx 深链与浏览器返回
  if (supportsArchive.value) attachArchive()
})
onBeforeUnmount(() => {
  detachAutoScroll(autoScrollToken)
  autoScrollToken = null
  detachArchive()
})
</script>

<template>
  <article
    v-if="country"
    class="region is-rich"
    :style="tones({ '--accent': country.accent, '--accent-2': country.accent2 })"
  >
    <header class="head">
      <div class="head-main">
        <p class="eyebrow">
          <span
            v-if="crest"
            class="eyebrow-crest"
            :style="{ '--crest': `url(${crest})` }"
            aria-hidden="true"
          ></span>
          <span class="eyebrow-cn">{{ country.epithet }}</span>
          <span class="sep" aria-hidden="true"></span>
          <span class="eyebrow-latin">N°{{ no }} / 07 · {{ country.elementEn }}</span>
        </p>
        <div class="title-row">
          <h1>{{ country.name }}</h1>
          <span class="en">{{ country.en }}</span>
        </div>
      </div>

      <p class="god">
        <span class="god-badge" aria-hidden="true">{{ country.element }}</span>
        <span class="god-text">
          <span class="god-label">{{ country.godLabel }}</span>
          <span class="god-name">{{ country.god }}</span>
        </span>
      </p>
    </header>

    <MondstadtHero v-if="country.slug === 'mondstadt'" :tagline="details?.tagline" :crest="crest" />
    <WallpaperHero
      v-else-if="hero && details?.tagline"
      :img="hero.img"
      :crest="crest"
      :alt="hero.alt"
      :fx="hero.fx"
      :pos="hero.pos"
      :mpos="hero.mpos"
      :kicker="details.heroKicker"
      :tagline="details.tagline"
      :desc="details.heroDesc"
      :stamp="country.en.toUpperCase()"
    />
    <section v-else class="banner" aria-label="主视觉占位">
      <span class="banner-note">主视觉 · 待补</span>
    </section>

    <p v-if="details?.lead" v-reveal class="lead">
      <span class="lead-drop" aria-hidden="false">{{ details.lead.slice(0, 2) }}</span>{{ details.lead.slice(2) }}
    </p>

    <section v-if="details?.landmarks?.length" class="chapter chapter--landmarks" aria-labelledby="landmarks-title">
      <div v-reveal class="chapter-head">
        <span class="chapter-no">01</span>
        <h2 id="landmarks-title">风物地标</h2>
        <span class="chapter-sub">
          LANDMARKS · {{ details.landmarks.length }} 处地标
        </span>
      </div>

      <!-- 七国签名路线地图（公共骨架 RegionRoute；节点点击打开对应风物档案，卡片悬停/聚焦同理） -->
      <component
        :is="routeComp"
        v-if="routeComp"
        :key="country.slug"
        v-reveal="40"
        :spots="details.landmarks"
        :active="activeSpotIndex"
        :hover="trailHover"
        @hover="trailHover = $event"
        @select="onTrailPick"
      />

      <div class="landmark-grid">
        <article
          v-for="(l, i) in details.landmarks"
          :key="l.name"
          v-reveal="i * 70"
          class="landmark"
          :class="{
            'is-archive': supportsArchive && !!spotEntity(l),
            'is-linked': hasRoute && linkedSpot === i,
            'is-selected': supportsArchive && activeSpotIndex === i,
          }"
          :data-spot="hasRoute && l.id ? `spot:${l.id}` : undefined"
          :data-archive-id="spotEntity(l) ? `spot:${l.id}` : undefined"
          :role="spotEntity(l) ? 'button' : undefined"
          :tabindex="spotEntity(l) ? 0 : undefined"
          :aria-label="spotEntity(l) ? `查看风物档案：${l.name}` : undefined"
          @click="openSpot(l, $event.currentTarget)"
          @keydown="onArchiveKey($event, openSpot, l)"
          @mouseenter="hasRoute && (trailHover = i)"
          @mouseleave="hasRoute && (trailHover = -1)"
          @focus="hasRoute && (trailHover = i)"
          @blur="hasRoute && (trailHover = -1)"
        >
          <span class="landmark-no" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="landmark-art">
            <!-- 七国：有实景图就用 16:9 封面（点击进灯箱）；缺图或加载失败时回退到 SVG 风物插画 -->
            <template v-if="spotEntity(l)">
              <button
                v-if="artOk(spotEntity(l))"
                type="button"
                class="landmark-media"
                :aria-label="`查看 ${l.name} 实景图集，共 ${galleryCount(spotEntity(l))} 张`"
                @click.stop="openSpotGallery(l, $event)"
              >
                <img
                  class="landmark-cover"
                  :src="spotEntity(l).image"
                  :alt="spotEntity(l).imageAlt || l.name"
                  :style="{ objectPosition: spotEntity(l).focalPoint || '50% 50%' }"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  @error="onArtError(spotEntity(l))"
                />
                <span v-if="galleryCount(spotEntity(l)) > 1" class="landmark-shot" aria-hidden="true">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <rect
                      x="2.6"
                      y="4.4"
                      width="14.8"
                      height="11.2"
                      rx="2"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <circle cx="7" cy="8.4" r="1.4" fill="currentColor" />
                    <path
                      d="M3.4 14l4.2-4 3 2.8 2.6-2.4 3.4 3.4"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  {{ galleryCount(spotEntity(l)) }} 张实景
                </span>
              </button>
              <template v-else>
                <MondstadtArt v-if="isMondstadt" :symbol="l.symbol" />
                <RegionArt v-else :symbol="l.symbol" />
              </template>
            </template>
            <MondstadtArt v-else-if="isMondstadt" :symbol="l.symbol" />
            <RegionArt v-else :symbol="l.symbol" />
          </div>
          <div class="landmark-body">
            <div class="landmark-top">
              <h3>{{ l.name }}</h3>
              <span class="landmark-en">{{ l.en }}</span>
            </div>
            <p class="landmark-desc">{{ l.desc }}</p>
            <ul class="tags">
              <li v-for="t in l.tags" :key="t">{{ t }}</li>
            </ul>
            <span v-if="spotEntity(l)" class="archive-cta" aria-hidden="true">
              <span>查看档案</span>
              <i>↗</i>
            </span>
          </div>
        </article>
      </div>
    </section>

    <section v-if="details?.culture?.length" class="chapter chapter--culture" aria-labelledby="culture-title">
      <div v-reveal class="chapter-head">
        <span class="chapter-no">02</span>
        <h2 id="culture-title">人文志</h2>
        <span class="chapter-sub">CULTURE · {{ details.cultureNote || '风中的日常' }}</span>
      </div>
      <div class="culture-list">
        <article
          v-for="(c, i) in details.culture"
          :key="c.name"
          v-reveal="i * 80"
          class="culture-item"
          :class="{
            'is-archive': supportsArchive && !!cultureEntity(c),
            'is-selected': supportsArchive && !!c.id && activeCultureId === c.id,
          }"
          :data-culture="i"
          :data-archive-id="cultureEntity(c) ? `culture:${c.id}` : undefined"
          :role="cultureEntity(c) ? 'button' : undefined"
          :tabindex="cultureEntity(c) ? 0 : undefined"
          :aria-label="cultureEntity(c) ? `查看人文志档案：${c.name}` : undefined"
          @click="openCulture(c, $event.currentTarget)"
          @keydown="onArchiveKey($event, openCulture, c)"
        >
          <!-- 七国：人文志卡也带 16:9 实景封面；缺图或加载失败时回退 SVG 插画 -->
          <div v-if="cultureEntity(c)" class="culture-cover">
            <button
              v-if="artOk(cultureEntity(c))"
              type="button"
              class="landmark-media"
              :aria-label="`查看 ${c.name} 实景图集，共 ${galleryCount(cultureEntity(c))} 张`"
              @click.stop="openCultureGallery(c, $event)"
            >
              <img
                class="landmark-cover"
                :src="cultureEntity(c).image"
                :alt="cultureEntity(c).imageAlt || c.name"
                :style="{ objectPosition: cultureEntity(c).focalPoint || '50% 50%' }"
                loading="lazy"
                decoding="async"
                draggable="false"
                @error="onArtError(cultureEntity(c))"
              />
              <span v-if="galleryCount(cultureEntity(c)) > 1" class="landmark-shot" aria-hidden="true">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <rect
                    x="2.6"
                    y="4.4"
                    width="14.8"
                    height="11.2"
                    rx="2"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                  <circle cx="7" cy="8.4" r="1.4" fill="currentColor" />
                  <path
                    d="M3.4 14l4.2-4 3 2.8 2.6-2.4 3.4 3.4"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                {{ galleryCount(cultureEntity(c)) }} 张实景
              </span>
            </button>
            <template v-else>
              <MondstadtArt v-if="isMondstadt" :symbol="cultureEntity(c).symbol || 'city'" />
              <RegionArt v-else :symbol="cultureEntity(c).symbol || 'harbor'" />
            </template>
          </div>
          <span class="culture-no">{{ String(i + 1).padStart(2, '0') }}</span>
          <div class="culture-body">
            <div class="culture-title">
              <h3>{{ c.name }}</h3>
              <span class="culture-en">{{ c.en }}</span>
            </div>
            <p>{{ c.desc }}</p>
            <span v-if="cultureEntity(c)" class="archive-cta" aria-hidden="true">
              <span>查看档案</span>
              <i>↗</i>
            </span>
          </div>
          <span class="culture-mark">{{ c.mark }}</span>
        </article>
      </div>
    </section>

    <section class="cast cast--chars">
      <div v-reveal class="cast-head">
        <span class="chapter-no">03</span>
        <h2>角色</h2>
        <span class="cast-sub">CHARACTERS · {{ cast.length ? `${cast.length} 位` : '待补' }}</span>
      </div>

      <div
        v-if="filterChips.length"
        v-reveal="40"
        class="cast-filter"
        role="group"
        aria-label="按元素筛选其余角色"
      >
        <button
          v-for="f in filterChips"
          :key="f.key"
          type="button"
          class="chip"
          :class="{ 'is-on': activeElement === f.key }"
          :style="tones({ '--chip': f.color })"
          :aria-pressed="activeElement === f.key"
          @click="activeElement = f.key"
        >
          <span>{{ f.key }}</span>
          <span class="chip-n">{{ f.count }}</span>
        </button>
        <span class="filter-note" aria-hidden="true">元素筛选 · 点击卡片查看档案</span>
      </div>

      <template v-if="cast.length">
        <article
          v-if="featured"
          ref="featuredEl"
          v-reveal
          class="featured-card"
          :data-char="featured.slug"
          :style="tones({ '--c-accent': featured.accent })"
          role="button"
          tabindex="0"
          :aria-label="`查看 ${featured.name} 的角色档案`"
          @click="openDetail(featured, $event)"
          @keydown.enter.space.prevent="onDetailKey($event, featured)"
        >
          <span class="slot-no">No.01</span>
          <span class="featured-glyph" aria-hidden="true">{{ featured.element }}</span>
          <!-- 展示舞台：静态七神立绘与 Spine 动态立绘叠在同一块区域里自动交替，尺寸/对齐不变 -->
          <div
            class="featured-stage archon-stage"
            :class="{ 'is-spine': archonSpine, 'is-swapping': archonSwapping }"
          >
            <div
              class="featured-still archon-still"
              :data-region="featured.region"
              data-still="card"
            >
              <img
                class="featured-img"
                :src="featured.art"
                :alt="`${featured.name} 立绘`"
                loading="lazy"
              />
            </div>
            <div v-if="spine" class="featured-live archon-live">
              <SpineStage
                class="featured-spine"
                :src="spine.base"
                :version="spine.version"
                :anim="spine.anim"
                :blink="spine.blink || ''"
                :anchor="spine.anchor || 'center'"
                :label="`${featured.name} 动态立绘（Spine 骨骼动画）`"
                @ready="onArchonReady"
                @fail="onArchonFail"
              />
            </div>
            <span class="featured-bloom archon-bloom" aria-hidden="true"></span>
          </div>
          <span class="featured-shade" aria-hidden="true"></span>
          <span class="featured-edge" aria-hidden="true">{{ featured.en }} · {{ featured.element }}</span>
          <div class="featured-info">
            <p class="featured-kicker">
              <span class="featured-star" aria-hidden="true"></span>
              <span>代表 · REPRESENTATIVE</span>
            </p>
            <div class="featured-name">
              <h3>{{ featured.name }}</h3>
              <span class="char-en">{{ featured.en }}</span>
            </div>
            <p class="featured-title">{{ featured.title }}</p>
            <p class="featured-desc">{{ featured.summary }}</p>
            <div class="featured-meta">
              <span class="meta-pill">{{ featured.element }}元素</span>
              <span class="meta-pill">{{ featured.role }}</span>
              <span
                v-if="archonCanSwap"
                class="meta-pill meta-pill--live"
                :class="{ 'is-still': !archonSpine }"
              >
                <i class="live-dot" aria-hidden="true"></i>
                <span class="live-label">
                  <span :class="{ 'is-on': archonSpine }">动态立绘 · SPINE</span>
                  <span :class="{ 'is-on': !archonSpine }">七神立绘 · ILLUST</span>
                </span>
              </span>
              <span class="meta-pill meta-pill--open">角色档案 <i aria-hidden="true">↗</i></span>
            </div>
          </div>
          <span class="featured-corner tr" aria-hidden="true"></span>
          <span class="featured-corner bl" aria-hidden="true"></span>
        </article>

        <div id="cast-rest-grid" class="cast-grid cards">
          <article
            v-for="(c, i) in visibleRest"
            :key="c.slug"
            v-reveal="80 + Math.min(i, 10) * 55"
            class="cast-card"
            :data-char="c.slug"
            :style="tones({ '--c-accent': c.accent })"
            role="button"
            tabindex="0"
            :aria-label="`查看 ${c.name} 的角色档案`"
            @click="openDetail(c, $event)"
            @keydown.enter.space.prevent="onDetailKey($event, c)"
          >
            <span class="slot-no">No.{{ String(c.no).padStart(2, '0') }}</span>
            <span class="cast-glyph" aria-hidden="true">{{ c.element }}</span>
            <img class="cast-art" :src="c.art" :alt="`${c.name} 立绘`" loading="lazy" />
            <span class="cast-floor" aria-hidden="true"></span>
            <span class="cast-elem" aria-hidden="true">{{ c.element }}</span>
            <span class="cast-open" aria-hidden="true">角色档案 ↗</span>
            <div class="cast-info">
              <div class="cast-title-row">
                <h3>{{ c.name }}</h3>
                <span class="char-en">{{ c.en }}</span>
              </div>
              <p class="cast-role">
                <span>{{ c.title || c.role }}</span>
                <span class="cast-dot" aria-hidden="true"></span>
                <span>{{ c.element }}元素</span>
              </p>
            </div>
          </article>
        </div>

        <div v-if="canCollapseCast && activeElement === '全部'" class="cast-more">
          <button
            type="button"
            class="cast-more-btn"
            aria-controls="cast-rest-grid"
            :aria-expanded="showAllCast ? 'true' : 'false'"
            @click="showAllCast = !showAllCast"
          >
            <span v-if="!showAllCast">
              查看全部 {{ restAll.length }} 位
              <em>还有 {{ hiddenRestCount }} 位未展示</em>
            </span>
            <span v-else>
              收起角色列表
              <em>只看核心 {{ INITIAL_REST_COUNT + (featured ? 1 : 0) }} 位</em>
            </span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M4.5 7.5L10 13l5.5-5.5"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <span class="cast-more-line" aria-hidden="true"></span>
        </div>
      </template>

      <div v-else class="cast-grid">
        <div v-for="n in 5" :key="n" class="slot">
          <span class="slot-no">No.{{ String(n).padStart(2, '0') }}</span>
          <span class="slot-mark" aria-hidden="true"></span>
          <span class="slot-label">立绘待补</span>
        </div>
      </div>
    </section>

    <!-- 角色档案详情层（全屏遮罩 + 居中大弹层；手机端整屏上下排布） -->
    <Teleport to="body">
      <Transition name="cd">
        <CharacterDetail
          v-if="detailChar"
          :character="detailChar"
          :no="detailNo"
          :spine="detailSpine"
          @close="closeDetail"
        />
      </Transition>
    </Teleport>

    <!-- 七国档案层：桌面端右侧抽屉 / 移动端全屏底部面板；栈与 hash 由 useArchiveLayer 管 -->
    <ArchivePanel
      v-if="supportsArchive && archiveEntity"
      :entity="archiveEntity"
      :trail="archiveTrail"
      :suspended="Boolean(archiveChar) || Boolean(lightbox)"
      :accent="country.accent"
      :accent2="country.accent2"
      @close="closeArchive"
      @back="backToEntityIndex"
      @entity="openEntity"
      @character="openCharacter"
      @gallery="onPanelGallery"
    />

    <!-- 档案层里叠开的角色档案：复用 CharacterDetail，关闭（或浏览器返回）后退回实体面板 -->
    <!-- 必须 Teleport 到 body：档案抽屉（z-index 150）与灯箱都挂在 body，角色弹层若留在 .region
         （z-index: 1 的层叠上下文）里会被抽屉整个压住。提到 body 后 z-index 200 才真正生效。 -->
    <Teleport to="body">
      <Transition name="cd">
        <CharacterDetail
          v-if="supportsArchive && archiveChar"
          :character="archiveChar.character"
          :no="archiveCharNo"
          :spine="archiveCharSpine"
          @close="closeCharacter"
        />
      </Transition>
    </Teleport>

    <!-- 实景图集灯箱（点卡片封面、查看实景、详情层缩略图都会打开） -->
    <ArchiveLightbox
      v-if="lightbox"
      :items="lightbox.items"
      :start="lightbox.index"
      :title="lightbox.title"
      :accent="country.accent"
      :accent2="country.accent2"
      @close="closeLightbox"
    />
  </article>

  <div v-else class="missing">
    <p>没有这个国家。</p>
    <RouterLink to="/world">回到世界巡礼</RouterLink>
  </div>
</template>

<style scoped>
.region {
  position: relative;
  z-index: 1;
  max-width: 960px;
  margin: 0 auto;
}

/* 滚动显现 */
.reveal {
  opacity: 0;
}
.reveal.is-in {
  animation: reveal-up 0.72s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: var(--reveal-delay, 0ms);
}
@keyframes reveal-up {
  from {
    opacity: 0;
    translate: 0 24px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .reveal,
  .reveal.is-in {
    opacity: 1;
    animation: none;
  }
}

.head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  flex-wrap: wrap;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--line);
}
.head::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 96px;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--accent-2), var(--accent));
  box-shadow: 0 0 14px -2px color-mix(in srgb, var(--accent-2) 60%, transparent);
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  color: var(--accent);
}
.eyebrow-crest {
  flex: none;
  width: 23px;
  height: 23px;
  background: currentColor;
  -webkit-mask: var(--crest) center / contain no-repeat;
  mask: var(--crest) center / contain no-repeat;
  filter: drop-shadow(0 0 7px color-mix(in srgb, var(--accent) 70%, transparent));
}
.eyebrow-cn {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24em;
  line-height: 1;
}
.sep {
  width: 4px;
  height: 4px;
  transform: rotate(45deg);
  background: currentColor;
  opacity: 0.65;
}
.eyebrow-latin {
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.24em;
  line-height: 1;
  opacity: 0.85;
}

.title-row {
  display: flex;
  align-items: flex-end;
  gap: 18px;
  flex-wrap: wrap;
}
h1 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(54px, 7.4vw, 96px);
  line-height: 1;
  letter-spacing: 0.04em;
  color: transparent;
  /* 旧版 WebView 不支持 color-mix：后一条含 color-mix 的声明会被整条丢弃，这里保留一条等价的纯色渐变兜底 */
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 8%, rgba(255, 255, 255, 0.5) 56%, rgba(255, 255, 255, 0) 100%),
    linear-gradient(180deg, #ffffff 8%, var(--accent) 100%);
  background: linear-gradient(180deg, #ffffff 8%, color-mix(in srgb, var(--accent) 46%, #ffffff) 56%, var(--accent) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  transform: skewX(-5deg);
  filter: drop-shadow(0 3px 0 rgba(0, 0, 0, 0.55)) drop-shadow(0 0 26px color-mix(in srgb, var(--accent) 42%, transparent));
}
.en {
  padding-bottom: 10px;
  font-family: var(--font-latin);
  font-size: 12px;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--ink-dim);
}

.god {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 8px 18px 8px 10px;
  border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
  border-radius: 14px;
  background:
    radial-gradient(120% 140% at 0% 50%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 70%),
    color-mix(in srgb, var(--accent) 5%, rgba(12, 20, 24, 0.6));
  box-shadow:
    0 10px 26px -18px color-mix(in srgb, var(--accent) 70%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.god-badge {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
  border-radius: 50%;
  background:
    radial-gradient(closest-side, color-mix(in srgb, var(--accent) 30%, transparent), transparent 78%),
    rgba(8, 14, 18, 0.6);
  box-shadow:
    0 0 20px -6px color-mix(in srgb, var(--accent) 80%, transparent),
    inset 0 0 0 3px rgba(255, 255, 255, 0.03);
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  color: color-mix(in srgb, var(--accent) 55%, #ffffff);
  text-shadow: 0 0 12px color-mix(in srgb, var(--accent) 75%, transparent);
}
.god-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.god-label {
  font-family: var(--font-latin);
  font-size: 9.5px;
  letter-spacing: 0.24em;
  color: var(--accent-2);
}
.god-name {
  font-family: var(--font-serif);
  font-size: 25px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--ink);
  line-height: 1;
}

.banner {
  position: relative;
  z-index: 1;
  margin-top: 28px;
  height: clamp(300px, 40vw, 460px);
  display: grid;
  place-items: center;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
  border-radius: 16px;
  background:
    radial-gradient(120% 100% at 50% 30%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 62%),
    linear-gradient(180deg, #0e141b 0%, #0a0e13 100%);
}

.banner-note {
  position: absolute;
  right: 20px;
  bottom: 16px;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--ink-faint);
}

.lead {
  margin: 26px 0 0;
  padding-left: 18px;
  max-width: 760px;
  border-left: 2px solid color-mix(in srgb, var(--accent) 50%, transparent);
  font-size: 14px;
  line-height: 1.95;
  letter-spacing: 0.04em;
  color: var(--ink-dim);
}

.chapter {
  position: relative;
  z-index: 1;
  margin-top: 40px;
}
.chapter-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
}
.chapter-no {
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--accent);
}
.chapter-head h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--ink);
}
.chapter-sub {
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--ink-faint);
}

.landmark-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.landmark {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px;
  overflow: hidden;
  border: 1px solid var(--line-2);
  border-radius: 16px;
  background:
    radial-gradient(110% 80% at 50% 0%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 68%),
    linear-gradient(180deg, #101a20 0%, #0b1116 100%);
  transition: border-color 0.2s, transform 0.2s;
}
.landmark::before {
  content: '';
  position: absolute;
  top: 0;
  left: 18%;
  right: 18%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--accent) 55%, transparent),
    transparent
  );
}
.landmark:hover {
  border-color: color-mix(in srgb, var(--accent-2) 52%, transparent);
  transform: translateY(-3px);
  box-shadow: 0 14px 28px -22px color-mix(in srgb, var(--accent-2) 65%, transparent);
}
.landmark-art {
  position: relative;
  display: grid;
  place-items: center;
  height: 108px;
  border-radius: 10px;
  background: radial-gradient(
    80% 100% at 50% 45%,
    color-mix(in srgb, var(--accent) 11%, transparent),
    transparent 72%
  );
}
.landmark-art::after {
  content: '';
  position: absolute;
  inset: 16px 18%;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent-2) 12%, transparent), transparent 74%);
  filter: blur(8px);
  pointer-events: none;
}
.landmark-art > svg {
  position: relative;
  z-index: 1;
  transition: scale 0.35s ease;
}
.landmark:hover .landmark-art > svg {
  scale: 1.05;
}
.landmark-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.landmark-top {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.landmark-top h3 {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ink);
}
.landmark-top h3::before {
  content: '';
  flex: none;
  width: 5px;
  height: 5px;
  rotate: 45deg;
  background: var(--accent-2);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent-2) 70%, transparent);
}
.landmark-en {
  font-family: var(--font-latin);
  font-size: 9px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--accent-2) 34%, var(--ink-faint));
}
.landmark-desc {
  margin: 0;
  flex: 1;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--ink-dim);
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
}
.tags li {
  padding: 2px 9px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 32%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent-2) 7%, transparent);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--accent-2) 62%, var(--ink));
}

.culture-list {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line-2);
  border-radius: 16px;
  background: linear-gradient(180deg, #101a20 0%, #0b1116 100%);
}
.culture-item {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 20px;
  padding: 20px 22px;
  transition: background 0.2s;
}
.culture-item + .culture-item {
  border-top: 1px solid var(--line);
}
.culture-item:hover {
  background: color-mix(in srgb, var(--accent) 4%, transparent);
}
.culture-no {
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--accent-2);
}
.culture-body {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.culture-title {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}
.culture-title h3 {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--ink);
}
.culture-en {
  font-family: var(--font-latin);
  font-size: 8.5px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ink-faint);
}
.culture-body p {
  margin: 0;
  max-width: 620px;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--ink-dim);
}
.culture-mark {
  flex: none;
  min-width: 68px;
  padding: 8px 10px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 34%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent-2) 7%, transparent);
  font-family: var(--font-serif);
  font-size: 15px;
  letter-spacing: 0.14em;
  text-align: center;
  color: color-mix(in srgb, var(--accent-2) 72%, var(--ink));
}

.cast {
  position: relative;
  z-index: 1;
  margin-top: 44px;
}
.cast-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
}
.cast-head h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--ink);
}
.cast-sub {
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--ink-faint);
}

.cast-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));
  gap: 14px;
}
.cast-grid.cards {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
.cast-filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: -2px 0 16px;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 12px;
  border: 1px solid color-mix(in srgb, var(--chip) 32%, var(--line-2));
  border-radius: 999px;
  background: color-mix(in srgb, var(--chip) 7%, rgba(8, 12, 16, 0.55));
  font-family: var(--font-serif);
  font-size: 12.5px;
  letter-spacing: 0.08em;
  line-height: 1;
  color: var(--ink-dim);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}
.chip:hover {
  border-color: color-mix(in srgb, var(--chip) 58%, transparent);
  color: var(--ink);
}
.chip:focus-visible {
  outline: 2px solid var(--chip);
  outline-offset: 2px;
}
.chip.is-on {
  border-color: color-mix(in srgb, var(--chip) 82%, #ffffff);
  background: linear-gradient(180deg, color-mix(in srgb, var(--chip) 88%, #ffffff), var(--chip));
  box-shadow: 0 0 18px -6px color-mix(in srgb, var(--chip) 78%, transparent);
  font-weight: 600;
  color: #0a1016;
}
.chip-n {
  font-family: var(--font-latin);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  opacity: 0.72;
}
.filter-note {
  margin-left: 4px;
  font-size: 10.5px;
  letter-spacing: 0.14em;
  color: var(--ink-faint);
}
/* 角色列表折叠：默认只展示核心角色，其余点此展开 */
.cast-more {
  display: flex;
  justify-content: center;
  margin-top: 22px;
}
.cast-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 22px;
  border: 1px solid color-mix(in srgb, var(--accent) 34%, var(--line-2));
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 8%, rgba(8, 12, 16, 0.62));
  font-family: var(--font-serif);
  font-size: 14px;
  letter-spacing: 0.14em;
  line-height: 1;
  color: var(--ink);
  cursor: pointer;
  transition:
    border-color 0.25s ease,
    background 0.25s ease,
    box-shadow 0.25s ease;
}
.cast-more-btn > span {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  white-space: nowrap;
}
.cast-more-btn em {
  font-style: normal;
  font-family: var(--font-latin);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
}
.cast-more-btn svg {
  flex: none;
  width: 16px;
  height: 16px;
  color: color-mix(in srgb, var(--accent) 62%, #ffffff);
  transition: transform 0.25s ease;
}
.cast-more-btn[aria-expanded='true'] svg {
  transform: rotate(180deg);
}
.cast-more-btn:hover {
  border-color: color-mix(in srgb, var(--accent) 64%, transparent);
  background: color-mix(in srgb, var(--accent) 14%, rgba(8, 12, 16, 0.62));
  box-shadow: 0 0 22px -8px color-mix(in srgb, var(--accent) 72%, transparent);
}
.cast-more-btn:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--accent) 78%, #ffffff);
  outline-offset: 3px;
}

.featured-card {
  position: relative;
  min-height: 430px;
  margin-bottom: 18px;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid color-mix(in srgb, var(--c-accent) 40%, transparent);
  border-radius: 20px;
  background:
    radial-gradient(70% 120% at 28% 42%, color-mix(in srgb, var(--c-accent) 26%, transparent), transparent 66%),
    linear-gradient(180deg, #0e1c20 0%, #070b10 100%);
  box-shadow:
    0 0 46px -20px color-mix(in srgb, var(--c-accent) 58%, transparent),
    0 24px 48px -32px rgba(0, 0, 0, 0.95),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.featured-card:hover {
  border-color: color-mix(in srgb, var(--c-accent) 68%, transparent);
  box-shadow:
    0 0 64px -18px color-mix(in srgb, var(--c-accent) 64%, transparent),
    0 34px 60px -34px rgba(0, 0, 0, 0.96),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.featured-card::before {
  content: '';
  position: absolute;
  z-index: 6;
  top: 0;
  left: 12%;
  right: 12%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--c-accent) 75%, transparent),
    transparent
  );
}
.featured-card .slot-no {
  z-index: 6;
  top: 20px;
  left: 22px;
  color: color-mix(in srgb, var(--c-accent) 55%, var(--ink-dim));
}
.featured-glyph {
  position: absolute;
  z-index: 0;
  top: 50%;
  right: 12%;
  translate: 0 -50%;
  font-family: var(--font-serif);
  font-size: clamp(260px, 34vw, 380px);
  font-weight: 700;
  line-height: 1;
  color: color-mix(in srgb, var(--c-accent) 9%, transparent);
  -webkit-text-stroke: 1.5px color-mix(in srgb, var(--c-accent) 24%, transparent);
  pointer-events: none;
  user-select: none;
}
/* 展示舞台：静态七神立绘与 Spine 动态立绘共用左侧同一块区域，切换时尺寸与对齐都不变 */
.featured-stage {
  position: absolute;
  z-index: 1;
  top: 0;
  left: -1%;
  width: 64%;
  height: 100%;
  overflow: hidden;
}
/* 舞台右缘渐隐：静态七神立绘的亮色背景在文字栏前淡出，动态与静态都自然接入右侧压暗 */
.featured-stage::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  background: linear-gradient(
    90deg,
    transparent 0%,
    transparent 46%,
    rgba(7, 11, 16, 0.38) 66%,
    rgba(7, 11, 16, 0.88) 88%,
    #070b10 100%
  );
  pointer-events: none;
}
.featured-still {
  z-index: 0;
}
.featured-still .featured-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--still-pos, 50% 50%);
  scale: 1.02;
  translate: 0 0;
  transition: scale 0.55s ease;
  animation: featured-float 9s ease-in-out infinite;
  will-change: translate;
}
.featured-card:hover .featured-still .featured-img {
  scale: 1.06;
}
.featured-live {
  z-index: 1;
}
.featured-spine {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: scale 0.6s ease;
  will-change: scale;
}
.featured-card:hover .featured-spine {
  scale: 1.035;
}
.featured-bloom {
  z-index: 2;
}
@keyframes featured-float {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -8px;
  }
}
.featured-shade {
  position: absolute;
  inset: 0;
  z-index: 2;
  background:
    linear-gradient(
      90deg,
      transparent 0%,
      transparent 38%,
      rgba(5, 9, 13, 0.44) 50%,
      rgba(5, 9, 13, 0.86) 63%,
      rgba(4, 7, 11, 0.97) 100%
    ),
    linear-gradient(180deg, rgba(4, 8, 12, 0.46) 0%, transparent 22%, transparent 68%, rgba(4, 8, 12, 0.92) 100%);
  pointer-events: none;
}
.featured-edge {
  position: absolute;
  z-index: 4;
  top: 50%;
  right: 20px;
  translate: 0 -50%;
  writing-mode: vertical-rl;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.56em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--c-accent) 52%, transparent);
  pointer-events: none;
  user-select: none;
}
.featured-info {
  position: absolute;
  z-index: 4;
  top: 50%;
  right: 62px;
  width: min(44%, 400px);
  translate: 0 -50%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
  padding-left: 26px;
}
.featured-info::before {
  content: '';
  position: absolute;
  left: 0;
  top: 4px;
  bottom: 4px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(
    180deg,
    transparent,
    var(--c-accent) 22%,
    color-mix(in srgb, var(--c-accent) 70%, transparent) 78%,
    transparent
  );
  box-shadow: 0 0 14px color-mix(in srgb, var(--c-accent) 70%, transparent);
}
.featured-kicker {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-family: var(--font-latin);
  font-size: 9.5px;
  letter-spacing: 0.28em;
  color: color-mix(in srgb, var(--c-accent) 82%, var(--ink-dim));
}
.featured-star {
  width: 5px;
  height: 5px;
  rotate: 45deg;
  background: var(--c-accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--c-accent) 85%, transparent);
}
.featured-name {
  display: flex;
  align-items: baseline;
  gap: 14px;
  flex-wrap: wrap;
}
.featured-name h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(48px, 6vw, 68px);
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 38%, rgba(255, 255, 255, 0.45) 100%),
    linear-gradient(180deg, #ffffff 38%, var(--c-accent) 100%);
  background: linear-gradient(180deg, #ffffff 38%, color-mix(in srgb, var(--c-accent) 55%, #ffffff) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 18px color-mix(in srgb, var(--c-accent) 52%, transparent))
    drop-shadow(0 3px 10px rgba(0, 0, 0, 0.55));
}
.featured-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.24em;
  color: color-mix(in srgb, var(--c-accent) 82%, var(--ink));
  text-shadow: 0 0 16px color-mix(in srgb, var(--c-accent) 50%, transparent);
}
.featured-title::before {
  content: '';
  width: 26px;
  height: 1px;
  background: linear-gradient(90deg, var(--c-accent), transparent);
}
.featured-desc {
  margin: 2px 0 0;
  max-width: 380px;
  font-size: 13px;
  line-height: 2;
  letter-spacing: 0.03em;
  color: color-mix(in srgb, var(--ink) 90%, transparent);
  text-shadow:
    0 1px 2px rgba(0, 0, 0, 0.9),
    0 2px 14px rgba(0, 0, 0, 0.85);
}
.featured-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}
.meta-pill {
  padding: 4px 14px;
  border: 1px solid color-mix(in srgb, var(--c-accent) 48%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--c-accent) 14%, rgba(6, 10, 14, 0.5));
  box-shadow: 0 0 16px -6px color-mix(in srgb, var(--c-accent) 70%, transparent);
  font-size: 11px;
  letter-spacing: 0.12em;
  color: color-mix(in srgb, var(--c-accent) 55%, #ffffff);
}
.meta-pill--live {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border-color: color-mix(in srgb, var(--accent-2) 52%, transparent);
  background: color-mix(in srgb, var(--accent-2) 13%, rgba(6, 10, 14, 0.55));
  color: color-mix(in srgb, var(--accent-2) 70%, #ffffff);
}
/* 两种立绘的标签叠在同一格里交叉淡入淡出：胶囊宽度始终按较长的一行算，切换不挤动布局 */
.live-label {
  display: inline-grid;
}
.live-label > span {
  grid-area: 1 / 1;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.45s ease;
}
.live-label > .is-on {
  opacity: 1;
}
.meta-pill--live.is-still .live-dot {
  background: transparent;
  box-shadow: inset 0 0 0 1.5px var(--accent-2);
  animation: none;
  opacity: 0.85;
}
.live-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-2);
  box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent-2) 70%, transparent);
  animation: live-pulse 2.2s ease-out infinite;
}
@keyframes live-pulse {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent-2) 76%, transparent);
  }
  70%,
  100% {
    box-shadow: 0 0 0 7px color-mix(in srgb, var(--accent-2) 0%, transparent);
  }
}
.featured-corner {
  position: absolute;
  z-index: 5;
  width: 18px;
  height: 18px;
  border: 0 solid color-mix(in srgb, var(--c-accent) 70%, transparent);
  pointer-events: none;
}
.featured-corner.tr {
  top: 13px;
  right: 13px;
  border-top-width: 1px;
  border-right-width: 1px;
}
.featured-corner.bl {
  bottom: 13px;
  left: 13px;
  border-bottom-width: 1px;
  border-left-width: 1px;
}

.cast-card {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  container-type: inline-size;
  isolation: isolate;
  border: 1px solid color-mix(in srgb, var(--c-accent) 28%, var(--line-2));
  border-radius: 16px;
  background:
    linear-gradient(152deg, rgba(255, 255, 255, 0.08) 0%, transparent 32%),
    radial-gradient(120% 80% at 50% 28%, color-mix(in srgb, var(--c-accent) 30%, transparent), transparent 68%),
    radial-gradient(90% 62% at 50% 102%, color-mix(in srgb, var(--c-accent) 16%, transparent), transparent 70%),
    linear-gradient(180deg, color-mix(in srgb, var(--c-accent) 12%, #0f1a22) 0%, #070b10 82%);
  box-shadow: 0 16px 30px -22px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
}
.cast-card:nth-child(3n + 1) {
  --float-dur: 6.2s;
  --float-delay: -1.6s;
}
.cast-card:nth-child(3n + 2) {
  --float-dur: 7.1s;
  --float-delay: -3.4s;
}
.cast-card:nth-child(3n) {
  --float-dur: 5.8s;
  --float-delay: -0.7s;
}
.cast-card:hover {
  border-color: color-mix(in srgb, var(--c-accent) 72%, transparent);
  transform: translateY(-5px);
  box-shadow:
    0 0 32px -12px color-mix(in srgb, var(--c-accent) 62%, transparent),
    0 30px 46px -26px rgba(0, 0, 0, 0.95),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
.cast-card::after {
  content: '';
  position: absolute;
  z-index: 2;
  inset: auto 0 0 0;
  height: 58%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(4, 7, 11, 0.5) 44%,
    rgba(4, 7, 11, 0.94) 100%
  );
  pointer-events: none;
}
.cast-card::before {
  content: '';
  position: absolute;
  z-index: 0;
  inset: 16% 12% 24%;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--c-accent) 34%, transparent), transparent 72%);
  animation: cast-glow var(--float-dur, 6.6s) ease-in-out infinite;
  animation-delay: var(--float-delay, 0s);
  pointer-events: none;
  will-change: opacity, scale;
}
.cast-glyph {
  position: absolute;
  z-index: 0;
  top: 33%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-serif);
  font-size: 56cqw;
  font-weight: 700;
  line-height: 1;
  color: color-mix(in srgb, var(--c-accent) 13%, transparent);
  -webkit-text-stroke: 0.8px color-mix(in srgb, var(--c-accent) 20%, transparent);
  pointer-events: none;
  user-select: none;
}
.cast-art {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 52% 50%;
  scale: 1.05;
  translate: 0 0;
  rotate: -0.5deg;
  transform-origin: 50% 68%;
  transition: scale 0.45s ease;
  animation: cast-float var(--float-dur, 6.6s) ease-in-out infinite;
  animation-delay: var(--float-delay, 0s);
  pointer-events: none;
  will-change: translate, rotate;
}
.cast-card:hover .cast-art {
  scale: 1.12;
}
.cast-floor {
  position: absolute;
  z-index: 2;
  left: 50%;
  bottom: 13%;
  width: 54%;
  height: 14px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.22) 56%, transparent 78%);
  filter: blur(2.5px);
  animation: cast-floor var(--float-dur, 6.6s) ease-in-out infinite;
  animation-delay: var(--float-delay, 0s);
  pointer-events: none;
  will-change: scale, opacity;
}
@keyframes cast-float {
  0%,
  100% {
    translate: 0 0;
    rotate: -0.5deg;
  }
  50% {
    translate: 0 -8px;
    rotate: 0.5deg;
  }
}
@keyframes cast-floor {
  0%,
  100% {
    scale: 1 1;
    opacity: 0.85;
  }
  50% {
    scale: 0.78 0.62;
    opacity: 0.4;
  }
}
@keyframes cast-glow {
  0%,
  100% {
    opacity: 0.5;
    scale: 1 0.92;
  }
  50% {
    opacity: 1;
    scale: 1.06 1;
  }
}
.cast-card .slot-no {
  z-index: 3;
}
.cast-elem {
  position: absolute;
  z-index: 3;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 1px solid color-mix(in srgb, var(--c-accent) 46%, transparent);
  border-radius: 50%;
  background: color-mix(in srgb, var(--c-accent) 16%, rgba(6, 10, 14, 0.55));
  box-shadow: 0 0 16px -4px color-mix(in srgb, var(--c-accent) 75%, transparent);
  font-family: var(--font-serif);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  color: color-mix(in srgb, var(--c-accent) 68%, #ffffff);
}
.cast-info {
  position: absolute;
  z-index: 3;
  left: 16px;
  right: 16px;
  bottom: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.85);
}
.cast-info h3 {
  text-shadow: none;
}
.cast-title-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.cast-info h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(20px, 13.2cqw, 30px);
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.1;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 42%, rgba(255, 255, 255, 0.55) 100%),
    linear-gradient(180deg, #ffffff 42%, var(--c-accent) 100%);
  background: linear-gradient(180deg, #ffffff 42%, color-mix(in srgb, var(--c-accent) 42%, #ffffff) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.95)) drop-shadow(0 2px 10px rgba(0, 0, 0, 0.9));
  transition: filter 0.25s ease;
}
.cast-card:hover .cast-info h3 {
  filter: drop-shadow(0 0 14px color-mix(in srgb, var(--c-accent) 72%, transparent))
    drop-shadow(0 2px 8px rgba(0, 0, 0, 0.7));
}
.char-en {
  font-family: var(--font-latin);
  font-size: 9.5px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--ink-dim);
}
.cast-info .char-en {
  font-size: 9px;
  letter-spacing: 0.24em;
}
.cast-role {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: color-mix(in srgb, var(--ink) 84%, transparent);
}
.cast-dot {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 6px color-mix(in srgb, var(--c-accent) 70%, transparent);
}
.slot {
  position: relative;
  aspect-ratio: 3 / 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid var(--line-2);
  border-radius: 12px;
  background: linear-gradient(180deg, #0f151c 0%, #0b0f15 100%);
  transition: border-color 0.2s, transform 0.2s, background 0.2s;
}
.slot::before {
  content: '';
  position: absolute;
  top: 0;
  left: 18%;
  right: 18%;
  height: 1px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 60%, transparent), transparent);
}
.slot:hover {
  border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  transform: translateY(-3px);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--accent) 7%, #0f151c) 0%,
    #0b0f15 100%
  );
}
.slot-no {
  position: absolute;
  top: 10px;
  left: 12px;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--ink-faint);
}
.slot-mark {
  position: relative;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--accent) 38%, transparent);
}
.slot-mark::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  transform: translate(-50%, -50%) rotate(45deg);
  background: color-mix(in srgb, var(--accent) 70%, transparent);
}
.slot-label {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--ink-faint);
}

.missing {
  font-size: 14px;
  color: var(--ink-dim);
}
.missing a {
  color: var(--ink);
}

/* ── 版式与信息层级（七国通用，以蒙德为基准） ── */
.region.is-rich {
  --ink-faint: #7f8c99;
  --ink-faint-r: 127;
  --ink-faint-g: 140;
  --ink-faint-b: 153;
}
.god-label {
  font-size: 10px;
}
.lead {
  font-size: 15px;
  line-height: 1.9;
}
.chapter-sub,
.cast-sub {
  font-size: 11px;
  letter-spacing: 0.16em;
}

/* 风物地标：六张等大并列 */
.landmark-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.landmark-art {
  height: 128px;
}
.landmark-desc {
  font-size: 13.5px;
  line-height: 1.85;
}
.landmark-en,
.culture-en {
  font-size: 10px;
  letter-spacing: 0.14em;
}
.landmark-no {
  position: absolute;
  z-index: 2;
  top: 18px;
  right: 18px;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: color-mix(in srgb, var(--accent-2) 42%, var(--ink-faint));
}
.tags {
  gap: 0 8px;
  margin-top: 4px;
}
.tags li {
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: color-mix(in srgb, var(--accent-2) 52%, var(--ink-dim));
}
.tags li + li::before {
  content: '·';
  margin-right: 8px;
  color: color-mix(in srgb, var(--accent-2) 38%, var(--ink-faint));
}

/* 人文志：三栏志书，关键词作底纹 */
.culture-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  overflow: visible;
  border: 0;
  border-radius: 0;
  background: none;
}
.culture-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  min-height: 214px;
  padding: 22px;
  overflow: hidden;
  border: 1px solid var(--line-2);
  border-radius: 16px;
  background:
    radial-gradient(110% 80% at 100% 100%, color-mix(in srgb, var(--accent-2) 9%, transparent), transparent 64%),
    linear-gradient(180deg, #101a20 0%, #0b1116 100%);
  transition: border-color 0.2s;
}
.culture-item:hover {
  border-color: color-mix(in srgb, var(--accent-2) 36%, var(--line-2));
}
.culture-no {
  position: relative;
  z-index: 1;
  font-size: 11px;
}
.culture-body {
  position: relative;
  z-index: 1;
  gap: 9px;
  padding-bottom: 32px;
}
.culture-title h3 {
  font-size: 17px;
}
.culture-body p {
  max-width: none;
  font-size: 13.5px;
  line-height: 1.85;
}
.culture-mark {
  position: absolute;
  z-index: 1;
  right: 22px;
  bottom: 21px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  margin: 0 -0.26em 0 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
  font-family: var(--font-serif);
  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0.26em;
  line-height: 1;
  color: color-mix(in srgb, var(--accent-2) 82%, var(--ink));
  -webkit-text-stroke: 0;
  text-shadow: none;
  pointer-events: none;
  user-select: none;
  transition: color 0.25s ease;
}
.culture-mark::before {
  content: '';
  flex: none;
  width: 18px;
  height: 1px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent-2) 74%, transparent));
  transition: width 0.28s ease;
}
.culture-item:hover .culture-mark {
  color: color-mix(in srgb, var(--accent-2) 44%, #ffffff);
}
.culture-item:hover .culture-mark::before {
  width: 28px;
}

/* 角色区：收敛小卡、放大立绘动势 */
.cast-glyph,
.cast-elem {
  display: none;
}
.featured-desc {
  font-size: 14px;
  line-height: 1.9;
}
.meta-pill {
  font-size: 12px;
}
.cast-card {
  transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
}
.cast-art {
  filter: saturate(0.82) brightness(0.86);
  transition: scale 0.45s ease, filter 0.45s ease;
  animation-name: mond-cast-float;
}
.cast-card:hover .cast-art {
  scale: 1.16;
  filter: saturate(1) brightness(1);
}
.cast-card::after {
  height: 64%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(4, 7, 11, 0.56) 42%,
    rgba(4, 7, 11, 0.96) 100%
  );
}
.cast-card::before {
  animation-name: mond-cast-glow;
}
.cast-floor {
  animation-name: mond-cast-floor;
}
.cast-role {
  font-size: 12px;
}
.featured-img {
  animation-name: mond-featured-float;
  animation-duration: 8.5s;
}
.featured-card:hover .featured-still .featured-img {
  scale: 1.08;
}
@keyframes mond-featured-float {
  0%,
  100% {
    translate: 0 6px;
    rotate: -0.9deg;
  }
  50% {
    translate: 0 -18px;
    rotate: 0.9deg;
  }
}
@keyframes mond-cast-float {
  0%,
  100% {
    translate: 2px 6px;
    rotate: -1.8deg;
  }
  50% {
    translate: -2px -20px;
    rotate: 1.8deg;
  }
}
@keyframes mond-cast-glow {
  0%,
  100% {
    opacity: 0.42;
    scale: 0.94 0.88;
  }
  50% {
    opacity: 1;
    scale: 1.1 1.04;
  }
}
@keyframes mond-cast-floor {
  0%,
  100% {
    scale: 1 1;
    opacity: 0.85;
  }
  50% {
    scale: 0.6 0.48;
    opacity: 0.28;
  }
}

/* ═══ 字体分区：页头 / 导语 / 风物 / 人文 / 角色 各有自己的颜色与版式 ═══ */

/* 1) 页头：国名保持主标题；英文缩写做成右侧小方牌 */
.en {
  margin-bottom: 10px;
  padding: 4px 10px 3px;
  border: 1px solid color-mix(in srgb, var(--accent) 38%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent) 8%, rgba(6, 10, 14, 0.4));
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-indent: 0.3em;
  line-height: 1.2;
  color: color-mix(in srgb, var(--accent) 55%, #ffffff);
}
.god-name {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.48) 100%),
    linear-gradient(180deg, #ffffff 30%, var(--accent-2) 100%);
  background: linear-gradient(180deg, #ffffff 30%, color-mix(in srgb, var(--accent-2) 52%, #ffffff) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5));
  text-shadow: none;
}

/* 2) 导语：编辑手记口吻——国名双字金色下沉 + 细金线，正文提亮 */
.lead {
  margin-top: 28px;
  padding: 2px 0 2px 22px;
  max-width: 800px;
  border-left: 1px solid transparent;
  border-image: linear-gradient(180deg, var(--accent-2) 0%, color-mix(in srgb, var(--accent) 60%, transparent) 52%, transparent 100%) 1;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.95;
  letter-spacing: 0.05em;
  color: color-mix(in srgb, var(--ink) 88%, transparent);
}
.lead-drop {
  float: left;
  display: inline-block;
  margin: 5px 17px 0 0;
  font-family: var(--font-serif);
  font-size: 2.8em;
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.04em;
  white-space: nowrap;
  background: linear-gradient(180deg, #fffaf0 0%, #ffe9bd 22%, var(--accent-2) 74%, var(--accent-2) 100%);
  background: linear-gradient(
    180deg,
    #fffaf0 0%,
    #ffe9bd 22%,
    var(--accent-2) 74%,
    color-mix(in srgb, var(--accent-2) 86%, #ffffff) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 18px color-mix(in srgb, var(--accent-2) 42%, transparent))
    drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45));
}

/* 3) 章节刊头：大号编号 + 细线收尾的小标签，风物 / 人文 / 角色各配一套色 */
.chapter-head,
.cast-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
}
.chapter-no {
  flex: none;
  font-family: var(--font-latin);
  font-size: 32px;
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: 0;
  color: transparent;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 14%, rgba(255, 255, 255, 0.22) 58%, rgba(255, 255, 255, 0) 100%),
    linear-gradient(180deg, #ffffff 14%, var(--accent-2) 100%);
  background: linear-gradient(180deg, #ffffff 14%, color-mix(in srgb, var(--accent-2) 78%, #ffffff) 58%, var(--accent-2) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent-2) 35%, transparent));
}
.chapter-head h2,
.cast-head h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 27px;
  font-weight: 400;
  letter-spacing: 0.22em;
  line-height: 1;
}
.chapter-sub,
.cast-sub {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-latin);
  font-size: 10.5px;
  letter-spacing: 0.2em;
  white-space: nowrap;
}
.chapter-sub::before,
.cast-sub::before {
  content: '';
  flex: none;
  width: 34px;
  height: 1px;
  background: linear-gradient(90deg, transparent, currentColor);
  opacity: 0.6;
}

/* 风物地标：暖金刊头，标题走展示体渐变 */
.chapter--landmarks .chapter-head {
  border-bottom-color: color-mix(in srgb, var(--accent-2) 18%, var(--line));
}
.chapter--landmarks .chapter-head h2 {
  background: linear-gradient(180deg, #ffffff 22%, #f3e2bf 68%, var(--accent-2) 116%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.55));
}
.chapter--landmarks .chapter-sub {
  color: color-mix(in srgb, var(--accent-2) 52%, var(--ink-faint));
}

/* 人文志：元素色刊头 + 象牙白标题，暖调如旧志书 */
.chapter--culture .chapter-head {
  border-bottom-color: color-mix(in srgb, var(--accent) 22%, var(--line));
}
.chapter--culture .chapter-no {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 14%, rgba(255, 255, 255, 0.38) 60%, rgba(255, 255, 255, 0) 100%),
    linear-gradient(180deg, #ffffff 14%, var(--accent) 100%);
  background: linear-gradient(180deg, #ffffff 14%, color-mix(in srgb, var(--accent) 62%, #ffffff) 60%, var(--accent) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 0 12px color-mix(in srgb, var(--accent) 35%, transparent));
}
.chapter--culture .chapter-head h2 {
  color: #f6ecd9;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);
}
.chapter--culture .chapter-sub {
  color: color-mix(in srgb, var(--accent) 48%, var(--ink-dim));
}

/* 角色：白到元素色的主标题，字更大、对比最高 */
.cast--chars .cast-head {
  border-bottom-color: color-mix(in srgb, var(--accent) 20%, var(--line));
}
.cast--chars .cast-head h2 {
  font-size: 30px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 34%, rgba(255, 255, 255, 0.56) 100%),
    linear-gradient(180deg, #ffffff 34%, var(--accent) 100%);
  background: linear-gradient(180deg, #ffffff 34%, color-mix(in srgb, var(--accent) 44%, #ffffff) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 12px rgba(0, 0, 0, 0.55));
}
.cast--chars .cast-sub {
  color: color-mix(in srgb, var(--ink) 58%, transparent);
}

/* 4) 风物地标卡：展示体标题 + 右侧英文小牌 + 角标编号 */
.landmark {
  border-radius: 14px;
  background:
    radial-gradient(110% 80% at 50% 0%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 68%),
    linear-gradient(180deg, #121e27 0%, #0a1117 100%);
}
.landmark-no {
  top: 16px;
  right: 16px;
  padding: 2px 6px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 34%, transparent);
  border-radius: 3px;
  background: rgba(7, 11, 16, 0.55);
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--accent-2) 78%, #ffffff);
}
.landmark-top {
  justify-content: space-between;
  align-items: center;
  flex-wrap: nowrap;
  gap: 10px;
  padding-bottom: 9px;
  border-bottom: 1px solid color-mix(in srgb, var(--accent-2) 15%, transparent);
}
.landmark-top h3 {
  flex: none;
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 400;
  letter-spacing: 0.1em;
  line-height: 1.15;
  color: #ffffff;
  text-shadow: 0 0 16px color-mix(in srgb, var(--accent-2) 22%, transparent);
  white-space: nowrap;
}
.landmark-top h3::before {
  width: 4px;
  height: 4px;
  background: var(--accent-2);
  box-shadow: 0 0 8px color-mix(in srgb, var(--accent-2) 70%, transparent);
}
.landmark-en {
  margin-left: auto;
  min-width: 0;
  flex: 0 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: color-mix(in srgb, var(--accent-2) 52%, var(--ink-faint));
}
.landmark-desc {
  color: color-mix(in srgb, var(--ink-dim) 94%, transparent);
  line-height: 1.85;
}
.tags li {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: color-mix(in srgb, var(--accent-2) 56%, var(--ink-dim));
}

/* 5) 人文志卡：暖纸色 + 印章式序号 + 象牙白粗体标题 */
.culture-item {
  border-color: color-mix(in srgb, var(--accent-2) 18%, var(--line-2));
  background:
    radial-gradient(120% 90% at 100% 100%, color-mix(in srgb, var(--accent-2) 10%, transparent), transparent 60%),
    linear-gradient(180deg, #191712 0%, #0d0e10 100%);
}
.culture-item:hover {
  border-color: color-mix(in srgb, var(--accent-2) 46%, transparent);
}
.culture-no {
  position: relative;
  z-index: 1;
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid color-mix(in srgb, var(--accent-2) 48%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--accent-2) 8%, transparent);
  font-family: var(--font-latin);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.04em;
  color: color-mix(in srgb, var(--accent-2) 78%, #ffffff);
}
.culture-title h3 {
  font-family: var(--font-sans);
  font-size: 17.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #f7ecd7;
}
.culture-en {
  font-size: 9.5px;
  font-weight: 600;
  letter-spacing: 0.24em;
  color: color-mix(in srgb, var(--accent-2) 48%, var(--ink-faint));
}
.culture-body p {
  color: color-mix(in srgb, #d9cfbd 86%, transparent);
}

/* 6) 角色卡：名字更白，元素与英文用角色主色点一下 */
.cast-role {
  color: color-mix(in srgb, var(--ink) 80%, transparent);
}
.cast-role span:last-child {
  color: color-mix(in srgb, var(--c-accent) 52%, #ffffff);
}
.cast-info .char-en {
  color: color-mix(in srgb, var(--c-accent) 42%, var(--ink-dim));
}
.featured-desc {
  color: color-mix(in srgb, var(--ink) 90%, transparent);
}

/* 7) 蒙德「风之旅线」联动：地标卡高亮 / 风物志详情面 / 关联跳转闪烁 */
.landmark[role='button'] {
  cursor: pointer;
  transition: border-color 0.2s, transform 0.2s, box-shadow 0.28s;
}
.landmark[role='button']:focus-visible {
  outline: 2px solid var(--accent-2);
  outline-offset: 3px;
}
.landmark.is-linked {
  border-color: color-mix(in srgb, var(--accent-2) 64%, transparent);
  transform: translateY(-3px);
  box-shadow:
    0 18px 34px -24px color-mix(in srgb, var(--accent-2) 78%, transparent),
    0 0 0 1px color-mix(in srgb, var(--accent-2) 24%, transparent),
    0 0 34px -16px color-mix(in srgb, var(--accent) 62%, transparent);
}
.landmark.is-selected {
  border-color: color-mix(in srgb, var(--accent-2) 80%, transparent);
  background:
    radial-gradient(110% 80% at 50% 0%, color-mix(in srgb, var(--accent-2) 14%, transparent), transparent 66%),
    linear-gradient(180deg, #14222b 0%, #0a1117 100%);
  box-shadow:
    0 20px 38px -26px color-mix(in srgb, var(--accent-2) 88%, transparent),
    0 0 0 1px color-mix(in srgb, var(--accent-2) 32%, transparent),
    0 0 40px -18px color-mix(in srgb, var(--accent) 60%, transparent);
}
.landmark.is-selected .landmark-no {
  border-color: color-mix(in srgb, var(--accent-2) 72%, transparent);
  color: #fff3d6;
}

/* 7b) 蒙德档案网络：卡片 16:9 封面（缺图回退 SVG）/ 「查看档案」提示 / 当前查看高亮 */
.landmark.is-archive,
.culture-item.is-archive {
  cursor: pointer;
}
.landmark.is-archive:focus-visible,
.culture-item.is-archive:focus-visible {
  outline: 2px solid var(--accent-2);
  outline-offset: 3px;
}
.landmark.is-archive .landmark-art {
  height: auto;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 10px;
  background:
    radial-gradient(80% 100% at 50% 45%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 72%),
    linear-gradient(160deg, #0f1e27, #0a1319);
  isolation: isolate;
}
.landmark.is-archive .landmark-art::after {
  display: none;
}
.landmark.is-archive .landmark-art > svg {
  max-width: 62%;
  max-height: 78%;
}
.landmark-media {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 10px;
  background: none;
  cursor: zoom-in;
  -webkit-tap-highlight-color: transparent;
}
.landmark-media:focus-visible {
  outline: 2px solid var(--accent-2);
  outline-offset: -3px;
}
.landmark-cover {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  transition: scale 0.55s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.landmark.is-archive:hover .landmark-cover,
.culture-item.is-archive:hover .landmark-cover {
  scale: 1.05;
}
.landmark-shot {
  position: absolute;
  left: 9px;
  bottom: 9px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  background: rgba(7, 12, 16, 0.66);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  font-size: 10px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.06em;
  color: #f4efe2;
  white-space: nowrap;
  transition: background 0.2s, border-color 0.2s;
}
.landmark-shot svg {
  width: 12px;
  height: 12px;
}
.landmark-media:hover .landmark-shot,
.landmark-media:focus-visible .landmark-shot,
.culture-item.is-archive:hover .landmark-shot {
  border-color: color-mix(in srgb, var(--accent-2) 70%, transparent);
  background: rgba(7, 12, 16, 0.86);
}

.archive-cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  align-self: stretch;
  width: 100%;
  margin-top: 3px;
  padding-top: 9px;
  border-top: 1px dashed color-mix(in srgb, var(--accent-2) 24%, transparent);
  font-family: var(--font-sans);
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.14em;
  color: color-mix(in srgb, var(--accent-2) 70%, #ffffff);
  transition: color 0.2s;
}
.archive-cta i {
  font-style: normal;
  font-family: var(--font-latin);
  font-size: 14px;
  line-height: 1;
  transition: translate 0.22s ease;
}
.landmark.is-archive:hover .archive-cta,
.culture-item.is-archive:hover .archive-cta {
  color: #fff3d6;
}
.landmark.is-archive:hover .archive-cta i,
.culture-item.is-archive:hover .archive-cta i {
  translate: 3px -3px;
}

/* 人文志卡带封面：图片通栏贴顶，序号印章压在封面左上 */
.culture-item.is-archive {
  align-items: stretch;
  gap: 0;
  padding: 0;
  overflow: hidden;
}
.culture-cover {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background:
    radial-gradient(80% 100% at 50% 45%, color-mix(in srgb, var(--accent-2) 12%, transparent), transparent 72%),
    linear-gradient(160deg, #191712, #0c0d0f);
  isolation: isolate;
}
.culture-cover > svg {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  max-width: 58%;
  max-height: 76%;
  color: color-mix(in srgb, var(--accent-2) 74%, #ffffff);
}
.culture-item.is-archive .culture-no {
  position: absolute;
  z-index: 3;
  top: 12px;
  left: 12px;
  background: rgba(9, 12, 15, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.culture-item.is-archive .culture-body {
  padding: 16px 20px 46px;
  gap: 8px;
}
.culture-item.is-archive .culture-mark {
  right: 20px;
  bottom: 15px;
}
.culture-item.is-archive .archive-cta {
  margin-top: 5px;
}
.culture-item.is-selected {
  border-color: color-mix(in srgb, var(--accent-2) 74%, transparent);
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--accent-2) 30%, transparent),
    0 22px 40px -28px color-mix(in srgb, var(--accent-2) 80%, transparent);
}

/* 角色卡可点击：点开角色档案详情层 */
.featured-card,
.cast-card {
  cursor: pointer;
}
.featured-card:focus-visible,
.cast-card:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--c-accent) 78%, #ffffff);
  outline-offset: 3px;
}
.meta-pill--open {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-color: color-mix(in srgb, var(--accent-2) 46%, transparent);
  background: color-mix(in srgb, var(--accent-2) 10%, rgba(6, 10, 14, 0.5));
  color: color-mix(in srgb, var(--accent-2) 72%, #ffffff);
  transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
}
.meta-pill--open i {
  font-style: normal;
  font-family: var(--font-latin);
  transition: transform 0.25s ease;
}
.featured-card:hover .meta-pill--open,
.featured-card:focus-visible .meta-pill--open {
  border-color: color-mix(in srgb, var(--accent-2) 72%, transparent);
  background: color-mix(in srgb, var(--accent-2) 18%, rgba(6, 10, 14, 0.5));
  box-shadow: 0 0 18px -6px color-mix(in srgb, var(--accent-2) 80%, transparent);
}
.featured-card:hover .meta-pill--open i {
  transform: translate(2px, -2px);
}
.cast-open {
  position: absolute;
  z-index: 4;
  top: 13px;
  right: 12px;
  padding: 3px 8px;
  border: 1px solid color-mix(in srgb, var(--c-accent) 42%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--c-accent) 14%, rgba(5, 9, 13, 0.62));
  font-size: 9.5px;
  letter-spacing: 0.1em;
  line-height: 1.4;
  color: color-mix(in srgb, var(--c-accent) 58%, #ffffff);
  white-space: nowrap;
  opacity: 0;
  translate: 0 -3px;
  transition: opacity 0.22s ease, translate 0.22s ease;
  pointer-events: none;
}
.cast-card:hover .cast-open,
.cast-card:focus-visible .cast-open {
  opacity: 1;
  translate: 0 0;
}
@media (hover: none) {
  .cast-open {
    opacity: 1;
    translate: 0 0;
  }
}

@media (max-width: 820px) {
  .head {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .en {
    margin-bottom: 6px;
    padding: 3px 9px 2px;
    font-size: 9.5px;
  }
  .lead {
    margin-top: 22px;
    padding-left: 16px;
    font-size: 14px;
  }
  .chapter-head,
  .cast-head {
    gap: 10px;
    margin-bottom: 14px;
    padding-bottom: 10px;
  }
  .chapter-no {
    font-size: 26px;
  }
  .chapter-head h2,
  .cast-head h2 {
    font-size: 22px;
    letter-spacing: 0.18em;
  }
  .cast--chars .cast-head h2 {
    font-size: 24px;
  }
  .chapter-sub,
  .cast-sub {
    font-size: 9.5px;
    letter-spacing: 0.12em;
  }
  .chapter-sub::before,
  .cast-sub::before {
    width: 16px;
  }
  .landmark-top h3 {
    font-size: 17px;
  }
  .en {
    margin-bottom: 6px;
    padding: 3px 9px 2px;
    font-size: 9.5px;
  }
  .lead {
    margin-top: 22px;
    padding-left: 16px;
    font-size: 14px;
  }
  .chapter-head,
  .cast-head {
    gap: 10px;
    margin-bottom: 14px;
    padding-bottom: 10px;
  }
  .chapter-no {
    font-size: 26px;
  }
  .chapter-head h2,
  .cast-head h2 {
    font-size: 22px;
    letter-spacing: 0.18em;
  }
  .cast--chars .cast-head h2 {
    font-size: 24px;
  }
  .chapter-sub,
  .cast-sub {
    font-size: 9.5px;
    letter-spacing: 0.12em;
  }
  .chapter-sub::before,
  .cast-sub::before {
    width: 16px;
  }
  .landmark-top h3 {
    font-size: 17px;
  }
  .god {
    flex-direction: row;
    align-items: baseline;
    gap: 10px;
  }
  h1 {
    font-size: clamp(38px, 11vw, 52px);
  }
  .en {
    padding-bottom: 6px;
  }
  .banner {
    height: clamp(260px, 76vw, 380px);
  }
  .lead {
    font-size: 14px;
  }
  .landmark-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .landmark-art {
    height: 118px;
  }
  .landmark-art > svg {
    max-width: 100%;
  }
  .culture-list {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .culture-item {
    min-height: 0;
    gap: 10px;
    padding: 20px;
  }
  .culture-mark {
    right: 18px;
    bottom: 17px;
    font-size: 14px;
  }
  .lead-drop {
    margin: 3px 11px 0 0;
    font-size: 2.5em;
  }
  .cast-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }
  .cast-grid.cards {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
  }
  .cast-info h3 {
    font-size: clamp(20px, 13.2cqw, 26px);
  }
  .filter-note {
    display: none;
  }
  .featured-card {
    min-height: 0;
    padding: 250px 22px 26px;
  }
  /* 手机端舞台仍是同一块：整张卡片宽 × 268px 高，静态/动态两层都在里面切换 */
  .featured-stage {
    left: 0;
    top: 0;
    width: 100%;
    height: 268px;
  }
  /* 手机端文字在立绘下方，不需要右缘横向渐隐（由 .featured-shade 做纵向压暗） */
  .featured-stage::after {
    display: none;
  }
  .featured-card:hover .featured-still .featured-img {
    scale: 1.06;
  }
  .featured-card:hover .featured-spine {
    scale: 1.02;
  }
  .featured-glyph {
    top: 136px;
    right: 4%;
    translate: 0 -50%;
    font-size: 230px;
  }
  .featured-shade {
    background:
      linear-gradient(180deg, transparent 0px, transparent 192px, rgba(5, 9, 13, 0.86) 258px, #070b10 330px),
      radial-gradient(90% 60% at 50% 22%, color-mix(in srgb, var(--c-accent) 14%, transparent), transparent 70%);
  }
  .featured-info {
    position: relative;
    top: auto;
    right: auto;
    width: auto;
    translate: none;
    padding-left: 20px;
    gap: 7px;
  }
  .featured-title {
    font-size: 18px;
  }
  .featured-name h3 {
    font-size: 50px;
  }
  .featured-desc {
    font-size: 13px;
    line-height: 1.85;
  }
  .featured-edge,
  .featured-corner {
    display: none;
  }
}

@media (max-width: 560px) {
  .landmark-grid {
    grid-template-columns: 1fr;
  }
  .landmark-art {
    height: 128px;
  }
  .landmark-desc {
    font-size: 13px;
  }
  .culture-mark {
    font-size: 13px;
  }
  .cast-more-btn {
    padding: 0 18px;
    font-size: 13px;
  }
  .cast-more-btn em {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .slot,
  .cast-card,
  .landmark {
    transition: none;
  }
  .slot:hover,
  .cast-card:hover,
  .landmark:hover {
    transform: none;
  }
  .cast-art,
  .cast-card::before,
  .cast-floor,
  .featured-img {
    animation: none;
    transition: none;
  }
  .featured-img {
    scale: 1.02;
    translate: 0 0;
  }
  .featured-img,
  .cast-art,
  .cast-card::before,
  .cast-floor {
    animation: none;
  }
  .featured-img {
    rotate: 0deg;
    translate: 0 0;
    scale: 1.02;
  }
  .cast-art {
    rotate: -0.5deg;
    translate: 0 0;
    scale: 1.05;
    filter: none;
  }
}

/* ── 旧版 WebView 兜底（Chromium < 111，不支持 color-mix）─────────────────────
   ZCOOL 庆科黄油体在包内只有 400 字重。旧内核对 600/700 的请求会做“合成粗体”：
   字形轮廓直接外扩却不加字距，标题会糊成互相挤压重叠的字块（移除转场的国名、
   精选卡标题、神名等）。这里退回真实 400 字重，再用极细描边补一点厚度；
   支持 color-mix 的新浏览器不会命中这段。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .god-badge,
  .god-name,
  .featured-glyph,
  .featured-title,
  .featured-name h3,
  .cast-glyph,
  .cast-elem,
  .cast-info h3 {
    font-weight: 400;
  }
  .god-badge,
  .god-name,
  .featured-title,
  .featured-name h3,
  .cast-info h3 {
    -webkit-text-stroke: 0.035em currentColor;
  }
}
</style>
