<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { countries } from '../data/countries.js'
import { useArchonShowcase } from '../composables/useArchonShowcase.js'
import SpineStage from './SpineStage.vue'
import { tones } from '../utils/tones.js'

const props = defineProps({
  /** 角色对象（含 rarity / affiliation / constellation / weapon / birthday / bio 等档案字段） */
  character: { type: Object, required: true },
  /** 在本国角色表里的序号（No.01 起） */
  no: { type: Number, default: 0 },
  /** 神明专属：Spine 动态立绘配置（没有则为 null，走静态抽卡立绘） */
  spine: { type: Object, default: null },
})
const emit = defineEmits(['close'])

const closeBtn = ref(null)
const infoEl = ref(null)

// 七神：静态七神立绘与 Spine 动态立绘按与代表神卡相同的节奏自动交替
const isArchon = computed(() => props.character.role === '神')
const {
  spineReady,
  isSpine: archonSpine,
  isSwapping: archonSwapping,
  onReady: onArchonReady,
  onFail: onArchonFail,
} = useArchonShowcase({ enabled: computed(() => Boolean(props.spine)) })

const region = computed(() => countries.find((c) => c.slug === props.character.region) || null)
const starList = computed(() => Array.from({ length: Number(props.character.rarity) || 0 }, (_, i) => i))
const rarityText = computed(() => ({ 5: '五星', 4: '四星' }[props.character.rarity] || ''))
const elementName = computed(() => `${props.character.element}元素`)

// 打开期间：锁住页面滚动、把焦点移进弹层、Esc 关闭、Tab 不跑出弹层；关闭后把焦点还给触发卡片
let prevFocus = null
let prevOverflow = ''
let prevPadding = ''

function onKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
    return
  }
  if (e.key === 'Tab') {
    // 只有两个可聚焦点：关闭按钮与档案区（内容超长时可用方向键滚动）；Tab 在这两者之间循环
    const list = [closeBtn.value, infoEl.value].filter(Boolean)
    const i = list.indexOf(document.activeElement)
    if (e.shiftKey) {
      if (i <= 0) {
        e.preventDefault()
        list[list.length - 1].focus({ preventScroll: true })
      }
    } else if (i === -1 || i === list.length - 1) {
      e.preventDefault()
      list[0].focus({ preventScroll: true })
    }
  }
}

function lockPage() {
  if (typeof document === 'undefined') return
  const sbw = Math.max(0, window.innerWidth - document.documentElement.clientWidth)
  prevOverflow = document.body.style.overflow
  prevPadding = document.body.style.paddingRight
  document.body.style.overflow = 'hidden'
  if (sbw > 0) document.body.style.paddingRight = `${sbw}px`
}

function unlockPage() {
  if (typeof document === 'undefined') return
  document.body.style.overflow = prevOverflow
  document.body.style.paddingRight = prevPadding
}

onMounted(() => {
  prevFocus = document.activeElement
  lockPage()
  window.addEventListener('keydown', onKeydown)
  nextTick(() => closeBtn.value?.focus({ preventScroll: true }))
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  unlockPage()
  if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus({ preventScroll: true })
})
</script>

