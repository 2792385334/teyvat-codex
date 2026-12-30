<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  img: { type: String, required: true },
  alt: { type: String, default: '' },
  kicker: { type: String, default: '' },
  tagline: { type: String, default: '' },
  desc: { type: String, default: '' },
  stamp: { type: String, default: '' },
  fx: { type: String, default: 'mote' },
  pos: { type: String, default: '0% 16%' },
  mpos: { type: String, default: '72% 38%' },
  crest: { type: String, default: '' },
})

const heroEl = ref(null)
let rafId = 0

function onPointerMove(e) {
  const el = heroEl.value
  if (!el) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = el.getBoundingClientRect()
  const px = ((e.clientX - r.left) / r.width - 0.5) * 2
  const py = ((e.clientY - r.top) / r.height - 0.5) * 2
  cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => {
    el.style.setProperty('--px', px.toFixed(3))
    el.style.setProperty('--py', py.toFixed(3))
  })
}
function onPointerLeave() {
  const el = heroEl.value
  if (!el) return
  el.style.setProperty('--px', '0')
  el.style.setProperty('--py', '0')
}

// 每种元素的粒子：数量、方向、速度、尺寸范围
const PRESETS = {
  lantern: { n: 14, mode: 'rise', dur: [14, 26], size: [4, 11] },
  sakura: { n: 16, mode: 'fall', dur: [11, 21], size: [9, 17] },
  spore: { n: 18, mode: 'rise', dur: [16, 28], size: [3, 7] },
  bubble: { n: 16, mode: 'rise', dur: [12, 22], size: [5, 16] },
  ember: { n: 20, mode: 'rise', dur: [8, 16], size: [2, 5] },
  snow: { n: 24, mode: 'fall', dur: [14, 30], size: [2, 6] },
  mote: { n: 16, mode: 'rise', dur: [14, 24], size: [2, 5] },
}

// 可复现的伪随机，保证每次渲染粒子位置一致
function seeded(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const particles = computed(() => {
  const preset = PRESETS[props.fx] || PRESETS.mote
  const rand = seeded(props.fx.length * 7919 + preset.n * 131)
  return Array.from({ length: preset.n }, (_, i) => {
    const size = preset.size[0] + rand() * (preset.size[1] - preset.size[0])
    const dur = preset.dur[0] + rand() * (preset.dur[1] - preset.dur[0])
    const dx = (rand() - 0.5) * 200
    const dir = preset.mode === 'fall' ? -1 : 1
    return {
      key: `${props.fx}-${i}`,
      style: {
        left: (rand() * 100).toFixed(1) + '%',
        width: size.toFixed(1) + 'px',
        height: size.toFixed(1) + 'px',
        '--dur': dur.toFixed(1) + 's',
        '--delay': (-rand() * dur).toFixed(1) + 's',
        '--dx': (dx * dir).toFixed(0) + 'px',
        '--o': (0.35 + rand() * 0.5).toFixed(2),
        '--rot': (rand() * 720 - 360).toFixed(0) + 'deg',
      },
    }
  })
})
</script>

<template>
  <section
    ref="heroEl"
    class="hero"
    :class="`fx-${fx}`"
    :style="{ '--pos': pos, '--mpos': mpos }"
    :aria-label="alt || '主视觉'"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <img class="hero-img" :src="img" :alt="alt" width="1600" height="900" />
    <span class="hero-shade" aria-hidden="true"></span>
    <span v-if="fx === 'snow'" class="aurora" aria-hidden="true"></span>

    <div class="fx" aria-hidden="true">
      <span
        v-for="p in particles"
        :key="p.key"
        class="p"
        :class="`p-${fx}`"
        :style="p.style"
      >
        <svg v-if="fx === 'sakura'" viewBox="0 0 20 20">
          <path d="M10 1 C15 4 17.4 9.4 13.2 14.6 C10.4 18 5.8 17 4.8 12.8 C3.8 8 6.8 4 10 1 Z" fill="#ffb7d0" />
          <path d="M10 3.2 C12.4 5.4 13.6 8.6 11.6 11.8 C10.4 13.6 8.4 13.4 7.8 11.4 C7.2 8.4 8.4 5.4 10 3.2 Z" fill="#ffe1ea" opacity=".75" />
        </svg>
      </span>
    </div>

    <div class="hero-copy">
      <p v-if="kicker" class="hero-kicker">{{ kicker }}</p>
      <p class="hero-line">{{ tagline }}</p>
      <p v-if="desc" class="hero-desc">{{ desc }}</p>
    </div>
    <span v-if="crest" class="hero-crest" :style="{ '--crest': `url(${crest})` }" aria-hidden="true"></span>
    <span v-if="stamp" class="hero-stamp" aria-hidden="true">{{ stamp }}</span>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  margin-top: 28px;
  height: clamp(340px, 44vw, 500px);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
  border-radius: 18px;
  background: #0a1018;
  isolation: isolate;
}
.hero-img {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: var(--pos, 0% 16%);
  translate: calc(var(--px, 0) * -10px) calc(var(--py, 0) * -6px);
  transition: translate 0.45s ease-out;
  animation: hero-drift 28s ease-in-out infinite alternate;
  will-change: scale, translate;
}
@keyframes hero-drift {
  from {
    scale: 1;
  }
  to {
    scale: 1.045;
  }
}
.hero-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(
      90deg,
      color-mix(in srgb, #050a0d 88%, var(--accent) 4%) 0%,
      rgba(5, 10, 13, 0.62) 28%,
      rgba(5, 10, 13, 0.16) 50%,
      transparent 66%
    ),
    linear-gradient(180deg, rgba(5, 10, 13, 0.34) 0%, transparent 22%, transparent 54%, rgba(4, 9, 12, 0.92) 100%);
  pointer-events: none;
}
/* 至冬宫插画整体偏亮：左侧和底部压得更深，顶部留给极光与宫殿尖顶 */
.fx-snow .hero-shade {
  background:
    linear-gradient(
      90deg,
      rgba(4, 9, 20, 0.94) 0%,
      rgba(4, 9, 20, 0.78) 30%,
      rgba(4, 9, 20, 0.24) 56%,
      rgba(4, 9, 20, 0.04) 76%
    ),
    linear-gradient(180deg, rgba(4, 9, 20, 0.22) 0%, transparent 20%, transparent 46%, rgba(3, 7, 16, 0.95) 100%);
}

.aurora {
  position: absolute;
  z-index: 1;
  left: -10%;
  right: -10%;
  top: -30%;
  height: 90%;
  background:
    radial-gradient(42% 34% at 30% 60%, rgba(150, 240, 210, 0.26), transparent 70%),
    radial-gradient(36% 30% at 62% 48%, rgba(170, 150, 255, 0.24), transparent 72%),
    radial-gradient(30% 26% at 82% 62%, rgba(120, 210, 255, 0.2), transparent 70%);
  filter: blur(14px);
  mix-blend-mode: screen;
  animation: aurora-sway 16s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes aurora-sway {
  from {
    translate: -3% 0;
    opacity: 0.55;
  }
  to {
    translate: 3% 4%;
    opacity: 0.95;
  }
}

.fx {
  position: absolute;
  inset: 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
  translate: calc(var(--px, 0) * -24px) calc(var(--py, 0) * -13px);
  transition: translate 0.55s ease-out;
}
.p {
  position: absolute;
  display: block;
  opacity: 0;
  animation-duration: var(--dur, 18s);
  animation-delay: var(--delay, 0s);
  animation-iteration-count: infinite;
  animation-timing-function: linear;
  will-change: transform, opacity;
}
.p-sakura svg {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 0 4px rgba(255, 170, 200, 0.45));
}