<template>
  <div class="cd-layer" @click.self="emit('close')">
    <section
      class="cd-panel"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`cd-name-${character.slug}`"
      :style="tones({ '--c-accent': character.accent })"
    >
      <button
        ref="closeBtn"
        type="button"
        class="cd-close"
        aria-label="关闭角色档案"
        @click="emit('close')"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <!-- 左：放大的立绘（七神：静态七神立绘 ↔ Spine 动态立绘自动交替；其余角色：静态立绘） -->
      <div
        class="cd-visual archon-stage"
        :class="{ 'is-live': spine && spineReady, 'is-spine': archonSpine, 'is-swapping': archonSwapping }"
      >
        <span class="cd-glyph" aria-hidden="true">{{ character.element }}</span>
        <span class="cd-aura" aria-hidden="true"></span>
        <div
          v-if="isArchon"
          class="cd-still archon-still"
          :data-region="character.region"
          data-still="detail"
        >
          <img
            class="cd-art"
            :src="character.art"
            :alt="`${character.name} 立绘`"
            draggable="false"
          />
        </div>
        <img
          v-else
          class="cd-art"
          :src="character.art"
          :alt="`${character.name} 立绘`"
          draggable="false"
        />
        <div v-if="spine" class="cd-live archon-live">
          <SpineStage
            class="cd-spine"
            :src="spine.base"
            :version="spine.version"
            :anim="spine.anim"
            :blink="spine.blink || ''"
            :anchor="spine.anchor || 'center'"
            :pad="0.02"
            :label="`${character.name} 动态立绘（Spine 骨骼动画）`"
            @ready="onArchonReady"
            @fail="onArchonFail"
          />
        </div>
        <span v-if="spine" class="cd-bloom archon-bloom" aria-hidden="true"></span>
        <span class="cd-frame" aria-hidden="true"></span>
        <div class="cd-visual-foot">
          <span class="cd-no">No.{{ String(no).padStart(2, '0') }}</span>
          <span v-if="character.role === '神'" class="cd-archon">七神 · ARCHON</span>
          <span v-else-if="region" class="cd-region">{{ region.en }}</span>
        </div>
      </div>

      <!-- 右：角色档案 -->
      <div ref="infoEl" class="cd-info" tabindex="0" role="group" aria-label="角色档案">
        <div class="cd-info-inner">
          <p class="cd-kicker">
            <span class="cd-kicker-cn">{{ region?.name || '' }} · 角色档案</span>
            <i aria-hidden="true"></i>
            <span class="cd-kicker-en">CHARACTER FILE</span>
          </p>
  
          <h2 :id="`cd-name-${character.slug}`" class="cd-name">{{ character.name }}</h2>
          <p class="cd-en">{{ character.en }}</p>
          <p class="cd-title">
            <span class="cd-title-mark" aria-hidden="true">◆</span>{{ character.title }}
          </p>
  
          <div class="cd-rarity" :aria-label="`稀有度 ${rarityText}`">
            <span class="cd-stars" aria-hidden="true">
              <svg v-for="n in starList" :key="n" viewBox="0 0 24 24" class="cd-star">
                <path d="M12 2.3l2.98 6.26 6.82.87-5.01 4.7 1.28 6.77L12 17.56 5.93 20.9l1.28-6.77L2.2 9.43l6.82-.87z" />
              </svg>
            </span>
            <span class="cd-rarity-txt">{{ rarityText }}</span>
            <span v-if="character.role === '神'" class="cd-tag-archon">尘世执政</span>
          </div>
  
          <p class="cd-bio">{{ character.bio }}</p>
  
          <dl class="cd-meta">
            <div class="cd-cell">
              <dt>元素<em>ELEMENT</em></dt>
              <dd><span class="cd-elem-dot" aria-hidden="true"></span>{{ elementName }}</dd>
            </div>
            <div class="cd-cell">
              <dt>星级<em>RARITY</em></dt>
              <dd>{{ rarityText }}<span class="cd-cell-star" aria-hidden="true">★</span></dd>
            </div>
            <div class="cd-cell">
              <dt>所属<em>AFFILIATION</em></dt>
              <dd>{{ character.affiliation }}</dd>
            </div>
            <div class="cd-cell">
              <dt>命之座<em>CONSTELLATION</em></dt>
              <dd>{{ character.constellation }}</dd>
            </div>
            <div class="cd-cell">
              <dt>武器<em>WEAPON</em></dt>
              <dd>{{ character.weapon }}</dd>
            </div>
            <div class="cd-cell">
              <dt>生日<em>BIRTHDAY</em></dt>
              <dd>{{ character.birthday }}</dd>
            </div>
          </dl>
  
          <p class="cd-foot" aria-hidden="true"><span></span>{{ region?.en }} · TEYVAT</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cd-layer {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: clamp(10px, 2.6vw, 34px);
  background: radial-gradient(120% 100% at 50% 42%, rgba(4, 8, 12, 0.6), rgba(2, 4, 7, 0.86));
  backdrop-filter: blur(11px) saturate(1.08);
  -webkit-backdrop-filter: blur(11px) saturate(1.08);
}

.cd-panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 1fr);
  width: min(1120px, 100%);
  height: min(700px, 90vh);
  height: min(700px, 90dvh);
  overflow: hidden;
  isolation: isolate;
  border: 1px solid color-mix(in srgb, var(--c-accent) 34%, transparent);
  border-radius: 22px;
  background: #090e14;
  box-shadow:
    0 0 70px -26px color-mix(in srgb, var(--c-accent) 60%, transparent),
    0 40px 90px -40px rgba(0, 0, 0, 0.95),
    inset 0 1px 0 rgba(255, 255, 255, 0.07);
}

/* 顶部一道高光细线 */
.cd-panel::before {
  content: '';
  position: absolute;
  z-index: 10;
  top: 0;
  left: 14%;
  right: 14%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--c-accent) 78%, transparent),
    transparent
  );
  pointer-events: none;
}

/* ── 左侧立绘舞台 ── */
.cd-visual {
  position: relative;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(74% 62% at 50% 44%, color-mix(in srgb, var(--c-accent) 30%, transparent), transparent 72%),
    radial-gradient(95% 62% at 50% 104%, color-mix(in srgb, var(--c-accent) 20%, #060b10), transparent 70%),
    linear-gradient(158deg, color-mix(in srgb, var(--c-accent) 13%, #0d151d) 0%, #080d13 58%, #05090d 100%);
}
/* 底纹斜线：让大片暗场不空 */
.cd-visual::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background: repeating-linear-gradient(
    118deg,
    color-mix(in srgb, var(--c-accent) 7%, transparent) 0 1px,
    transparent 1px 46px
  );
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9), transparent 78%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9), transparent 78%);
  pointer-events: none;
}
/* 右缘与底部压暗，和右侧信息栏、左下角标自然衔接 */
.cd-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 4;
  background:
    linear-gradient(90deg, transparent 76%, rgba(9, 14, 20, 0.92) 100%),
    linear-gradient(0deg, rgba(4, 7, 11, 0.82) 0%, transparent 26%),
    linear-gradient(180deg, rgba(4, 7, 11, 0.5) 0%, transparent 16%);
  pointer-events: none;
}

.cd-glyph {
  position: absolute;
  z-index: 0;
  top: 47%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-serif);
  font-size: clamp(250px, 30vw, 400px);
  font-weight: 700;
  line-height: 1;
  color: color-mix(in srgb, var(--c-accent) 9%, transparent);
  -webkit-text-stroke: 1.5px color-mix(in srgb, var(--c-accent) 22%, transparent);
  pointer-events: none;
  user-select: none;
}

.cd-aura {
  position: absolute;
  z-index: 1;
  top: 46%;
  left: 50%;
  width: 78%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--c-accent) 34%, transparent), transparent 74%);
  filter: blur(18px);
  animation: cd-aura 7.5s ease-in-out infinite;
  pointer-events: none;
}
@keyframes cd-aura {
  0%,
  100% {
    opacity: 0.62;
    scale: 0.94;
  }
  50% {
    opacity: 1;
    scale: 1.05;
  }
}

/* 静态抽卡立绘：铺满左栏并居中裁切，人物被放大到接近竖幅尺寸 */
.cd-art {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 44%;
  scale: 1.03;
  filter: drop-shadow(0 26px 34px rgba(0, 0, 0, 0.5));
  animation: cd-drift 11s ease-in-out infinite;
  pointer-events: none;
  user-select: none;
  will-change: translate;
}
/* 七神：静态七神立绘与动态 Spine 叠在同一块舞台里交替（过渡、取景由 archon-showcase.css 统一控制） */
.cd-still {
  z-index: 2;
}
.cd-still .cd-art {
  object-position: var(--still-pos, 50% 46%);
  scale: 1;
  transition: none;
}
.cd-live {
  z-index: 3;
}
.cd-bloom {
  z-index: 4;
}
@keyframes cd-drift {
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -7px;
  }
}