/* 霄灯：自下而上飘升的暖金光点 */
.p-lantern {
  top: 102%;
  border-radius: 50% 50% 42% 42%;
  background: radial-gradient(circle at 50% 36%, #fff5cf 0%, #ffc35a 42%, rgba(255, 130, 50, 0.9) 70%, rgba(255, 130, 50, 0) 100%);
  box-shadow: 0 0 18px 5px rgba(255, 170, 70, 0.42);
  animation-name: wp-rise;
  animation-timing-function: ease-out;
}
/* 草元素：慢速上浮的荧光孢子 */
.p-spore {
  top: 102%;
  border-radius: 50%;
  background: radial-gradient(circle, #f2ffd0 0%, color-mix(in srgb, var(--accent) 82%, #ffffff) 42%, transparent 74%);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 62%, transparent);
  animation-name: wp-rise;
  animation-timing-function: ease-in-out;
}
/* 水元素：上浮的气泡 */
.p-bubble {
  top: 102%;
  border-radius: 50%;
  border: 1px solid rgba(198, 236, 255, 0.78);
  background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.72) 0 13%, rgba(255, 255, 255, 0.08) 32%, transparent 62%);
  box-shadow: inset 0 0 7px rgba(160, 220, 255, 0.4);
  animation-name: wp-rise;
  animation-timing-function: ease-in-out;
}
/* 火元素：快速升腾的余烬 */
.p-ember {
  top: 102%;
  border-radius: 50%;
  background: radial-gradient(circle, #fff2c0 0%, #ffb347 40%, #ff6a3d 70%, transparent 100%);
  box-shadow: 0 0 10px rgba(255, 120, 60, 0.72);
  animation-name: wp-ember;
  animation-timing-function: ease-out;
}
/* 冰元素：缓缓飘落的雪 */
.p-snow {
  top: -8%;
  border-radius: 50%;
  background: #f2fbff;
  box-shadow: 0 0 7px rgba(220, 245, 255, 0.85);
  animation-name: wp-fall;
  animation-timing-function: linear;
}
.p-mote {
  top: 102%;
  border-radius: 50%;
  background: radial-gradient(circle, #fffbe6 0%, var(--accent) 46%, transparent 76%);
  box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
  animation-name: wp-rise;
  animation-timing-function: ease-in-out;
}
.p-sakura {
  top: -8%;
  animation-name: wp-fall;
  animation-timing-function: linear;
}

@keyframes wp-rise {
  0% {
    transform: translate3d(0, 0, 0) scale(0.7);
    opacity: 0;
  }
  10% {
    opacity: var(--o, 0.6);
  }
  70% {
    opacity: calc(var(--o, 0.6) * 0.82);
  }
  100% {
    transform: translate3d(var(--dx, 0px), -640px, 0) scale(1.08);
    opacity: 0;
  }
}
@keyframes wp-ember {
  0% {
    transform: translate3d(0, 0, 0) scale(0.7);
    opacity: 0;
  }
  12% {
    opacity: var(--o, 0.8);
  }
  55% {
    transform: translate3d(calc(var(--dx, 0px) * 0.45), -320px, 0) scale(1.1);
    opacity: calc(var(--o, 0.8) * 0.9);
  }
  100% {
    transform: translate3d(var(--dx, 0px), -680px, 0) scale(0.7);
    opacity: 0;
  }
}
@keyframes wp-fall {
  0% {
    transform: translate3d(0, 0, 0) rotate(0deg);
    opacity: 0;
  }
  8% {
    opacity: var(--o, 0.7);
  }
  86% {
    opacity: var(--o, 0.7);
  }
  100% {
    transform: translate3d(var(--dx, 0px), 620px, 0) rotate(var(--rot, 240deg));
    opacity: 0;
  }
}

.hero-copy {
  position: absolute;
  z-index: 3;
  left: clamp(20px, 4vw, 44px);
  bottom: clamp(20px, 3.2vw, 36px);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hero-kicker {
  margin: 0;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.3em;
  color: var(--accent-2, #f0d28a);
}
.hero-line {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(26px, 3.5vw, 40px);
  font-weight: 600;
  letter-spacing: 0.12em;
  line-height: 1.2;
  color: #fff8e8;
  text-shadow: 0 4px 24px rgba(4, 10, 12, 0.85);
}
.hero-desc {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.14em;
  color: rgba(255, 246, 228, 0.8);
  text-shadow: 0 2px 12px rgba(4, 10, 14, 0.7);
}
.hero-stamp {
  position: absolute;
  z-index: 3;
  top: 22px;
  right: 26px;
  writing-mode: vertical-rl;
  font-family: var(--font-latin);
  font-size: 10px;
  letter-spacing: 0.42em;
  color: rgba(255, 246, 228, 0.7);
  text-shadow: 0 1px 10px rgba(4, 10, 12, 0.8);
}
/* 国徽印章：位于竖排英文左侧，随主视觉轻轻呼吸 */
.hero-crest {
  position: absolute;
  z-index: 3;
  top: 19px;
  right: 52px;
  width: 56px;
  height: 56px;
  background: linear-gradient(
    180deg,
    rgba(255, 250, 238, 0.97) 10%,
    color-mix(in srgb, var(--accent) 30%, #fffbf0) 100%
  );
  -webkit-mask: var(--crest) center / contain no-repeat;
  mask: var(--crest) center / contain no-repeat;
  filter: drop-shadow(0 2px 10px rgba(4, 10, 12, 0.7))
    drop-shadow(0 0 16px color-mix(in srgb, var(--accent) 55%, transparent));
  opacity: 0.92;
  animation: crest-breathe 8s ease-in-out infinite;
  pointer-events: none;
}
@keyframes crest-breathe {
  0%,
  100% {
    translate: 0 0;
    opacity: 0.86;
  }
  50% {
    translate: 0 -4px;
    opacity: 1;
  }
}

@media (max-width: 900px) {
  .hero-img {
    object-position: var(--mpos, 72% 38%);
  }
  .hero-shade {
    background:
      linear-gradient(180deg, rgba(5, 11, 13, 0.2) 0%, transparent 26%, rgba(5, 10, 12, 0.9) 100%),
      linear-gradient(90deg, rgba(5, 11, 13, 0.5) 0%, transparent 62%);
  }
  .fx-snow .hero-shade {
    background:
      linear-gradient(180deg, rgba(4, 9, 20, 0.12) 0%, transparent 30%, rgba(3, 7, 16, 0.94) 100%),
      linear-gradient(90deg, rgba(4, 9, 20, 0.42) 0%, transparent 66%);
  }
}
@media (max-width: 640px) {
  .hero {
    height: clamp(300px, 78vw, 380px);
    border-radius: 14px;
  }
  .hero-line {
    letter-spacing: 0.08em;
  }
  .hero-stamp {
    display: none;
  }
  .hero-crest {
    top: 12px;
    right: 12px;
    width: 40px;
    height: 40px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-img,
  .p,
  .aurora {
    animation: none;
  }
  .hero-crest {
    animation: none;
    translate: 0 0;
    opacity: 0.92;
  }
  .p {
    display: none;
  }
}

/* 旧版 WebView 兜底（Chromium < 111，不支持 color-mix）：ZCOOL 展示体只有 400 字重，
   600 会被合成粗体挤成重叠字块，这里退回 400 并用细描边补厚度。 */
@supports not (color: color-mix(in srgb, #ffffff 50%, #000000)) {
  .hero-line {
    font-weight: 400;
    -webkit-text-stroke: 0.035em currentColor;
  }
}
</style>