/* Spine 画布：盖在静态图上方，充满左栏 */
.cd-spine {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.cd-frame {
  position: absolute;
  z-index: 5;
  inset: 14px;
  border: 1px solid color-mix(in srgb, var(--c-accent) 18%, transparent);
  border-radius: 13px;
  pointer-events: none;
}

.cd-visual-foot {
  position: absolute;
  z-index: 6;
  left: 30px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 11px;
}
.cd-no {
  font-family: var(--font-latin);
  font-size: 12px;
  letter-spacing: 0.18em;
  color: color-mix(in srgb, var(--c-accent) 56%, var(--ink-dim));
}
.cd-archon,
.cd-region {
  display: inline-flex;
  align-items: center;
  height: 23px;
  padding: 0 10px;
  border: 1px solid color-mix(in srgb, var(--c-accent) 44%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--c-accent) 13%, rgba(5, 9, 13, 0.5));
  font-family: var(--font-serif);
  font-size: 11px;
  letter-spacing: 0.12em;
  line-height: 1;
  color: color-mix(in srgb, var(--c-accent) 52%, #ffffff);
}
.cd-region {
  font-family: var(--font-latin);
  letter-spacing: 0.2em;
  border-color: rgba(255, 255, 255, 0.14);
  background: rgba(6, 10, 14, 0.42);
  color: var(--ink-dim);
}

/* ── 右侧档案栏 ── */
.cd-info {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: clamp(30px, 4vw, 54px) clamp(24px, 3.4vw, 48px) clamp(26px, 3.4vw, 42px);
  overflow-y: auto;
  background:
    radial-gradient(120% 80% at 0% 0%, color-mix(in srgb, var(--c-accent) 8%, transparent), transparent 60%),
    linear-gradient(180deg, #0d141c 0%, #090e14 100%);
  box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.05);
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--c-accent) 40%, transparent) transparent;
}
/* 内容够高时用 auto 外边距垂直居中；放不下时外边距归零、从顶部开始可滚动（避免居中裁掉标题） */
.cd-info-inner {
  width: 100%;
  margin-block: auto;
}
.cd-info:focus {
  outline: none;
}
.cd-info:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--c-accent) 68%, transparent);
  outline-offset: -4px;
}
.cd-info::-webkit-scrollbar {
  width: 6px;
}
.cd-info::-webkit-scrollbar-thumb {
  border-radius: 6px;
  background: color-mix(in srgb, var(--c-accent) 36%, transparent);
}

.cd-close {
  position: absolute;
  z-index: 12;
  top: 16px;
  right: 16px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  background: rgba(8, 13, 19, 0.55);
  color: var(--ink);
  cursor: pointer;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition:
    border-color 0.22s ease,
    background 0.22s ease,
    color 0.22s ease,
    rotate 0.3s ease;
}
.cd-close svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
}
.cd-close:hover {
  border-color: color-mix(in srgb, var(--c-accent) 62%, transparent);
  background: color-mix(in srgb, var(--c-accent) 16%, rgba(8, 13, 19, 0.6));
  color: #ffffff;
  rotate: 90deg;
}
.cd-close:focus-visible {
  outline: 2px solid var(--c-accent);
  outline-offset: 2px;
}

.cd-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding-right: 42px;
  font-size: 11.5px;
  letter-spacing: 0.18em;
  line-height: 1.4;
}
.cd-kicker-cn {
  color: color-mix(in srgb, var(--c-accent) 58%, var(--ink));
  white-space: nowrap;
}
.cd-kicker i {
  flex: 0 0 22px;
  height: 1px;
  background: color-mix(in srgb, var(--c-accent) 42%, transparent);
}
.cd-kicker-en {
  font-family: var(--font-latin);
  font-size: 10.5px;
  letter-spacing: 0.3em;
  color: var(--ink-faint);
  white-space: nowrap;
}

.cd-name {
  width: fit-content;
  margin: 14px 0 5px;
  font-family: var(--font-serif);
  font-size: clamp(38px, 4.2vw, 56px);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: 0.08em;
  /* 旧版 WebView 不支持 color-mix：保留一条纯色渐变兜底，避免整条 background 失效后名字隐身 */
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.54) 100%),
    linear-gradient(180deg, #ffffff 30%, var(--c-accent) 100%);
  background: linear-gradient(180deg, #ffffff 30%, color-mix(in srgb, var(--c-accent) 46%, #ffffff) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 14px rgba(0, 0, 0, 0.5));
}
.cd-en {
  margin: 0 0 15px;
  font-family: var(--font-latin);
  font-size: 12.5px;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--c-accent) 44%, var(--ink-dim));
}
.cd-title {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 13px;
  font-family: var(--font-serif);
  font-size: 19px;
  letter-spacing: 0.13em;
  line-height: 1.35;
  color: color-mix(in srgb, var(--c-accent) 58%, #ffffff);
}
.cd-title-mark {
  flex: 0 0 auto;
  font-size: 9px;
  letter-spacing: 0;
  color: var(--c-accent);
  opacity: 0.9;
}

.cd-rarity {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
}
.cd-stars {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.cd-star {
  width: 17px;
  height: 17px;
  fill: #f4c86e;
  filter: drop-shadow(0 0 5px rgba(244, 200, 110, 0.5));
}
.cd-rarity-txt {
  font-size: 12px;
  letter-spacing: 0.16em;
  color: color-mix(in srgb, #f4c86e 76%, var(--ink));
}
.cd-tag-archon {
  display: inline-flex;
  align-items: center;
  height: 22px;
  margin-left: 2px;
  padding: 0 9px;
  border: 1px solid color-mix(in srgb, var(--c-accent) 44%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--c-accent) 12%, transparent);
  font-size: 11px;
  letter-spacing: 0.12em;
  line-height: 1;
  color: color-mix(in srgb, var(--c-accent) 55%, #ffffff);
}

.cd-bio {
  margin: 17px 0 20px;
  padding: 2px 0 2px 14px;
  border-left: 2px solid color-mix(in srgb, var(--c-accent) 52%, transparent);
  font-size: 14.5px;
  line-height: 1.95;
  letter-spacing: 0.03em;
  color: color-mix(in srgb, var(--ink) 87%, transparent);
}

.cd-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 26px;
  margin: 0;
}
.cd-cell {
  min-width: 0;
  padding: 12px 0 13px;
  border-top: 1px solid color-mix(in srgb, var(--c-accent) 15%, rgba(255, 255, 255, 0.07));
}
.cd-cell dt {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin: 0;
  font-size: 10.5px;
  letter-spacing: 0.24em;
  line-height: 1.3;
  color: var(--ink-faint);
}
.cd-cell dt em {
  font-family: var(--font-latin);
  font-size: 9px;
  font-style: normal;
  letter-spacing: 0.22em;
  opacity: 0.72;
}
.cd-cell dd {
  display: flex;
  align-items: center;
  margin: 6px 0 0;
  font-size: 15.5px;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1.4;
  color: var(--ink);
  overflow-wrap: anywhere;
}
.cd-elem-dot {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--c-accent) 82%, transparent);
}
.cd-cell-star {
  margin-left: 6px;
  font-size: 13px;
  line-height: 1;
  color: #f4c86e;
}

.cd-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0 0;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.3em;
  color: var(--ink-faint);
}
.cd-foot span {
  width: 26px;
  height: 1px;
  background: color-mix(in srgb, var(--c-accent) 46%, transparent);
}

/* ── 进出场动画 ── */
.cd-enter-active,
.cd-leave-active {
  transition: opacity 0.26s ease;
}
.cd-enter-active .cd-panel,
.cd-leave-active .cd-panel {
  transition:
    transform 0.36s cubic-bezier(0.22, 0.9, 0.3, 1),
    opacity 0.28s ease;
}
.cd-enter-from,
.cd-leave-to {
  opacity: 0;
}
.cd-enter-from .cd-panel,
.cd-leave-to .cd-panel {
  opacity: 0;
  transform: translateY(20px) scale(0.965);
}
.cd-leave-active {
  pointer-events: none;
}

/* ── 窄屏：整屏半屏式上下结构（上立绘、下档案） ── */
@media (max-width: 820px) {
  .cd-layer {
    place-items: stretch;
    padding: 0;
    background: #070b10;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
  .cd-panel {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100vh;
  height: 100dvh;
    border: 0;
    border-radius: 0;
    box-shadow: none;
  }
  .cd-panel::before {
    left: 0;
    right: 0;
  }
  .cd-visual {
    flex: 0 0 42vh;
    flex: 0 0 42dvh;
    min-height: 250px;
  }
  .cd-visual::after {
    background:
      linear-gradient(0deg, rgba(8, 13, 19, 0.95) 0%, transparent 30%),
      linear-gradient(180deg, rgba(4, 7, 11, 0.45) 0%, transparent 22%);
  }
  .cd-frame {
    inset: 10px;
  }
  .cd-visual-foot {
    left: 20px;
    bottom: 16px;
  }
  .cd-no {
    font-size: 11px;
  }
  .cd-glyph {
    font-size: clamp(210px, 58vw, 300px);
  }
  .cd-spine {
    inset: 0;
  }
  .cd-info {
    flex: 1 1 auto;
    padding: 18px 20px calc(26px + env(safe-area-inset-bottom, 0px));
    overflow-y: auto;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    -webkit-overflow-scrolling: touch;
  }
  .cd-info-inner {
    margin-block: 0;
  }
  .cd-foot {
    display: none;
  }
  .cd-close {
    position: absolute;
    top: calc(12px + env(safe-area-inset-top, 0px));
    right: 12px;
    background: rgba(6, 10, 15, 0.62);
  }
  .cd-kicker {
    padding-right: 48px;
    font-size: 11px;
  }
  .cd-name {
    margin-top: 10px;
    font-size: clamp(34px, 10.4vw, 44px);
  }
  .cd-en {
    margin-bottom: 12px;
    font-size: 11.5px;
  }
  .cd-title {
    margin-bottom: 11px;
    font-size: 17px;
  }
  .cd-star {
    width: 15px;
    height: 15px;
  }
  .cd-bio {
    margin: 14px 0 16px;
    font-size: 14px;
    line-height: 1.85;
  }
  .cd-meta {
    column-gap: 18px;
  }
  .cd-cell {
    padding: 10px 0 11px;
  }
  .cd-cell dd {
    font-size: 14.5px;
  }
}

/* 桌面矮视口（小笔记本窗口 / 横屏平板）：压缩纵向节奏，资料栏尽量一屏看全，放不下也能从顶部滚动 */
@media (min-width: 821px) and (max-height: 640px) {
  .cd-info {
    padding-top: 24px;
    padding-bottom: 20px;
  }
  .cd-name {
    margin-top: 8px;
    font-size: clamp(32px, 3.6vw, 42px);
  }
  .cd-en {
    margin-bottom: 9px;
  }
  .cd-title {
    margin-bottom: 8px;
    font-size: 17px;
  }
  .cd-bio {
    margin: 10px 0 10px;
    font-size: 13.5px;
    line-height: 1.75;
  }
  .cd-cell {
    padding: 8px 0 9px;
  }
  .cd-cell dd {
    margin-top: 4px;
    font-size: 14.5px;
  }
  .cd-cell dt em {
    display: none;
  }
  .cd-foot {
    margin-top: 10px;
  }
}

/* 很矮的横屏手机：压缩立绘高度，保证档案可见；立绘取景上移保留头部 */
@media (max-width: 820px) and (max-height: 520px) {
  .cd-visual {
    flex: 0 0 40vh;
    flex: 0 0 40dvh;
    min-height: 180px;
  }
  .cd-art {
    object-position: 50% 12%;
  }
  /* 横屏矮视口：舞台很扁，静态立绘按完整画幅居中摆放，与同样居中的 Spine 取景保持一致 */
  .cd-still {
    scale: var(--still-pull, 1);
    translate: 0 0;
    transform-origin: 50% 50%;
  }
  .cd-still .cd-art {
    object-fit: contain;
    object-position: 50% 50%;
    scale: 1.08;
  }
}

@media (max-width: 380px) {
  .cd-cell dt em {
    display: none;
  }
  .cd-meta {
    column-gap: 14px;
  }
}

/* 减弱动态：关掉漂浮、光晕与缩放，只留淡入 */
@media (prefers-reduced-motion: reduce) {
  .cd-art,
  .cd-aura {
    animation: none !important;
  }
  .cd-enter-active .cd-panel,
  .cd-leave-active .cd-panel {
    transition: opacity 0.12s linear;
  }
  .cd-enter-from .cd-panel,
  .cd-leave-to .cd-panel {
    transform: none;
  }
  .cd-close {
    transition: none;
  }
  .cd-close:hover {
    rotate: none;
  }
}

/* 旧版 WebView 兜底（Chromium < 111，不支持 color-mix）：展示体只有 400 字重，
   700 会被合成粗体挤成重叠字块；装饰大字失去 color-mix 颜色后会继承成实心白字，这里给回淡色。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .cd-glyph {
    color: rgba(255, 255, 255, 0.07);
    -webkit-text-stroke: 0;
    font-weight: 400;
  }
  .cd-name {
    font-weight: 400;
  }
}
</style>
